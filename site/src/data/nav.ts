// Single source of truth for site navigation: the desktop group bar, the mobile
// drawer, the footer sitemap and the chapter rail all build from `nav`, `feeds`
// and `project`. The only runtime imports allowed here are the already-verified
// data modules `chapters`, `parts` and `site`.
import { chaptersOrdered } from './chapters';
import { bookParts, chapterNum, countWord } from './parts';
import { site } from './site';
import type { PaintingId } from './paintings';

export interface NavItem {
  label: string;
  href: string;
  /** One-line destination description (<= 90 chars). Omitted for chapters. */
  description?: string;
  /** Two-digit chapter number; present only for Body of Knowledge chapters. */
  num?: string;
  /** External link: rendered with target=_blank rel=noopener noreferrer. */
  external?: boolean;
  /** `footer` items appear only in the footer sitemap, not the header/drawer. */
  placement?: 'all' | 'footer';
  /**
   * Umami click event (data-umami-event) for items that are file downloads or
   * machine-readable data; the renderers add `data-umami-event-file` = href.
   */
  event?: string;
  /**
   * Other route prefixes this item owns for the current-group highlight, when
   * its pages live outside `href` (the per-term /glossary/<slug> pages belong
   * to the Glossary item, whose href is the glossary chapter).
   */
  owns?: string[];
}

/** A named sub-list of a group's items: one part of the Body of Knowledge. */
export interface NavSection {
  id: string;
  /** Part title. */
  label: string;
  /** Chapter-number range of the part, e.g. `14–17, 23`; absent for a named group of plain links. */
  range?: string;
  /** The section's items (a part's chapters); every one of them is also in the group's `items`. */
  items: NavItem[];
}

export interface NavGroup {
  id: 'thesis' | 'bok' | 'practice' | 'for-you' | 'reference' | 'map' | 'about';
  label: string;
  description: string;
  /** Direct-link groups (thesis, map) and lead-link groups (bok, for-you,
   *  reference, about) set this; Practice has no lead link. */
  href?: string;
  items: NavItem[];
  /**
   * Optional grouping of `items` into named sub-lists (the parts of the Body of
   * Knowledge, the four groups of Reference). `items` stays the flat list every consumer can iterate; the
   * renderers draw the sections when a group has them.
   */
  sections?: NavSection[];
  /** Desktop menu card: the Monet behind it (its `menu` crop in paintings.ts). */
  painting?: PaintingId;
  /**
   * Mobile menu only: one short line under the group's name in the collapsed
   * row (<= 48 chars), so every group reads at a glance before it is opened.
   */
  hint?: string;
  /**
   * Mobile menu only: the label of the row, first in the open group, that
   * links the group's landing page (`href`).
   */
  overview?: string;
}

// Every chapter, as a compact panel/footer row (number + short title).
const chapterItem = (chapter: (typeof chaptersOrdered)[number]): NavItem => ({
  label: chapter.shortTitle,
  href: `/bok/${chapter.slug}`,
  num: chapterNum(chapter.order),
});
const chapterItems: NavItem[] = chaptersOrdered.map(chapterItem);

// The same chapters grouped by part, in the parts' reading order.
const chapterSections: NavSection[] = bookParts.map((part) => ({
  id: part.id,
  label: part.title,
  range: part.range,
  items: part.chapters.map(chapterItem),
}));

