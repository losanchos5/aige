// /llms.txt: the plain-text index an LLM reads to find its way around the site,
// in the llmstxt.org format: an H1, a `>` summary, a paragraph of provenance and
// then one `##` section per group of `- [name](url): notes` links. Every title
// and summary comes from data/chapters.ts, the pattern files' frontmatter, the
// datasets or the Markdown sources themselves, so this file says exactly what
// the rendered pages say.
//
// Coverage is derived, not typed: the dynamic pages come from their datasets
// and every static page from src/pages through lib/llms-routes.ts (filtered by
// the sitemap's own `inSitemap`), and a static page no section below describes
// still lands under "More pages". tests/geo.spec.ts fails when a sitemap URL is
// missing here. The content pages link their Markdown alternates (<url>.md),
// and the full text is at /llms-full.txt, also split into the slices of
// lib/llms-corpus.ts.
import type { APIRoute } from 'astro';
import { chaptersOrdered, chapterParts } from '../data/chapters';
import { patternPath } from '../data/patterns';
import { site } from '../data/site';
import { obligations, obligationPath } from '../data/frameworks';
import { aiActMilestones } from '../data/ai-act-timeline';
import { figures } from '../data/figures';
import { cases } from '../data/cases';
import { comparisons, comparisonPath } from '../data/comparisons';
import { tools as toolkitTools, toolNotice } from '../data/toolkit';
import { audiences, audiencePath } from '../data/audiences';
import { researchPath, writtenThemes } from '../data/research';
import { experimentPath, experiments } from '../data/experiments';
import { profiles as controlProfiles, controlsIn, controlPagePath, profilePath } from '../data/controls';
import { profilePageMeta } from '../lib/controls-md';
import { CONTROLS_CROSSWALK_PATH, CROSSWALK_DESCRIPTION, CROSSWALK_TITLE } from '../lib/controls-crosswalk';
import { liveSiblingHubs } from '../lib/audiences';
import { firstSentence, getGlossary } from '../lib/glossary';
import { hasFigureArt } from '../lib/figure-reuse';
import { loadPatternPages } from '../lib/pattern-pages';
import { llmsFullText, llmsSlices } from '../lib/llms-corpus';
import { hasStaticRoute, pageMeta, staticRoutes } from '../lib/llms-routes';
import {
  approxTokens,
  casePath,
  chapterPath,
  docLead,
  document,
  header,
  linkLine,
  markdownAlternateFor,
  originOf,
  textResponse,
} from '../lib/llms';
import { readSource } from '../lib/md-parse';

/** The public endpoint of tools/mcp-server (README, "Connect a client"). */
const MCP_ENDPOINT = 'https://mcp.aigovernanceengineer.com/mcp';

/** The pillar page ("What is AI governance?"), listed first once it exists. */
const PILLAR_PATH = '/ai-governance';

