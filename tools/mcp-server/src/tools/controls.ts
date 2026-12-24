// controls.ts: list_controls and get_control over /api/v1/controls.json, the
// open control profiles: draft control specifications with stable ids
// (AIGE-CTL-<PROFILE>-<NNN>), each anchored to a stack layer, the patterns that
// implement it and the obligations its evidence helps satisfy. Nothing here is
// reviewed or certified: every record carries its publication status, depth
// and technical review status, and the answers repeat them.

import * as z from 'zod';

import { CANONICAL_SITE } from '../data.js';
import type { ControlFamily, ControlProfile, ControlRecord } from '../types.js';
import { normalise, slugKey, suggest, tokens } from '../text.js';
import {
  READ_ONLY,
  fail,
  footer,
  guarded,
  layerLabel,
  layerName,
  ok,
  provenanceOf,
  provenanceShape,
  type Register,
} from './common.js';

/** The page that introduces the open control profiles. */
export const CONTROLS_PAGE = `${CANONICAL_SITE}/controls`;

const STATUSES = ['draft', 'in-review', 'stable', 'retired'] as const;
const DEPTHS = ['specified', 'derived', 'stub'] as const;
/** The actors of the control schema; fixed, so a filter is valid even when no control in the data carries it. */
const ACTORS: readonly string[] = ['provider', 'deployer', 'gpai-provider'];
/** Above this many controls the text answer is one line each: the whole catalogue in full passes 100 KB. */
const LONG_LIST = 60;

/** A profile files a placeholder `alert` when its source states no failure response; the text then opens with these words. */
const isToSpecify = (text: string): boolean => /^To be specified\b/.test(text.trim());

/** When the mappings of these controls were last reviewed, or the date of the whole document for an older API. */
function reviewedOn(rows: ControlRecord[], asOf: string): string {
  const dates = rows.map((row) => row.mappingsReviewed ?? asOf).sort();
  const first = dates[0] ?? asOf;
  const last = dates[dates.length - 1] ?? asOf;
  return first === last ? `on ${first}` : `between ${first} and ${last}`;
}