export const nav: NavGroup[] = [
  {
    id: 'thesis',
    label: 'The Thesis',
    description: 'The argument the site is built to make, end to end.',
    hint: 'The argument, end to end',
    href: '/thesis',
    items: [
      {
        label: 'La Tesis (español)',
        href: '/es/thesis',
        description: 'The Thesis in Spanish.',
        placement: 'footer',
      },
    ],
  },
  {
    id: 'bok',
    painting: 'morning-seine-giverny',
    label: 'Body of Knowledge',
    description: `${chaptersOrdered.length} chapters in ${countWord(bookParts.length)} parts, from the definition to the law.`,
    hint: `${chaptersOrdered.length} chapters in ${countWord(bookParts.length)} parts`,
    overview: 'Book index, all parts',
    href: '/bok',
    items: chapterItems,
    sections: chapterSections,
  },
  {
    id: 'practice',
    painting: 'pourville-misty-morning',
    label: 'Practice',
    description: 'How the discipline is done: role, stack, patterns, controls, tools, path and agents.',
    hint: 'Role, stack, patterns, controls, path, agents',
    items: [
      {
        label: 'What is AI governance?',
        href: '/ai-governance',
        description: 'The field defined from the sources: frameworks compared, roles, maturity, how to start.',
      },
      {
        label: 'The Role',
        href: '/role',
        description: 'What an AI Governance Engineer does: seven workflows, skills, market.',
      },
      {
        label: 'Competency matrix',
        href: '/role/competencies',
        description: 'Seven workflows by four rungs: what a person can own, with the evidence.',
      },
      {
        label: 'The Stack',
        href: '/stack',
        description: 'Five layers, one evidence chain: the reference architecture.',
      },
      {
        label: 'Patterns',
        href: '/patterns',
        description: 'Reusable patterns, each named to the stack layer it serves.',
      },
      {
        label: 'Controls',
        href: '/controls',
        description: 'Open control profiles for evaluation environments and agent runtime, with their evidence.',
      },
      {
        label: 'Learning path',
        href: '/path',
        description: 'Four stages from foundations to proof; mark your own progress.',
      },
      {
        label: 'Toolkit',
        href: '/toolkit',
        description: 'Browser tools built from the book, starting with the maturity self-check.',
      },
      {
        label: 'Maturity model',
        href: '/bok/maturity-model',
        description: 'Where a governance function stands, and what the next level demands.',
      },
      {
        label: 'Agents',
        href: '/agents',
        description: 'Governing AI agents: registry, identity, permissions and kill switches.',
      },
    ],
  },
  {
    id: 'for-you',
    painting: 'antibes-morning',
    label: 'For you',
    description: 'Routes through the site by audience, plus frontier labs, AIGP and certifications.',
    hint: 'Routes by role, frontier labs, certifications',
    overview: 'All audiences',
    href: '/for',
    items: [
      {
        label: 'Engineers',
        href: '/for/engineers',
        description: 'Build the controls that leave the evidence: pipeline, evals, runtime, records.',
      },
      {
        label: 'CISOs and risk leads',
        href: '/for/ciso-risk',
        description: 'AI risk in the register you run: agentic threats, incident clocks, assurance.',
      },
      {
        label: 'Legal counsel and DPOs',
        href: '/for/legal-dpo',
        description: 'The AI Act, data protection and existing law as obligations with artefacts.',
      },
      {
        label: 'Executives and boards',
        href: '/for/executives-board',
        description: 'The decisions that are yours, the indicators to ask for, the dates ahead.',
      },
      {
        label: 'Public sector',
        href: '/for/public-sector',
        description: 'FRIA before first use, registration, notice to citizens and procurement.',
      },
      {
        label: 'SMEs and start-ups',
        href: '/for/smes',
        description: 'Proportionate governance: the floor, what the law eases, a first week.',
      },
      {
        label: 'Frontier labs & evaluators',
        href: '/frontier',
        description: 'Evaluation environments, runtime safeguards and assurance evidence for frontier labs.',
      },
      {
        label: 'AIGP coverage map',
        href: '/for/aigp',
        description: 'Where the book teaches each AIGP BoK v2.1 indicator, with study paths.',
      },
      {
        label: 'Certifications',
        href: '/for/certifications',
        description: 'AIGP, ISO/IEC 42001 schemes, AAISM and AAIA, neutrally, and how the book relates.',
      },
    ],
  },
  {
    id: 'reference',
    painting: 'seine-giverny',
    label: 'Reference',
    description: 'Frameworks, obligations, crosswalk, harms, incidents, research, figures, data, glossary.',
    hint: 'Frameworks, obligations, incidents, research',
    overview: 'All resources',
    href: '/resources',
    items: [
      {
        label: 'Frameworks',
        href: '/resources/frameworks',
        description: 'The laws, standards, codes and control sets the book maps against.',
      },
      {
        label: 'Obligations',
        href: '/obligations',
        description: 'Every obligation with a stable id, its date, status, artefact and layer.',
      },
      {
        label: 'AI Act deadlines',
        href: '/resources/ai-act-deadlines',
        description: 'What applies when under the EU AI Act after the Digital Omnibus, updated by milestone.',
      },
      {
        label: 'Plazos del Reglamento de IA (español)',
        href: '/es/resources/ai-act-deadlines',
        description: 'The AI Act deadlines in Spanish.',
        placement: 'footer',
      },
      {
        label: 'Crosswalk',
        href: '/resources/crosswalk',
        description: 'One governance topic per row, across the instruments that bind it.',
      },
      {
        label: 'Frontier safety crosswalk',
        href: '/resources/frontier-safety-crosswalk',
        description: 'Three frontier safety frameworks mapped to NIST AI RMF and ISO/IEC 42001.',
      },
      {
        label: 'Frontier framework changes',
        href: '/resources/frontier-framework-changes',
        description: 'Version history of the three frontier safety frameworks and what changed between versions.',
      },
      {
        label: 'National DPIA lists',
        href: '/resources/dpia-lists',
        description: 'The GDPR Art. 35(4) lists by country, read for AI and mapped to Annex III.',
      },
      {
        label: 'Harms atlas',
        href: '/resources/harms',
        description: 'AI harms by level, each with its failure mode, control, evidence and incidents.',
      },
      {
        label: 'Threat bridge',
        href: '/resources/threats',
        description: 'OWASP, MITRE ATLAS and NIST threat ids mapped to the pattern and test that answer each.',
      },
      {
        label: 'Incidents',
        href: '/cases',
        description: 'Public AI incidents as post-mortems: which control would have caught them.',
      },
      {
        label: 'Research',
        href: '/research',
        description: 'Technical notes on open questions: drafts, methods and what would settle them.',
      },
      {
        label: 'The red button test',
        href: '/experiments/red-button',
        description: 'You press STOP on an AI agent that is paying invoices: which brakes hold, replayed.',
      },
      {
        label: 'Contracts',
        href: '/resources/contracts',
        description: 'AI contract and licence clauses: red flags, fallbacks and the evidence to keep.',
      },
      {
        label: 'Templates & schemas',
        href: '/resources/templates',
        description: 'Schemas, examples and templates for governance records, tagged by obligation.',
      },
      {
        label: 'Figures',
        href: '/figures',
        description: 'Every diagram and infographic in the book, citable and downloadable.',
      },
      {
        label: 'Open data & API',
        href: '/resources/data',
        description: 'The registers as static JSON with schemas, an OpenAPI file and stable ids.',
      },
      {
        label: 'MCP server',
        href: '/mcp',
        description: 'Ask Claude or any MCP client and get answers read from this site, with sources.',
      },
      {
        label: 'Tools',
        href: '/resources/tools',
        description: 'Reference tool categories per layer: examples, not endorsements.',
      },
      {
        label: 'Glossary',
        href: '/bok/glossary',
        description: 'Every term defined once, each with its own page, linked to its chapter.',
        owns: ['/glossary'],
      },
      {
        label: 'Reading list',
        href: '/bok/reading-list',
        description: 'The annotated bibliography that formed the discipline.',
      },
    ],
  },
  {
    id: 'map',
    label: 'The map',
    description: 'The discipline as a mind map: chapters, layers and patterns on one canvas.',
    hint: 'The discipline on one canvas',
    href: '/map',
    items: [],
  },
  {
    id: 'about',
    painting: 'vernon-church-fog',
    label: 'About',
    description: 'Who writes this, how it is versioned and cited, how to contribute.',
    hint: 'Who writes this, changelog, contribute',
    overview: 'About the project',
    href: '/about',
    items: [
      {
        label: 'Changelog',
        href: '/about/changelog',
        description: 'What changed in each versioned release.',
      },
      {
        label: 'Contributors',
        href: '/about/contributors',
        description: 'The people who wrote, reviewed and corrected the text.',
      },
      {
        label: 'Methodology',
        href: '/about/methodology',
        description: 'How sources are chosen and tagged, dates kept current and errors corrected.',
      },
      {
        label: 'Independence',
        href: '/about/independence',
        description: 'Who pays for the site, what ties its author has and how paid work is announced.',
      },
      {
        label: 'Contribute',
        href: '/contribute',
        description: 'Propose a control, an implementation, a mapping or a correction; how review works.',
      },
      {
        label: 'Privacy',
        href: '/privacy',
        description: 'What the site, the newsletter and the MCP server collect, and how to delete it.',
        placement: 'footer',
      },
    ],
  },
];