export const GET: APIRoute = async (context) => {
  const origin = originOf(context.site);
  const url = (path: string) => `${origin}${path}`;

  const patternPages = await loadPatternPages();
  const thesisEn = docLead(readSource('THESIS.md'));
  const thesisEs = docLead(readSource('THESIS.es.md'));

  // Every same-site path a section links, so the pages no section describes
  // can be listed at the end instead of being silently left out.
  const listed = new Set<string>();

  /** A link to a page of this site, with its Markdown alternate when it has one. */
  const page = (name: string, path: string, notes?: string) => {
    listed.add(path);
    const markdown = markdownAlternateFor(path);
    const withMarkdown = markdown
      ? [notes, `Markdown: ${url(markdown)}`].filter(Boolean).join(' ')
      : notes;
    return linkLine(name, url(path), withMarkdown);
  };

  /** A static page described by its own source, when it has no hand-written line. */
  const described = (path: string, fallbackName: string, fallbackNotes?: string) => {
    const route = staticRoutes().find((r) => r.path === path);
    const meta = route ? pageMeta(route) : { title: '', description: '' };
    return page(meta.title || fallbackName, path, meta.description || fallbackNotes);
  };

  const section = (heading: string, lines: readonly string[]) =>
    [`## ${heading}`, '', ...lines].join('\n');

  const definition = chaptersOrdered.find((chapter) => chapter.slug === 'definition');

  const sliceLines = await Promise.all(
    llmsSlices.map(async (slice) => {
      const text = await llmsFullText(slice.id);
      return linkLine(slice.title, url(slice.path), `${slice.summary} (${approxTokens(text)})`);
    }),
  );
  const fullText = await llmsFullText('full');

  const blocks = [
    header(
      `This file indexes every page of the English site. Each chapter, pattern, glossary term, incident case and framework comparison, the pillar page, the role page and the Thesis also has a clean Markdown version at its URL plus .md (linked on its line below, except the glossary terms, where the rule applies as is). The full text is at ${url('/llms-full.txt')}, and in smaller slices listed under "Full text".`,
    ),

    section('Start here', [
      ...(hasStaticRoute(PILLAR_PATH)
        ? [
            described(
              PILLAR_PATH,
              'What is AI governance?',
              'What AI governance is and how it is engineered, with links into the Body of Knowledge.',
            ),
          ]
        : []),
      ...(definition
        ? [page(definition.title, chapterPath(definition), definition.summary)]
        : []),
      page(
        'Body of Knowledge',
        '/bok',
        `The index of the ${chaptersOrdered.length} chapters in ${chapterParts.length} parts, from the definition to the law.`,
      ),
      page('Home', '/', site.description),
    ]),

    section(
      'Body of Knowledge',
      chaptersOrdered.map((chapter) => page(chapter.title, chapterPath(chapter), chapter.summary)),
    ),

    section('Patterns', [
      page(
        'Pattern catalogue',
        '/patterns',
        `The ${patternPages.length} patterns below, grouped by the five stack layers. Chapter 05 (${url('/bok/patterns')}) keeps the template and a summary of each.`,
      ),
      ...patternPages.map(({ entry, def }) =>
        page(`Pattern: ${def.title}`, patternPath(def), entry.data.summary),
      ),
    ]),

    section('Law, obligations and crosswalk', [
      page(
        'Obligation register',
        '/obligations',
        `The ${obligations.length} obligations the book maps, one page each (listed under Optional), with a stable id (AIGE-OBL-<instrument>-<clause>), the duty holder, the date it applies from, its status, the artefact that evidences it and its stack layer. Illustrative, not a claim of conformity.`,
      ),
      page(
        'Obligation register (CSV)',
        '/resources/obligations.csv',
        'The same register as one row per obligation.',
      ),
      page('Obligation register (JSON)', '/resources/obligations.json', 'The same register as JSON.'),
      page(
        'EU AI Act deadlines',
        '/resources/ai-act-deadlines',
        `What applies when under the EU AI Act after the Digital Omnibus (Regulation (EU) 2026/1744): ${aiActMilestones.length} dated milestones with the articles they switch on, what the Omnibus moved, and the Spanish supervisor (AESIA), sandbox and national AI bill (lapsed in October 2026). Updated by milestone; also in Spanish at /es/resources/ai-act-deadlines, with JSON and ICS downloads. Indicative, not legal advice.`,
      ),
      page(
        'Frameworks',
        '/resources/frameworks',
        'The laws, standards, codes and control sets the Body of Knowledge maps against, with the obligation, artefact and stack-layer matrix. Illustrative, not a claim of conformity.',
      ),
      page(
        'Topic × framework crosswalk',
        '/resources/crosswalk',
        'Each Body of Knowledge topic mapped to the EU AI Act, ISO, NIST and Chinese instruments that govern it, clause by clause. Illustrative, not a claim of conformity.',
      ),
      page(
        'Crosswalk (CSV)',
        '/resources/crosswalk.csv',
        'The same mapping as one row per reference, RFC 4180 escaped.',
      ),
      page(
        'Crosswalk (JSON)',
        '/resources/crosswalk.json',
        'The same mapping as JSON, with the disclaimer, version and licence in the payload.',
      ),
      page(
        'Frontier safety crosswalk',
        '/resources/frontier-safety-crosswalk',
        'Three published frontier safety frameworks (Anthropic RSP, OpenAI Preparedness Framework, Google DeepMind Frontier Safety Framework) mapped to NIST AI RMF and ISO/IEC 42001 across 13 governance dimensions. A coverage map, not a conformity claim. Also as .csv and .json.',
      ),
      page(
        'Frontier framework changes',
        '/resources/frontier-framework-changes',
        "The published versions of the same three frontier safety frameworks, each with its date and file hash, and the material changes between consecutive versions, described from the text of the documents. Not exhaustive, and no claim about any lab's conduct. Also as .csv and .json.",
      ),
      described('/resources/dpia-lists', 'National DPIA lists and the EU AI Act'),
      page(
        'AI contract and licence clauses',
        '/resources/contracts',
        'The clauses to check before you deploy a third-party AI system: what each governs, the red flag, a fallback position and the evidence to keep. An engineering checklist, not legal advice.',
      ),
    ]),

    // The "<A> vs <B>" pages under /resources/crosswalk (GEO S5 of the
    // 2026-09-26 audit): the highest-intent comparison queries get a section
    // of their own instead of falling through to "More pages".
    section(
      'Comparisons',
      comparisons.map((c) => {
        const path = comparisonPath(c);
        return described(path, `${c.aName} vs ${c.bName}`, c.answer);
      }),
    ),

    section('Toolkit', [
      page('Toolkit', '/toolkit', `Browser tools built from the book that produce documents you keep. ${toolNotice}`),
      ...toolkitTools
        .filter((tool) => tool.status === 'live')
        .map((tool) => page(`Toolkit: ${tool.title}`, tool.href, tool.summary)),
    ]),

    // Block orp-shell (open reference project): the open control profiles and
    // the research notes. The profiles, and the page of each specified control
    // once control pages are on, come from the registry (src/data/controls):
    // each profile line carries the <title> and description of its page
    // (lib/controls-md.ts profilePageMeta), each control page its own. The
    // crosswalk line carries the page's title and description
    // (lib/controls-crosswalk.ts).
    section('Controls and research', [
      described(
        '/controls',
        'Open AI governance controls',
        'Open control profiles for AI governance: each control with its evidence, mapped to the five-layer stack and reviewed in the open. Versioned and CC BY 4.0.',
      ),
      described(CONTROLS_CROSSWALK_PATH, CROSSWALK_TITLE, CROSSWALK_DESCRIPTION),
      described(
        '/controls/families',
        'AI governance control families',
        'The families that group the open AI governance controls by the outcome they secure, with each definition, its primary-source anchors and its controls.',
      ),
      ...controlProfiles.flatMap((profile) => {
        const meta = profilePageMeta(profile.slug);
        return [
          described(profilePath(profile), meta.seoTitle, meta.description),
          ...controlsIn(profile.slug).flatMap((c) => {
            const path = controlPagePath(c);
            return path ? [page(c.pageTitle ?? c.title, path, c.pageDescription)] : [];
          }),
        ];
      }),
      described(
        '/research',
        'AI governance research notes',
        'Technical notes on the open questions of AI governance engineering: what is assumed, what the evidence shows and what would settle each one.',
      ),
      ...writtenThemes().map((theme) =>
        page(`Research note: ${theme.title}`, researchPath(theme), `Draft. ${theme.question}`),
      ),
      ...experiments.map((entry) => page(`Agent test: ${entry.short}`, experimentPath(entry), entry.description)),
    ]),

    section('Data, API and MCP', [
      page(
        'Open data and API',
        '/resources/data',
        'How to reuse the registers behind the site: static JSON under /api/v1 with a JSON Schema per dataset, an OpenAPI description, stable ids, the versioning promise and the CC BY 4.0 licence.',
      ),
      page(
        'API catalogue (JSON)',
        '/api/v1/index.json',
        'The machine-readable list of every /api/v1 dataset with its schema and page.',
      ),
      page('OpenAPI description', '/api/v1/openapi.json', 'The /api/v1 datasets described as OpenAPI.'),
      page(
        'OSCAL catalog of the open controls (JSON)',
        '/oscal/catalog.json',
        'OSCAL 1.2.3 catalog of the open controls, grouped by control profile. One OSCAL profile per control profile is at /oscal/profiles/<profile>.json.',
      ),
      page(
        'OSCAL mapping of the controls (JSON)',
        '/oscal/mappings/controls.json',
        'OSCAL 1.2.3 mapping collection of the controls to the frameworks of the controls crosswalk. Illustrative, not a claim of conformity.',
      ),
      page(
        'Glossary (JSON)',
        '/glossary.json',
        'Every term with its definition, chapter references and page URL, as JSON.',
      ),
      page(
        'MCP server: how to connect',
        '/mcp',
        'How to connect Claude, Claude Code or any MCP client to the public read-only server, and the twelve tools it offers.',
      ),
      linkLine(
        'Remote MCP server (read-only)',
        MCP_ENDPOINT,
        'A Model Context Protocol server (Streamable HTTP, no authentication) over the same /api/v1 data: the obligation register, the crosswalk, the glossary, the patterns, the templates and schemas, and the chapters; every answer names its source page. Live since 2026-09-25; its code and self-hosting guide are in tools/mcp-server of the repository.',
      ),
      page(
        'MCP server card',
        '/.well-known/mcp.json',
        'The machine-readable description of the MCP server: endpoint, transport, authentication, version and tools.',
      ),
    ]),

    section('Incidents, harms and threats', [
      page(
        'Cases',
        '/cases',
        'Publicly documented AI incidents written as engineering post-mortems: what happened, the failure mode, the control that would have caught it, the evidence it would have left and the obligations it touches.',
      ),
      ...cases.map((entry) => page(`Case: ${entry.title}`, casePath(entry), entry.summary)),
      page(
        'Harms atlas',
        '/resources/harms',
        'The harms AI systems cause to individuals, groups, organisations, society and the environment: each with its failure mode, the control that catches it, the evidence it leaves and real incidents.',
      ),
      page('Harms atlas (JSON)', '/resources/harms.json', 'The same atlas as JSON.'),
      described('/resources/threats', 'AI threat bridge'),
      page('Threat bridge (CSV)', '/resources/threats.csv', 'The same threat bridge as CSV.'),
    ]),

    section('Interactive views', [
      described('/stack', 'The stack'),
      described('/role', 'The role'),
      page(
        'Competency matrix',
        '/role/competencies',
        "A competency matrix for the AI governance engineer: the seven workflows of the role by four rungs of the career ladder in chapter 06, each cell with what a person can own and the evidence that shows it. The author's model, not an industry standard.",
      ),
      described('/path', 'The learning path'),
      page(
        'Discipline map',
        '/map',
        'The whole discipline on one page: every chapter, layer, pattern, workflow, obligation, maturity level and learning stage, as a mind map and as a linked list.',
      ),
      page(
        'Governing AI agents',
        '/agents',
        'The agent control plane in one place: registry, identity and short-lived credentials, tool permissions, human checkpoints, guardrails, kill switches, the patterns and the threats they answer, routed into chapter 23.',
      ),
    ]),

    section('Routes by audience', [
      page(
        'Routes by audience',
        '/for',
        'Six routes through the site, one per audience, each with what to do this week, the obligations that bind that audience and the questions it asks.',
      ),
      ...audiences.map((audience) => page(audience.navLabel, audiencePath(audience), audience.summary)),
      ...liveSiblingHubs().map((hub) => page(hub.label, `/for/${hub.slug}`, hub.summary)),
      described(
        '/frontier',
        'Frontier AI evaluation assurance',
        'Engineering assurance for frontier AI: evaluation environment controls, runtime safeguards and machine-verifiable evidence on the five-layer stack.',
      ),
    ]),

    section('Thesis', [
      page(thesisEn.title, '/thesis', thesisEn.summary),
      page(thesisEs.title, '/es/thesis', `Spanish translation of the Thesis. ${thesisEs.summary}`),
    ]),

    section('Resources', [
      page(
        'Templates and schemas',
        '/resources/templates',
        'JSON Schemas, filled examples and human templates for the records AI governance produces, each field tagged with the obligations it helps evidence. Illustrative, not a claim of conformity.',
      ),
      page(
        'Figures',
        '/figures',
        `The ${figures.length} infographics and the interactive diagrams of the Body of Knowledge, each infographic with its own page, a text alternative, SVG and PNG downloads and a citation.`,
      ),
      page(
        'Glossary',
        '/bok/glossary',
        `Chapter 09: ${getGlossary().length} terms, each defined once with its source, and each with its own page under /glossary/ (listed with its definition under Optional) and a Markdown version at /glossary/<slug>.md.`,
      ),
      page(
        'Tool categories',
        '/resources/tools',
        'Tool categories for each stack layer, every tool with its licence and access model: examples, not endorsements.',
      ),
      page(
        'Reading list',
        '/bok/reading-list',
        `Chapter 10, the canonical annotated bibliography; ${url('/resources/reading-list')} is the same list with audience and jurisdiction filters.`,
      ),
      page(
        'Resources index',
        '/resources',
        'Frameworks, the obligation register, the crosswalk, harms, cases, contracts, templates, figures, tools, the toolkit, the reading list, the glossary, the open data and the discipline map, all extracted from the Body of Knowledge.',
      ),
    ]),

    section('Full text', [
      linkLine(
        'Full text: everything',
        url('/llms-full.txt'),
        `The pillar page, every chapter, every pattern, the role page, the Thesis, the obligation register, the frameworks, the crosswalk, the framework comparisons, the incident cases and the harms atlas, as Markdown, in one file (${approxTokens(fullText)}). Too large for most context windows: prefer the slices below.`,
      ),
      ...sliceLines,
    ]),

    section('Feeds and citation', [
      page('RSS feed', '/rss.xml', 'New and updated chapters and each released version, newest first.'),
      linkLine(
        'Zenodo record',
        `https://doi.org/${site.conceptDoi}`,
        site.doi !== site.conceptDoi
          ? `Archived releases of the Thesis and Body of Knowledge; this concept DOI always resolves to the latest. Current release: https://doi.org/${site.doi}.`
          : 'Archived releases of the Thesis and Body of Knowledge; this concept DOI always resolves to the latest.',
      ),
    ]),

    section('About', [
      page('About', '/about', `Who writes this, how to contribute and how to get in touch. Licensed ${site.license}.`),
      page(
        'Methodology',
        '/about/methodology',
        'How sources are chosen and tagged, how dated claims are re-verified, how corrections and reviews work, and how releases are versioned with DOIs.',
      ),
      described('/about/changelog', 'Changelog'),
      described('/about/contributors', 'Contributors'),
      described(
        '/about/independence',
        'Independence',
        'Who pays for the site, what ties its author has and what paid work he may do in the field.',
      ),
      described(
        '/contribute',
        'Contribute to open AI controls',
        'How to contribute to the open controls and research notes: issue forms for a control review, a mapping or a correction, and how review works.',
      ),
      described(
        '/privacy',
        'Privacy',
        'What the site, the newsletter and the MCP server collect, who receives it, how long it is kept and how to delete it.',
      ),
    ]),
  ];

  // Any static page no section above names: listed with its own title and
  // description, so a new page is indexed the day it ships.
  const unlisted = staticRoutes().filter((route) => !listed.has(route.path));
  if (unlisted.length > 0) {
    blocks.push(
      section(
        'More pages',
        unlisted.map((route) => {
          const meta = pageMeta(route);
          return page(meta.title || route.path, route.path, meta.description || undefined);
        }),
      ),
    );
  }

  // llmstxt.org: the "Optional" section holds the URLs a reader with a short
  // context can skip. Here: one page per obligation, per figure and per term,
  // each with its first sentence so the line itself answers "what is it".
  blocks.push(
    section('Optional', [
      ...obligations.map((row) =>
        page(`Obligation ${row.id}: ${row.obligation}`, obligationPath(row), firstSentence(row.requirement)),
      ),
      ...figures
        .filter((figure) => hasFigureArt(figure.id))
        .map((figure) => page(`Figure: ${figure.title}`, `/figures/${figure.id}`, figure.alt)),
      ...getGlossary().map((entry) =>
        linkLine(`Term: ${entry.term}`, url(entry.url), firstSentence(entry.definition)),
      ),
    ]),
  );

  return textResponse(document(blocks));
};
