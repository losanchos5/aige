// updates.ts: what changed on the site, in plain words, newest first. The strip
// under the home hero, /about/updates, the RSS feed and the "Last updated" line
// of the footer read this list.
//
// Every change a reader would notice adds one entry here in the same pull
// request (CONTRIBUTING.md, "Rules every PR must follow"): a new page or tool, a
// law or date that changed, a corrected fact. Dependency bumps, refactors and
// test changes do not. `date` is the day the change went live, never a planned
// one; an entry is history, so it is not rewritten when its page changes again.

const EM_DASH = String.fromCharCode(0x2014);

export type UpdateKind = 'new' | 'updated' | 'corrected';

export interface Update {
  /** Stable kebab id: the entry's anchor on /about/updates and its feed guid. */
  id: string;
  /** YYYY-MM-DD the change was published. */
  date: string;
  kind: UpdateKind;
  /** What changed, as a headline (90 characters at most). */
  title: string;
  /** One or two sentences: what a reader finds now. */
  note: string;
  /** Site path of the page to open; may carry a fragment. */
  href: string;
}

export const UPDATE_KIND_LABEL: Readonly<Record<UpdateKind, string>> = {
  new: 'New',
  updated: 'Updated',
  corrected: 'Corrected',
};

export const updates: readonly Update[] = [
  {
    id: 'home-hero-lede-2027-01',
    date: '2027-01-02',
    kind: 'updated',
    title: 'A shorter line under the home headline, and more of the painting',
    note: 'The sentence under the headline is now ten words and larger, so it reads at a glance. In the light theme the veil over the Monet is thinner, so the painting shows more of its colour.',
    href: '/',
  },
  {
    id: 'reading-page-mats-2027-01',
    date: '2027-01-02',
    kind: 'updated',
    title: 'Reading pages: one painting for the title and the menu',
    note: 'On chapters, patterns and the Thesis the title and the left menu now sit on the same painting, instead of three separate pictures. Each section of the Thesis opens on a band of a different Monet.',
    href: '/thesis',
  },
  {
    id: 'monet-mats-2027-01',
    date: '2027-01-01',
    kind: 'updated',
    title: 'More Monet: paintings on every page, around lists and diagrams',
    note: 'Every page now opens on a painting, long lists have one beside them, and every diagram and chart has a painted frame. Nineteen Monets, all public domain.',
    href: '/stack',
  },
  {
    id: 'home-painting-breeze-2027-01',
    date: '2027-01-01',
    kind: 'updated',
    title: 'A breeze through the Monet on the home page',
    note: 'The trees in The Seine at Giverny now sway in the wind, and their reflection moves with them. Click or tap the line of frameworks under the headline to pause it.',
    href: '/',
  },
  {
    id: 'new-mark-folding-header-2027-01',
    date: '2027-01-01',
    kind: 'updated',
    title: 'A new mark, and a header that tells you where you are',
    note: 'The five layers of the stack now form the A of AI Governance Engineer. As you scroll, the name shortens to AIGE and the title of the page takes its place.',
    href: '/stack',
  },
  {
    id: 'us-state-laws-in-force-2027',
    date: '2027-01-01',
    kind: 'updated',
    title: 'Three US state AI rules are now in force',
    note: 'New York RAISE, Colorado SB 26-189 and the California CPPA duties on automated decisions apply from 1 January 2027. Enforcement in Colorado is paused under a court stipulation.',
    href: '/bok/ai-laws-worldwide',
  },
  {
    id: 'case-law-recheck-2026-12',
    date: '2027-01-01',
    kind: 'corrected',
    title: 'Case law and standards re-checked to 31 December 2026',
    note: 'Thomson Reuters v. ROSS, Getty v Stability AI, Kneschke v LAION and Like Company v Google read as they stand today, and so do the EEOC selection guidelines.',
    href: '/bok/existing-law',
  },
  {
    id: 'toolkit-fixes-2026-12',
    date: '2027-01-01',
    kind: 'corrected',
    title: 'Three toolkit results fixed',
    note: 'The AI Act triage, the fairness metric chooser and the agent control profile no longer state anything you did not answer or the law does not say.',
    href: '/toolkit',
  },
  {
    id: 'mcp-server-0-7',
    date: '2026-12-24',
    kind: 'updated',
    title: 'MCP server 0.7.0',
    note: 'Controls can be filtered by family and by who carries them out, and long lists come back short.',
    href: '/mcp',
  },
  {
    id: 'five-control-profiles',
    date: '2026-12-23',
    kind: 'new',
    title: 'Five new control profiles: the catalogue goes from 93 to 192 controls',
    note: 'General-purpose and frontier models, high-risk providers, rights and fairness, the governance programme and AI security. All are drafts, open for technical review.',
    href: '/controls',
  },
  {
    id: 'certification-map',
    date: '2026-12-23',
    kind: 'new',
    title: 'A map of AI governance certifications',
    note: 'Credentials placed by subject and by what the issuer asks for first, each read on its issuer\'s own page.',
    href: '/for/certifications',
  },
  {
    id: 'en-18286-and-nist-draft',
    date: '2026-12-23',
    kind: 'updated',
    title: 'EN 18286 is cited in the Official Journal, and NIST has a 2.0 draft',
    note: 'What the citation covers and what it does not, and why AI RMF 1.0 is still the version to cite.',
    href: '/bok/regulatory-map',
  },
  {
    id: 'legal-dates-2026-12',
    date: '2026-12-23',
    kind: 'updated',
    title: 'AI Act duties of 2 December now apply, and the Spanish AI bill lapsed',
    note: 'The new Article 5 bans and the Article 50(2) marking duty for earlier generative systems are marked as applying.',
    href: '/resources/ai-act-deadlines',
  },
  {
    id: 'attestation-entry',
    date: '2026-12-23',
    kind: 'new',
    title: 'Attestation joins the glossary',
    note: 'A contribution from the community, by hs150 on GitHub.',
    href: '/glossary/attestation',
  },
  {
    id: 'oscal-export',
    date: '2026-11-18',
    kind: 'new',
    title: 'The control catalogue in OSCAL',
    note: 'The catalogue, its profiles and the control mapping as machine-readable OSCAL files, validated on every build.',
    href: '/resources/data',
  },
  {
    id: 'competency-matrix',
    date: '2026-11-17',
    kind: 'new',
    title: 'Competency matrix for the role',
    note: 'Seven workflows by four rungs of the career ladder, each cell with the evidence that shows it.',
    href: '/role/competencies',
  },
  {
    id: 'frontier-change-tracker',
    date: '2026-11-17',
    kind: 'new',
    title: 'Frontier framework change tracker',
    note: 'What each new version of the frontier safety frameworks changed, and whether the lab said so.',
    href: '/resources/frontier-framework-changes',
  },
  {
    id: 'ai-act-deadlines-page',
    date: '2026-09-30',
    kind: 'new',
    title: 'AI Act deadlines, in English and Spanish',
    note: 'What applies when after the Digital Omnibus, with a calendar file to subscribe to.',
    href: '/resources/ai-act-deadlines',
  },
  {
    id: 'frontier-safety-crosswalk',
    date: '2026-09-30',
    kind: 'new',
    title: 'Frontier safety crosswalk',
    note: 'Three frontier safety frameworks mapped to NIST AI RMF and ISO/IEC 42001, dimension by dimension.',
    href: '/resources/frontier-safety-crosswalk',
  },
  {
    id: 'obligation-lookup',
    date: '2026-09-29',
    kind: 'new',
    title: 'Look up an obligation by article',
    note: 'Type "AI Act 14" or "GDPR 35" and land on what it requires and what else covers it.',
    href: '/obligations#lookup',
  },
  {
    id: 'dpia-lists',
    date: '2026-09-28',
    kind: 'new',
    title: 'National DPIA lists, read for AI',
    note: 'The national lists in the EDPB register and where they meet the high-risk areas of the AI Act. Idea by Aurélie Pols.',
    href: '/resources/dpia-lists',
  },
];