// Downloadable feeds and machine-readable data. The datasets carry the Umami
// `download` event; the RSS feed is a subscription, not a download.
export const feeds: NavItem[] = [
  { label: 'RSS (changelog)', href: '/rss.xml' },
  { label: 'Glossary JSON', href: '/glossary.json', event: 'download' },
  { label: 'Crosswalk CSV', href: '/resources/crosswalk.csv', event: 'download' },
  { label: 'Crosswalk JSON', href: '/resources/crosswalk.json', event: 'download' },
  { label: 'Obligations CSV', href: '/resources/obligations.csv', event: 'download' },
  { label: 'Obligations JSON', href: '/resources/obligations.json', event: 'download' },
  { label: 'Harms JSON', href: '/resources/harms.json', event: 'download' },
  { label: 'Open data API', href: '/api/v1/index.json', event: 'download' },
  { label: 'Open controls JSON', href: '/api/v1/controls.json', event: 'download' },
];

// Reference: the desktop panel names four groups, no descriptions. Every panel
// item (not footer-only) is in exactly one of them; nav.spec.ts fails and names
// an item that is in none.
const referenceGroups: [label: string, items: string[]][] = [
  ['Law and deadlines', ['Frameworks', 'Obligations', 'AI Act deadlines', 'National DPIA lists', 'Crosswalk']],
  ['Frontier labs', ['Frontier safety crosswalk', 'Frontier framework changes', 'Research']],
  ['Risk and incidents', ['Harms atlas', 'Threat bridge', 'Incidents', 'The red button test', 'Contracts']],
  [
    'Data and reading',
    ['Templates & schemas', 'Figures', 'Open data & API', 'MCP server', 'Tools', 'Glossary', 'Reading list'],
  ],
];
const reference = nav.find((group) => group.id === 'reference')!;
reference.sections = referenceGroups.map(([label, labels]) => ({
  id: label.toLowerCase().replace(/[^a-z]+/g, '-'),
  label,
  items: labels.map((name) => {
    const item = reference.items.find((i) => i.label === name);
    if (!item) throw new Error(`nav.ts: no Reference item "${name}"`);
    return item;
  }),
}));