/** Find a control by id (any case, with or without the AIGE- prefix), page or JSON URL, or title. */
export function findControl(rows: ControlRecord[], wanted: string): ControlRecord | undefined {
  const raw = wanted.trim();
  // A URL keeps its fragment (the page anchor) or else its path; the query never counts.
  let rest = raw.replace(/\?[^#]*/, '');
  try {
    const url = new URL(raw);
    rest = url.hash ? url.hash.slice(1) : url.pathname;
  } catch {
    // Not a URL: an id, a bare path or a title.
  }
  const last = (rest.split(/[/#]/).filter((part) => part !== '').pop() ?? raw).replace(/\.json$/i, '');
  const key = last.toUpperCase();
  const title = slugKey(raw);
  return (
    rows.find((row) => row.id === key || row.id === `AIGE-${key}` || row.id === `AIGE-CTL-${key}`) ??
    rows.find((row) => slugKey(row.title) === title)
  );
}

/** Find a profile by slug, title, short title or page URL. */
export function findProfile(profiles: ControlProfile[], wanted: string): ControlProfile | undefined {
  const raw = wanted.trim().toLowerCase();
  const last = raw.split(/[/#?]/).filter((part) => part !== '').pop() ?? raw;
  const key = slugKey(last);
  return profiles.find(
    (p) => p.slug === last || p.slug === key || slugKey(p.title) === slugKey(raw) || slugKey(p.shortTitle) === slugKey(raw),
  );
}

function matchesQuery(row: ControlRecord, words: string[]): boolean {
  const haystack = ` ${normalise(`${row.id} ${row.title} ${row.objective}`)}`;
  return words.every((word) => haystack.includes(` ${word}`));
}

const listItem = z.object({
  id: z.string(),
  title: z.string(),
  profile: z.string(),
  depth: z.string().describe('specified: written in full; derived: restates a chapter, a pattern or a cited source; stub: outline with open questions.'),
  status: z.string().describe('Publication status (draft, in-review, stable, retired).'),
  reviewerStatus: z.string().describe('Technical review status; open means no one has reviewed it yet.'),
  layer: z.number().int(),
  layerName: z.string().nullable(),
  secondaryLayers: z.array(z.number().int()),
  family: z.string().describe('Id of the primary family (see `families` in list_controls).'),
  secondaryFamilies: z.array(z.string()).describe('Up to two further families.'),
  appliesTo: z.array(z.string()).describe('Actors the control applies to: provider, deployer, gpai-provider.'),
  objective: z.string(),
  url: z.string().describe('The control on its profile page.'),
  json: z.string().describe('The control record on its own, in the API.'),
});

function item(row: ControlRecord): z.infer<typeof listItem> {
  return {
    id: row.id,
    title: row.title,
    profile: row.profile,
    depth: row.depth,
    status: row.status,
    reviewerStatus: row.reviewerStatus,
    layer: row.layer,
    layerName: layerName(row.layer),
    secondaryLayers: row.secondaryLayers,
    family: row.family ?? '',
    secondaryFamilies: row.secondaryFamilies ?? [],
    appliesTo: row.appliesTo ?? [],
    objective: row.objective,
    url: row.url,
    json: row.json,
  };
}

const profileItem = z.object({
  slug: z.string(),
  title: z.string(),
  url: z.string(),
  version: z.string(),
  status: z.string(),
  reviewerStatus: z.string(),
  reviewers: z.array(z.string()).describe('Named technical reviewers; empty means open for technical review.'),
  reviewForm: z.string().describe('GitHub issue form for a review of the profile.'),
  controls: z.number().int().describe('Number of controls in the profile.'),
});

function profileOf(p: ControlProfile): z.infer<typeof profileItem> {
  return {
    slug: p.slug,
    title: p.title,
    url: p.url,
    version: p.version,
    status: p.status,
    reviewerStatus: p.reviewerStatus,
    reviewers: p.reviewers,
    reviewForm: p.reviewForm,
    controls: p.controls.length,
  };
}

const familyItem = z.object({
  id: z.string(),
  title: z.string(),
  definition: z.string().describe('The outcome the family secures.'),
  controlCount: z.number().int().describe('Controls whose primary family it is.'),
  secondaryControlCount: z.number().int().describe('Controls that list it as a secondary family.'),
});

function familyOf(f: ControlFamily): z.infer<typeof familyItem> {
  return { id: f.id, title: f.title, definition: f.definition, controlCount: f.controlCount, secondaryControlCount: f.secondaryControlCount };
}

const threatRef = z.object({ id: z.string(), externalId: z.string(), name: z.string(), url: z.string() });

const recordShape = {
  version: z.string(),
  failureModes: z.array(z.string()),
  scope: z.string(),
  enforcementPoints: z.array(z.string()),
  verification: z.array(z.object({ kind: z.string(), text: z.string() })),
  evidence: z.array(
    z.object({ artefact: z.string(), schemaId: z.string().nullable(), schema: z.string().nullable(), layer: z.number().int() }),
  ),
  failureResponse: z.object({
    effect: z.string(),
    text: z.string(),
    toBeSpecified: z.boolean().describe('True when the source states no failure response: `effect` is then a placeholder, not a decision.'),
  }),
  patterns: z.array(z.object({ slug: z.string(), title: z.string(), url: z.string() })),
  seeds: z.array(z.object({ id: z.string(), title: z.string(), url: z.string() })),
  mappings: z
    .object({
      obligations: z.array(z.object({ id: z.string(), name: z.string(), url: z.string() })),
      iso42001: z.array(z.object({ id: z.string(), title: z.string() })),
      nistAiRmf: z.array(z.object({ id: z.string(), title: z.string() })),
      owasp: z.array(threatRef),
      atlas: z.array(threatRef),
      aiuc1: z.array(z.string()),
      csaAicm: z.array(z.string()),
      gpaiCode: z.array(z.string()),
      other: z.array(z.object({ framework: z.string(), ref: z.string(), note: z.string().nullable() })),
    })
    .describe('Illustrative mappings, not a claim of conformity.'),
  references: z.array(
    z.object({ n: z.number().int(), title: z.string(), text: z.string(), url: z.string(), verified: z.string() }),
  ),
  implementationNotes: z.array(z.string()),
  openQuestions: z.array(z.string()).describe('Questions a technical reviewer should settle.'),
  observation: z
    .object({ subjectKind: z.string(), expected: z.string(), observedExample: z.string() })
    .nullable()
    .describe('What an observation of the control records; null until the control is specified.'),
  mappingsReviewed: z.string().describe("Date the control's mappings were last reviewed."),
  observationSchema: z.string().describe('Schema of a control observation record.'),
  examples: z
    .array(z.object({ status: z.string(), url: z.string() }))
    .describe('Illustrative example observations, valid against the observation schema.'),
};

/** The full record, field by field (the output schema is closed). */
function record(row: ControlRecord) {
  const m = row.mappings;
  return {
    version: row.version,
    failureModes: row.failureModes,
    scope: row.scope,
    enforcementPoints: row.enforcementPoints,
    verification: row.verification.map((v) => ({ kind: v.kind, text: v.text })),
    evidence: row.evidence.map((e) => ({ artefact: e.artefact, schemaId: e.schemaId, schema: e.schema, layer: e.layer })),
    failureResponse: {
      effect: row.failureResponse.effect,
      text: row.failureResponse.text,
      toBeSpecified: isToSpecify(row.failureResponse.text),
    },
    patterns: row.patterns.map((p) => ({ slug: p.slug, title: p.title, url: p.url })),
    seeds: row.seeds.map((s) => ({ id: s.id, title: s.title, url: s.url })),
    mappings: {
      obligations: m.obligations.map((o) => ({ id: o.id, name: o.name, url: o.url })),
      iso42001: m.iso42001.map((c) => ({ id: c.id, title: c.title })),
      nistAiRmf: m.nistAiRmf.map((c) => ({ id: c.id, title: c.title })),
      owasp: m.owasp.map((t) => ({ id: t.id, externalId: t.externalId, name: t.name, url: t.url })),
      atlas: m.atlas.map((t) => ({ id: t.id, externalId: t.externalId, name: t.name, url: t.url })),
      aiuc1: m.aiuc1,
      csaAicm: m.csaAicm,
      gpaiCode: m.gpaiCode ?? [],
      other: m.other.map((o) => ({ framework: o.framework, ref: o.ref, note: o.note })),
    },
    references: row.references.map((r) => ({ n: r.n, title: r.title, text: r.text, url: r.url, verified: r.verified })),
    implementationNotes: row.implementationNotes,
    openQuestions: row.openQuestions,
    observation: row.observation
      ? { subjectKind: row.observation.subjectKind, expected: row.observation.expected, observedExample: row.observation.observedExample }
      : null,
    mappingsReviewed: row.mappingsReviewed ?? '',
    observationSchema: row.observationSchema,
    examples: row.examples.map((e) => ({ status: e.status, url: e.url })),
  };
}

function reviewLine(status: string, reviewerStatus: string, depth?: string): string {
  const review = reviewerStatus === 'open' ? 'open for technical review' : `technical review ${reviewerStatus}`;
  return `${depth ? `${depth}, ` : ''}${status}, ${review}`;
}

function bullets(heading: string, lines: string[]): string {
  return lines.length > 0 ? `${heading}:\n${lines.map((line) => `- ${line}`).join('\n')}\n` : '';
}

export const registerControls: Register = (server, deps) => {
  server.registerTool(
    'list_controls',
    {
      title: 'List controls',
      description:
        'List the reference controls of the open control profiles (draft control specifications with stable ids such as AIGE-CTL-EVAL-002, open for technical review). All filters are optional and combine with AND: profile (a profile slug such as "evaluation-environment", or its title), family (a control family id such as "third-party"; matches the primary or a secondary family), actor (provider, deployer or gpai-provider), layer (stack layer 1-5, primary or secondary), status (draft, in-review, stable, retired), depth (specified: written in full; derived: restates a chapter, a pattern or a cited source; stub: outline with open questions) and query (words that must all appear in the id, title or objective). Returns ids for get_control, each control\'s profile, family, actors, depth, status, layer, objective and URLs, and the list of families with their definition and number of controls. An unknown family or actor is an error that lists the valid values. A long list prints one line per control; filter it to read the objectives.',
      inputSchema: z.object({
        profile: z.string().min(2).max(200).optional().describe('Profile slug or title.'),
        family: z.string().min(2).max(100).optional().describe('Control family id; matches the primary or a secondary family.'),
        actor: z.string().min(2).max(50).optional().describe('Actor: provider, deployer or gpai-provider.'),
        layer: z.number().int().min(1).max(5).optional().describe('Stack layer, 1 to 5.'),
        status: z.enum(STATUSES).optional().describe('Publication status.'),
        depth: z.enum(DEPTHS).optional().describe('How far the control is written.'),
        query: z.string().min(2).max(200).optional().describe('Free text over id, title and objective.'),
      }),
      outputSchema: z.object({
        filters: z.record(z.string(), z.union([z.string(), z.number()])),
        asOf: z.string().describe('Oldest review of the mappings in the catalogue; get_control gives the date of each control.'),
        total: z.number().int(),
        profiles: z.array(profileItem).describe('The profiles the listed controls belong to.'),
        families: z.array(familyItem).describe('Every control family, with its definition and number of controls.'),
        controls: z.array(listItem),
        ...provenanceShape,
      }),
      annotations: { title: 'List controls', ...READ_ONLY },
    },
    async ({ profile, family, actor, layer, status, depth, query }) =>
      guarded(deps, 'list_controls', async () => {
        const doc = await deps.data.controls();
        const docFamilies = doc.families ?? [];
        let rows = doc.controls;
        let chosen: ControlProfile | undefined;
        if (profile) {
          chosen = findProfile(doc.profiles, profile);
          if (!chosen) {
            return fail(`Unknown profile "${profile}". Profiles: ${doc.profiles.map((p) => p.slug).join(', ')}.`);
          }
          const slug = chosen.slug;
          rows = rows.filter((row) => row.profile === slug);
        }
        if (family) {
          if (!docFamilies.some((f) => f.id === family)) {
            return fail(
              docFamilies.length === 0
                ? `Unknown family "${family}": the API response carries no family list yet.`
                : `Unknown family "${family}". Families: ${docFamilies.map((f) => f.id).join(', ')}.`,
            );
          }
          rows = rows.filter((row) => row.family === family || (row.secondaryFamilies ?? []).includes(family));
        }
        if (actor) {
          if (!ACTORS.includes(actor)) return fail(`Unknown actor "${actor}". Actors: ${ACTORS.join(', ')}.`);
          rows = rows.filter((row) => (row.appliesTo ?? []).includes(actor));
        }
        if (layer) rows = rows.filter((row) => row.layer === layer || row.secondaryLayers.includes(layer));
        if (status) rows = rows.filter((row) => row.status === status);
        if (depth) rows = rows.filter((row) => row.depth === depth);
        if (query) {
          const words = tokens(query);
          rows = rows.filter((row) => matchesQuery(row, words));
        }
        const controls = rows.map(item);
        const chosenFamily = docFamilies.find((f) => f.id === family);
        const used = new Set(rows.map((row) => row.profile));
        const profiles = doc.profiles.filter((p) => used.has(p.slug)).map(profileOf);
        const filters = Object.fromEntries(
          Object.entries({ profile: chosen?.slug, family, actor, layer, status, depth, query }).filter(([, v]) => v !== undefined),
        ) as Record<string, string | number>;
        const p = provenanceOf(chosen?.url ?? CONTROLS_PAGE, doc.self, doc.version);
        const described = Object.entries(filters)
          .map(([k, v]) => `${k} ${v}`)
          .join(', ');
        const long = controls.length > LONG_LIST;
        const text = [
          `${controls.length} control(s)${described ? ` (${described})` : ''}. Draft control specifications, open for technical review and not certified${rows.length > 0 ? `; mappings last reviewed ${reviewedOn(rows, doc.asOf)}` : ''}.`,
          ...profiles.map((pr) => `Profile: ${pr.title} v${pr.version} (${reviewLine(pr.status, pr.reviewerStatus)}) ${pr.url}`),
          ...(chosenFamily ? [`Family ${chosenFamily.id}: ${chosenFamily.definition}`] : []),
          '',
          ...(long ? ['One line per control. Filter by profile, family, actor, layer or words to read the objectives, or call get_control with an id.'] : []),
          ...controls.map((c) =>
            long
              ? `- ${c.id}: ${c.title} (family ${c.family || 'unknown'})`
              : `- ${c.id}: ${c.title} (${reviewLine(c.status, c.reviewerStatus, c.depth)}; ${layerLabel(c.layer)}; family ${c.family || 'unknown'}; ${c.appliesTo.join(', ') || 'actors unknown'})\n  ${c.objective}\n  ${c.url}`,
          ),
          controls.length === 0 ? 'No control matches. Drop a filter, or call list_controls without filters.' : '',
          footer(p),
        ].join('\n');
        return ok(text, { filters, asOf: doc.asOf, total: controls.length, profiles, families: docFamilies.map(familyOf), controls, ...p });
      }),
  );

  server.registerTool(
    'get_control',
    {
      title: 'Get a control',
      description:
        'Get one reference control of the open control profiles by its stable id (e.g. "AIGE-CTL-EVAL-002", any case, or "EVAL-002"), its page or JSON URL, or its title: objective, failure modes, scope, enforcement points, verification steps, the evidence it leaves (with schema ids), the failure response, stack layers, family, the actors it applies to, patterns, the illustrative mappings with the date of their last review (obligation ids, ISO/IEC 42001 Annex A, NIST AI RMF, OWASP, MITRE ATLAS, the GPAI Code of Practice, others), numbered references, implementation notes, open questions, the observation it records and example observations. A draft control specification, open for technical review.',
      inputSchema: z.object({
        id: z.string().min(3).max(300).describe('Control id, URL or title.'),
      }),
      outputSchema: listItem.extend({
        ...recordShape,
        profileInfo: profileItem.nullable(),
        ...provenanceShape,
      }),
      annotations: { title: 'Get a control', ...READ_ONLY },
    },
    async ({ id }) =>
      guarded(deps, 'get_control', async () => {
        const doc = await deps.data.controls();
        const row = findControl(doc.controls, id);
        if (!row) {
          const close = suggest(id.toUpperCase(), doc.controls.map((r) => r.id));
          return fail(
            `No control "${id}".${close.length > 0 ? ` Closest ids: ${close.join(', ')}.` : ''} Use list_controls to see them all.`,
          );
        }
        const profile = doc.profiles.find((pr) => pr.slug === row.profile);
        const full = record(row);
        const m = full.mappings;
        const p = provenanceOf(row.url, row.json, doc.version);
        const text = [
          `${row.id}: ${row.title}`,
          `${profile ? `${profile.title} v${profile.version}; ` : ''}${reviewLine(row.status, row.reviewerStatus, row.depth)}`,
          '',
          `Objective: ${row.objective}`,
          `Scope: ${row.scope}`,
          `Layers: ${[row.layer, ...row.secondaryLayers].map(layerLabel).join('; ')}`,
          `Family: ${row.family ?? 'unknown'}${(row.secondaryFamilies ?? []).length > 0 ? ` (also ${(row.secondaryFamilies ?? []).join(', ')})` : ''}; applies to: ${(row.appliesTo ?? []).join(', ') || 'unknown'}; mappings reviewed ${row.mappingsReviewed ?? 'unknown'}`,
          `Enforcement points: ${row.enforcementPoints.join(', ')}`,
          '',
          bullets('Failure modes', full.failureModes),
          bullets('Verification', full.verification.map((v) => `${v.kind}: ${v.text}`)),
          bullets(
            'Evidence',
            full.evidence.map((e) => `${e.artefact}${e.schema ? ` (${e.schema})` : ''}`),
          ),
          `Failure response${full.failureResponse.toBeSpecified ? '' : ` (${full.failureResponse.effect})`}: ${full.failureResponse.text}`,
          '',
          full.patterns.length > 0 ? `Patterns: ${full.patterns.map((pt) => `${pt.title} ${pt.url}`).join('; ')}` : '',
          full.seeds.length > 0 ? `Builds on (chapter 23): ${full.seeds.map((s) => `${s.title} ${s.url}`).join('; ')}` : '',
          bullets(
            'Mappings (illustrative, not a claim of conformity)',
            [
              m.obligations.length > 0 ? `Obligations: ${m.obligations.map((o) => o.id).join(', ')}` : '',
              m.iso42001.length > 0 ? `ISO/IEC 42001 Annex A: ${m.iso42001.map((c) => `${c.id} ${c.title}`).join('; ')}` : '',
              m.nistAiRmf.length > 0 ? `NIST AI RMF: ${m.nistAiRmf.map((c) => `${c.id} ${c.title}`).join('; ')}` : '',
              m.owasp.length > 0 ? `OWASP: ${m.owasp.map((t) => `${t.externalId} ${t.name}`).join('; ')}` : '',
              m.atlas.length > 0 ? `MITRE ATLAS: ${m.atlas.map((t) => `${t.externalId} ${t.name}`).join('; ')}` : '',
              m.aiuc1.length > 0 ? `AIUC-1: ${m.aiuc1.join(', ')}` : '',
              m.csaAicm.length > 0 ? `CSA AICM: ${m.csaAicm.join(', ')}` : '',
              (m.gpaiCode ?? []).length > 0 ? `GPAI Code of Practice: ${(m.gpaiCode ?? []).join(', ')}` : '',
              m.other.length > 0 ? `Other: ${m.other.map((o) => `${o.framework} ${o.ref}`).join('; ')}` : '',
            ].filter((line) => line !== ''),
          ),
          '',
          bullets('Implementation notes', full.implementationNotes),
          bullets('Open questions', full.openQuestions),
          full.observation
            ? `Observation (${full.observation.subjectKind}). Expected: ${full.observation.expected}\nExample: ${full.observation.observedExample}\nSchema: ${full.observationSchema}`
            : '',
          full.examples.length > 0 ? `Example observations: ${full.examples.map((e) => `${e.status} ${e.url}`).join('; ')}` : '',
          '',
          bullets('References', full.references.map((r) => `[${r.n}] ${r.text}${r.text.includes(r.url) ? '' : ` ${r.url}`}`)),
          `Page: ${row.url}`,
          profile ? `Review this profile: ${profile.reviewForm}` : '',
          footer(p),
        ]
          .join('\n')
          .replace(/\n{3,}/g, '\n\n');
        return ok(text, {
          ...item(row),
          ...full,
          profileInfo: profile ? profileOf(profile) : null,
          ...p,
        });
      }),
  );
};