/** The date (YYYY-MM-DD) of the newest entry. */
export const latestUpdate = (): string => updates[0].date;

/** Every problem in the list; empty when all hold. */
export function updateProblems(list: readonly Update[] = updates): string[] {
  const problems: string[] = [];
  const ids = new Set<string>();
  list.forEach((u, i) => {
    const at = `updates.ts ${u.id}`;
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(u.id)) problems.push(`${at}: id must be lower-case kebab`);
    if (ids.has(u.id)) problems.push(`${at}: duplicate id`);
    ids.add(u.id);
    const day = new Date(`${u.date}T00:00:00Z`);
    if (Number.isNaN(day.getTime()) || day.toISOString().slice(0, 10) !== u.date)
      problems.push(`${at}: date must be a real YYYY-MM-DD`);
    else if (day.getTime() > Date.now()) problems.push(`${at}: dated in the future`);
    if (i > 0 && u.date > list[i - 1].date) problems.push(`${at}: newer than the entry above it`);
    if (!(u.kind in UPDATE_KIND_LABEL)) problems.push(`${at}: unknown kind ${u.kind}`);
    if (!u.title.trim() || u.title.length > 90) problems.push(`${at}: title must be 1 to 90 characters`);
    if (!u.note.trim()) problems.push(`${at}: empty note`);
    if (!/^\/[a-z0-9/-]*(?:#[a-z0-9-]+)?$/.test(u.href)) problems.push(`${at}: href must be a site path`);
    if (JSON.stringify(u).includes(EM_DASH)) problems.push(`${at}: em dash`);
  });
  return problems;
}