// Off-site project links.
export const project: NavItem[] = [
  { label: 'GitHub', href: site.github, external: true },
  { label: 'LinkedIn', href: site.linkedin, external: true },
  { label: 'LinkedIn Page', href: site.linkedinPage, external: true },
  { label: 'DOI', href: `https://doi.org/${site.doi}`, external: true },
  { label: 'Contribute', href: '/contribute' },
];

/**
 * Normalise a pathname to a clean route. With Astro's `build.format: 'file'`,
 * `Astro.url.pathname` carries a `.html` suffix at build time
 * (`/resources/tools.html`, `/index.html`), so we strip that and any trailing
 * slash before matching. Keeps '/' for the home route.
 */
function normalise(pathname: string): string {
  let p = pathname.replace(/\.html$/, '');
  p = p.replace(/\/index$/, '');
  p = p.replace(/\/+$/, '');
  return p || '/';
}

function isPrefixOf(href: string, path: string): boolean {
  return path === href || (href !== '/' && path.startsWith(href + '/'));
}

/**
 * Resolve the current route to the longest-prefix internal href and the group
 * that owns it. On a tie (e.g. `/bok/patterns` sits in both Body of Knowledge
 * and Practice) the Practice, For you, Reference, Map, About and Thesis groups
 * win over Body of Knowledge, so a chapter surfaced by a Practice item lights
 * Practice.
 */
export function resolveCurrent(pathname: string): { href?: string; groupId?: string } {
  const path = normalise(pathname);
  const priority: NavGroup['id'][] = ['thesis', 'practice', 'for-you', 'reference', 'map', 'about', 'bok'];
  const groups = [...nav].sort((a, b) => priority.indexOf(a.id) - priority.indexOf(b.id));

  let best: { href?: string; groupId?: string; len: number } = { len: -1 };
  for (const group of groups) {
    // Each candidate is a route prefix and the href it resolves to: an item's
    // own href, plus any prefix it `owns` (resolving to the item's href).
    const candidates: { prefix: string; href: string }[] = [];
    if (group.href) candidates.push({ prefix: group.href, href: group.href });
    for (const item of group.items) {
      if (item.external || !item.href.startsWith('/')) continue;
      candidates.push({ prefix: item.href, href: item.href });
      for (const prefix of item.owns ?? []) candidates.push({ prefix, href: item.href });
    }
    for (const { prefix, href } of candidates) {
      if (isPrefixOf(prefix, path) && prefix.length > best.len) {
        best = { href, groupId: group.id, len: prefix.length };
      }
    }
  }
  return { href: best.href, groupId: best.groupId };
}

/** Every unique internal href in the model, including footer-only and feeds. */
export function allHrefs(): string[] {
  const set = new Set<string>();
  const add = (href?: string, external?: boolean) => {
    if (!href || external || !href.startsWith('/')) return;
    set.add(href);
  };
  for (const group of nav) {
    add(group.href);
    for (const item of group.items) add(item.href, item.external);
  }
  for (const feed of feeds) add(feed.href, feed.external);
  for (const link of project) add(link.href, link.external);
  return [...set];
}
