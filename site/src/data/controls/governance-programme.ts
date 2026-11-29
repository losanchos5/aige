// controls/governance-programme.ts: the Governance Programme Control Profile,
// v0.1 (draft). Twenty-two reference controls, AIGE-CTL-ORG-001 to 022, for the
// programme an organisation that develops or uses AI runs whatever its role:
// governance (001 to 005), inventory and classification (006 to 010), risk and
// impact assessment (011 to 015), third parties (016 to 020), and AI literacy
// and use policy (021 to 022). None is specific to one AI system.
//
// Each control is `derived` from an AI Act article or from NIST AI RMF 1.0, and
// nothing else:
//
//   derivedFrom -> kind `source`, pointing at the control's own references: an
//                  AI Act article (consolidated text as at 27 July 2026, as
//                  amended by Regulation (EU) 2026/1744) or NIST AI RMF 1.0.
//                  Where NIST is the origin the control is not a legal duty,
//                  and what is this profile's design choice is said so in the
//                  scope or an implementation note
//   objective, failureModes, scope, verification, evidence, openQuestions
//               -> the candidate sheet of task 5.1 (handoffs/controls-taxonomy/
//                  phase2-org-candidates.md), written in this site's own words;
//                  no passage of any instrument is copied
//   mappings    -> the AI Act obligation rows of ../frameworks.ts for the
//                  articles restated, and NIST AI RMF subcategories where the
//                  official text plainly matches. No ISO/IEC 42001 Annex A id:
//                  the standard was not read
//   references  -> the origin first; the instruments that only corroborate
//                  (SR 26-2, PRA SS1/23, OMB M-25-21, CETS 225) are additional
//                  references with their limits stated in the scope or an open
//                  question: SR 26-2 excludes generative and agentic AI, PRA
//                  SS1/23 addresses models in banks and does not mention AI by
//                  name, OMB M-25-21 binds US federal agencies only
//
// Candidates of the sheet that are not controls of their own:
//   CAND-02 (legal requirements identified): folded into 001. Its origin, NIST
//     GOVERN 1.1, is one sentence; it gives no artefact the policy set cannot
//     hold, so the list of requirements is evidence and a failure mode of 001.
//   CAND-17 (re-assessment triggers): folded into 013. Its source (OMB item D)
//     is the same section as 013's example; the per-deployment trigger is
//     AIGE-CTL-DEPLOY-007, and what was left (a schedule, and the provider side)
//     is a plan inside the impact assessment, not a control.
//   CAND-24 (operator proficiency): dropped. Assessing proficiency for one
//     system is AIGE-CTL-DEPLOY-003 and agents' training is DEPLOY-016; the
//     rest is a cycle the origin leaves "as determined by the agency". 021 says
//     where the line is.
//
// Order is deliberate and permanent once published: governance, inventory, risk
// and impact, third party, literacy and use policy, each in the order of the
// sheet. No control states when an article starts to apply: the dates of several
// of these articles are legally unsettled, and a draft control specification is
// not the place to settle them. This site has no affiliation with the Commission.
//
// Layer (../stack.ts): the layer of the evidence artefact the control leaves.
// 1 for process and policy records, 2 for documentation, 3 for test results,
// 4 for measures built into the system, 5 for registers and records kept.
//
// Draft control specifications, open for technical review; illustrative, not a
// claim of conformity, not legal advice. Types and rules: ./index.ts.
import type { Control, ControlMappings, ControlProfile, ControlVerification, ObservationExample } from './index';
import type { Actor } from './families';
import type { Source } from '../../lib/sources';
import { actText } from './gpai-and-frontier-models';

const PROFILE = 'governance-programme';

export const governanceProgrammeProfile: ControlProfile = {
  slug: PROFILE,
  title: 'Governance Programme Control Profile',
  shortTitle: 'Governance programme',
  version: '0.1',
  status: 'draft',
  reviewerStatus: 'open',
  summary:
    'Reference controls for the programme an organisation that develops or uses AI runs, whatever its role: governance, inventory and classification, risk and impact assessment, third parties, AI literacy and use policy. Every control is a draft derived from a primary source, open for technical review.',
  scope:
    'The organisational programme an organisation that develops or uses AI runs whatever its role: governance, inventory and classification, risk and impact assessment, third parties, literacy and use policy. It is not specific to one AI system. The duties of the provider of a high-risk system are the high-risk provider profile\'s, and the controls around one deployment are the deployment and monitoring profile\'s.',
  published: '2026-11-28',
  updated: '2026-11-28',
  authors: ['jorge-garcia-aibar'],
  reviewers: [],
  changelog: [
    {
      version: '0.1',
      date: '2026-11-28',
      note: 'First draft: 22 controls derived from NIST AI RMF 1.0, AI Act Arts. 4, 5, 6, 25, 26, 27 and 49 (consolidated text as at 27 July 2026), each read in the primary text, with OMB M-25-21 and the bank supervisory texts SR 26-2 and PRA SS1/23 as additional references; open for technical review.',
    },
  ],
  issueTemplate: 'control-review.yml',
};

/** No control of this profile is specified yet, so it has no example observations. */
export const observationExamples: readonly ObservationExample[] = [];

// ---------------------------------------------------------------------------
// References. The origin first; the other instruments are corroboration only.

const READ = '2026-11-28';

const ART_3 = actText('art_3', 'Art. 3', 'definitions; point (56) AI literacy');
const ART_4 = actText('art_4', 'Art. 4', 'AI literacy');
const ART_5 = actText('art_5', 'Art. 5', 'prohibited AI practices');
const ART_6 = actText('art_6', 'Art. 6', 'classification rules for high-risk AI systems; paragraphs 1 to 4, including 1a to 1c');
const ANNEX_III = actText('anx_III', 'Annex III', 'high-risk AI systems referred to in Article 6(2)');
const ART_25 = actText('art_25', 'Art. 25', 'responsibilities along the AI value chain; paragraphs 1, 2, 4 and 5');
const ART_26 = actText('art_26', 'Art. 26', 'obligations of deployers of high-risk AI systems; paragraph 8');
const ART_27 = actText('art_27', 'Art. 27', 'fundamental rights impact assessment for high-risk AI systems; paragraphs 1 to 5');
const ART_49 = actText('art_49', 'Art. 49', 'registration; paragraphs 2 to 5');
const ANNEX_VIII = actText('anx_VIII', 'Annex VIII', 'information submitted upon registration; Section C for deployers');

const CORROBORATION = 'cited as corroborating practice, not as an origin of the control';

const NIST_RMF: Source = {
  title: 'Artificial Intelligence Risk Management Framework (AI RMF 1.0), NIST AI 100-1',
  gloss:
    'GOVERN 1.1 to 6.2, MAP 1.5, 3.3, 4.1, 4.2 and 5.1, MEASURE 1.3, MANAGE 1.1, 1.3, 1.4, 3.1 and 3.2, as Tables 1 to 4 print them; a voluntary framework, not a requirement on anyone, cited as the origin of a control only where that control says so',
  publisher: 'NIST',
  date: '2023-01-26',
  url: 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf',
  verified: 'primary',
};

const OMB: Source = {
  title: 'OMB Memorandum M-25-21, Accelerating Federal Use of AI through Innovation, Governance, and Public Trust',
  gloss:
    'Sections 3 to 5; binds US executive agencies, not organisations in general, and uses US federal constructs (Chief AI Officer, high-impact AI); an additional reference of a control, never its origin',
  publisher: 'US Office of Management and Budget',
  date: '2025-04-03',
  url: 'https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf',
  verified: 'primary',
};

const SR: Source = {
  title: 'Supervisory Guidance on Model Risk Management (SR 26-2, attachment)',
  gloss:
    'Sections III, IV, VI and VII and footnote 3; guidance for banking organisations that sets no enforceable standards, and its footnote 3 puts generative and agentic AI models out of its scope; the date is that of the letter, 17 April 2026',
  publisher: 'Board of Governors of the Federal Reserve System, FDIC and OCC',
  date: '2026-04-17',
  url: 'https://www.federalreserve.gov/supervisionreg/srletters/SR2602a1.pdf',
  verified: 'primary',
};

const PRA: Source = {
  title: 'PRA SS1/23, Model risk management principles for banks',
  gloss:
    'Principles 1 and 2 read; a supervisory statement for UK banks on models that does not mention AI by name; published May 2023, the date is the day it was read',
  publisher: 'Bank of England, Prudential Regulation Authority',
  date: READ,
  url: 'https://www.bankofengland.co.uk/-/media/boe/files/prudential-regulation/supervisory-statement/2023/ss123.pdf',
  verified: 'primary',
};

const COE: Source = {
  title: 'Council of Europe Framework Convention on Artificial Intelligence and Human Rights, Democracy and the Rule of Law (CETS 225)',
  gloss: `Art. 16 read; it binds the Parties, not organisations; ${CORROBORATION}`,
  publisher: 'Council of Europe',
  date: READ,
  url: 'https://rm.coe.int/1680afae3c',
  verified: 'primary',
};

const FRIA_DRAFT: Source = {
  title: 'Draft Explanatory Notice and template for the fundamental rights impact assessment under Art. 27 of the AI Act (consultation draft)',
  gloss: 'a draft that carries the statement that it has not been adopted by the Commission; a pointer to what a template may look like, never a source of duty',
  publisher: 'European Commission, AI Office',
  date: '2026-11-16',
  url: 'https://ec.europa.eu/newsroom/dae/redirection/document/135051',
  verified: 'primary',
};

// ---------------------------------------------------------------------------
// Controls

/** Everything but what every control of this profile shares. */
type Fields = Omit<
  Control,
  'id' | 'profile' | 'version' | 'status' | 'reviewerStatus' | 'depth' | 'seeds' | 'patterns' | 'layer' | 'mappingsReviewed' | 'mappings' | 'appliesTo' | 'implementationNotes' | 'failureResponse'
> & {
  /** Provider and deployer unless the origin places the duty on one of them. */
  appliesTo?: readonly Actor[];
  mappings: { obligations?: readonly string[]; nistAiRmf?: readonly string[] };
  implementationNotes?: readonly string[];
  failureResponse?: Control['failureResponse'];
};

const RESPONSE_TO_SPECIFY = {
  effect: 'alert',
  text: 'To be specified: the source material states no failure response for this control.',
} as const;

function org(n: number, fields: Fields): Control {
  const { mappings, implementationNotes, failureResponse, appliesTo, ...rest } = fields;
  const full: ControlMappings = { obligations: mappings.obligations ?? [], iso42001: [], nistAiRmf: mappings.nistAiRmf ?? [], owasp: [] };
  return {
    id: `AIGE-CTL-ORG-${String(n).padStart(3, '0')}`,
    profile: PROFILE,
    version: governanceProgrammeProfile.version,
    status: 'draft',
    reviewerStatus: 'open',
    depth: 'derived',
    seeds: [],
    patterns: [],
    layer: rest.evidence[0].layer,
    appliesTo: appliesTo ?? ['provider', 'deployer'],
    mappingsReviewed: READ,
    implementationNotes: implementationNotes ?? [],
    failureResponse: failureResponse ?? RESPONSE_TO_SPECIFY,
    ...rest,
    mappings: full,
  };
}

const origin = (...sources: Source[]) => sources.map((s) => ({ kind: 'source' as const, ref: s.url }));
const v = (kind: ControlVerification['kind'], text: string): ControlVerification => ({ kind, text });

const ART4 = 'AIGE-OBL-EUAIA-ART4';
const ART5 = 'AIGE-OBL-EUAIA-ART5';
const ART6 = 'AIGE-OBL-EUAIA-ART6';
const ART6_3 = 'AIGE-OBL-EUAIA-ART6-3';
const ART25 = 'AIGE-OBL-EUAIA-ART25';
const ART26 = 'AIGE-OBL-EUAIA-ART26';
const ART27 = 'AIGE-OBL-EUAIA-ART27';
const ART49_71 = 'AIGE-OBL-EUAIA-ART49-71';

const BANK_TEXTS =
  'SR 26-2 and PRA SS1/23 are texts for banks about models. SR 26-2 puts generative and agentic AI models out of its scope and PRA SS1/23 does not mention AI by name, so they support this control for traditional and non-generative models only.';

export const governanceProgrammeControls: readonly Control[] = [
  // ----- Governance --------------------------------------------------------
  org(1, {
    title: 'AI policies written, approved and reviewed on a planned cycle',
    objective:
      'The organisation sets its rules for developing and using AI in written policies that follow its risk priorities and name the legal and regulatory requirements that apply to its AI activities, has them approved at a defined level, and reviews them on a planned cycle.',
    failureModes: [
      'The AI policy is a slide or a wiki page that no body approved and nobody can date.',
      'The policy was written once and still names tools and laws as they stood at the first draft, with no review date.',
      'Teams hold policies that contradict each other on the same question, for example which data may enter an external model.',
      'Nobody keeps a documented list of the legal and regulatory requirements that apply, so the team that builds a feature is never told which regime covers it and a change in the organisation\'s role goes unnoticed.',
    ],
    scope:
      'Organisations that develop or use AI, as one policy set for the programme and not one per system. The NIST text asks for transparent policies tied to risk priorities and a planned review; who approves and how often to review is left to the organisation, which fixes both in the policy itself. The provider\'s quality management documentation is AIGE-CTL-HRP-014.',
    enforcementPoints: ['periodic'],
    verification: [
      v('inspect', 'An auditor compares the approval record and version history with the review cadence the policy states.'),
      v('observe', 'An auditor asks a sampled team which clause of the policy governed a recent AI decision.'),
    ],
    evidence: [
      {
        artefact: 'The current AI policy set with its approval record (who, when), its version history, the list of legal and regulatory requirements it answers (instrument, owner, last review) and the review calendar with the last review minuted',
        layer: 1,
      },
    ],
    family: 'governance',
    secondaryFamilies: ['literacy-and-use-policy'],
    derivedFrom: origin(NIST_RMF),
    mappings: { nistAiRmf: ['GOVERN 1.1', 'GOVERN 1.4', 'GOVERN 1.5'] },
    references: [NIST_RMF, PRA],
    implementationNotes: [
      'PRA SS1/23 Principle 2 has a bank\'s board approve firm-wide model risk policies and review them regularly. It is a text for banks and does not mention AI by name, so it only corroborates the pattern of approval and review.',
    ],
    openQuestions: [
      'No source read says an AI policy is approved by top management: the NIST text asks for policies tied to risk priorities and a planned review. The ISO/IEC 42001 policy clauses were not read.',
      'How a reader judges "regular" is left to the organisation, and the NIST text on legal requirements names no owner and no review interval.',
    ],
  }),

  org(2, {
    title: 'A named senior owner for AI risk and written roles across the programme',
    objective:
      'A named senior person answers for decisions about AI risk, and the roles, responsibilities and lines of communication for mapping, measuring and managing AI risk are written down and clear to the teams they concern.',
    failureModes: [
      'After a harmful AI decision the organisation cannot say who answers for it, because responsibility sits with the team.',
      'The accountable executive exists on paper but receives no information about AI risk.',
      'Roles are written for the people who build models and nobody owns the use side, such as procurement and line managers.',
    ],
    scope:
      'Organisations that develop or use AI, at programme level. NIST places responsibility with executive leadership without naming a post, so state the owner as a named senior owner and not as a role copied from a US or UK regulatory construct. Responsibility per agent is AIGE-CTL-DEPLOY-018; the provider\'s quality management accountability is AIGE-CTL-HRP-014.',
    enforcementPoints: ['periodic'],
    verification: [
      v('inspect', 'An auditor compares the named roles with the organisation chart and with the record of a recent AI decision.'),
      v('observe', 'An auditor asks the accountable executive what information on AI risk they received in the last quarter.'),
    ],
    evidence: [
      {
        artefact: 'A role and responsibility document naming the accountable executive and one owner for each programme duty (policy, register, risk acceptance, third parties, training), with the escalation path',
        layer: 1,
      },
    ],
    family: 'governance',
    secondaryFamilies: ['risk-and-impact'],
    derivedFrom: origin(NIST_RMF),
    mappings: { nistAiRmf: ['GOVERN 2.1', 'GOVERN 2.3'] },
    references: [NIST_RMF, PRA, OMB],
    implementationNotes: [
      'PRA SS1/23 names a senior management function, which is a UK regulatory construct, and OMB M-25-21 requires a Chief AI Officer in US agencies. Both only show the named-role pattern in their own sectors.',
    ],
    openQuestions: [
      'What seniority is enough for a given harm is not defined in any source read.',
      'The ISO/IEC 42001 clauses on roles were not read.',
    ],
  }),

  org(3, {
    title: 'A standing AI governance body with a senior chair and members from the functions',
    objective:
      'A standing body, which may be one that already exists, coordinates and governs the organisation\'s use of AI, with a senior chair and members from the functions that carry AI risk.',
    failureModes: [
      'A committee exists but decides nothing, because nobody wrote down which decisions need its approval.',
      'Membership is IT and legal only, so privacy, HR or the business owner meet a system for the first time at launch.',
      'The body meets once a year and misses requests that arrive weekly.',
    ],
    scope:
      'Organisations that develop or use AI, at programme level. NIST asks for clear roles and for decisions informed by a diverse team; that a standing body with a senior chair does this is this control\'s design choice, and the body may be an existing one. OMB M-25-21 has US agencies set up a governance board and is an example. Resourcing oversight at a general-purpose model provider is AIGE-CTL-GPAI-019.',
    enforcementPoints: ['periodic'],
    verification: [
      v('inspect', 'An auditor compares the charter with the minutes: did the body take the decisions the charter gives it.'),
      v('inspect', 'Take three AI go-live or risk acceptance decisions and find the body\'s record or the delegation that replaced it.'),
    ],
    evidence: [
      {
        artefact: 'A charter (purpose, members and their functions, quorum, decision rights, meeting frequency), the agenda and minutes of the last three meetings and a decision log',
        layer: 1,
      },
    ],
    family: 'governance',
    secondaryFamilies: ['risk-and-impact'],
    derivedFrom: origin(NIST_RMF),
    mappings: { nistAiRmf: ['GOVERN 2.1', 'GOVERN 3.1', 'GOVERN 2.3'] },
    references: [NIST_RMF, OMB, PRA],
    implementationNotes: ['NIST GOVERN 3.1 asks that decisions on AI risk be informed by a diverse team, which is the basis of the cross-functional membership.'],
    openQuestions: [
      'NIST names no body and no decisions it must hold, so the body, its chair and the decision rights in the charter are a design choice of this control; the memorandum gives its board a coordinating role and no list of decisions.',
      'The memorandum\'s list of member offices is a US federal list and its duty applies to a defined set of agencies; an organisation outside that sector needs its own members.',
    ],
  }),

  org(4, {
    title: 'A route to raise AI concerns and incidents, with feedback reaching the team',
    objective:
      'People inside and outside the team that builds or runs an AI system have a defined way to raise concerns, incidents and feedback on impact, and a named owner triages what arrives and passes adjudicated items back to the team.',
    failureModes: [
      'A staff member sees a model behave wrongly and has no place to say so except their own manager.',
      'Reports arrive but nobody triages them, so the oldest open one is months old.',
      'Feedback is logged but never changes a system or a policy.',
    ],
    scope:
      'Organisations that develop or use AI, for all systems. The NIST text covers intake, incident identification and feedback from outside the team; it says nothing on protecting the person who raises a concern, so this control does not either. Findings from monitoring agents are AIGE-CTL-DEPLOY-017 and incident reporting clocks are AIGE-CTL-DEPLOY-011.',
    enforcementPoints: ['periodic'],
    verification: [
      v('test', 'Submit a dummy concern and follow it through to a triage record.'),
      v('inspect', 'An auditor reads the case log for the age of open items and for entries that led to a change.'),
    ],
    evidence: [
      {
        artefact: 'The published intake route (form, mailbox or tool), the case log with date, triage outcome and owner, and a periodic summary of the items that changed a system, a policy or the register',
        layer: 5,
      },
    ],
    family: 'governance',
    secondaryFamilies: ['incidents-and-shutdown'],
    derivedFrom: origin(NIST_RMF),
    mappings: { nistAiRmf: ['GOVERN 4.3', 'GOVERN 5.1', 'GOVERN 5.2'] },
    references: [NIST_RMF],
    openQuestions: [
      'Anonymity and protection against retaliation for the person who raises a concern are not sourced: no text on them was read, so they are not part of the control.',
      'How fast triage must happen is not stated by the NIST text.',
    ],
  }),

  org(5, {
    title: 'Periodic management review of the AI programme against the stated risk appetite',
    objective:
      'At a planned interval the accountable body or executive receives a report on the risk profile of the organisation\'s AI against its stated appetite, reviews how well the programme works, and records the decisions taken.',
    failureModes: [
      'The executive sees a count of AI systems but nothing on risk against appetite, so the review cannot trigger a decision.',
      'The review happens but no decision or action is recorded.',
      'Findings from internal audit or incidents never reach the review.',
    ],
    scope:
      'Organisations that develop or use AI, at programme level. NIST GOVERN 1.5 asks for periodic review of the risk management process and its outcomes, frequency set by the organisation. That the review is a report against the stated risk appetite with recorded decisions is this control\'s design; PRA SS1/23 is a text for banks that does not mention AI by name. Internal audit is AIGE-CTL-ASSURE-009, which does not derive a management review.',
    enforcementPoints: ['periodic'],
    verification: [
      v('inspect', 'An auditor reads the last two reports and minutes: do actions from the first appear closed or carried in the second.'),
      v('observe', 'An auditor asks an executive to explain one appetite measure and its latest value.'),
    ],
    evidence: [
      {
        artefact: 'The periodic AI programme report (portfolio by tier, exceptions, incidents, overdue assessments, appetite measures), the minutes recording decisions and actions, and the action tracker with closure dates',
        layer: 1,
      },
    ],
    family: 'governance',
    secondaryFamilies: ['risk-and-impact'],
    derivedFrom: origin(NIST_RMF),
    mappings: { nistAiRmf: ['GOVERN 1.5'] },
    references: [NIST_RMF, PRA],
    implementationNotes: [
      'PRA SS1/23 Principle 2 has the board lead a bank\'s model risk framework and set its risk appetite. It does not mention AI by name, so it only corroborates the pattern of board-level review.',
    ],
    openQuestions: [
      'The ISO/IEC 42001 management review clause was not read, and the NIST text does not say which appetite measures an AI programme reports.',
      'How often a review is "periodic" is left to the organisation.',
    ],
  }),

  // ----- Inventory and classification --------------------------------------
  org(6, {
    title: 'A register of every AI system and use case, complete, current and owned',
    objective:
      'The organisation keeps one register of every AI system and use case that is planned, in use or retired, with purpose, owner, limits and review date for each entry, resourced in line with its risk priorities.',
    failureModes: [
      'The register lists the systems the data science team built and omits bought software features and embedded AI.',
      'Entries have no owner or no purpose, so nobody can say what a system is for or who may retire it.',
      'The register is rebuilt once a year for an audit and is wrong the rest of the year.',
    ],
    scope:
      'Organisations that develop or use AI, as the programme-wide register in which per-system records live. NIST GOVERN 1.6 asks for an inventory resourced to risk priorities and sets no fields: the entry fields are this control\'s design. The register for agents is AIGE-CTL-AGENT-001 and discovery of unsanctioned tools is AIGE-CTL-DEPLOY-013; neither is restated.',
    enforcementPoints: ['periodic'],
    verification: [
      v('test', 'Take five systems found outside the register, from procurement records or an access list, and check that each has an entry.'),
      v('inspect', 'An auditor samples entries for owner, purpose and review date.'),
    ],
    evidence: [
      {
        artefact: 'The register with, per entry, identifier, purpose and intended use, owner, status (planned, in use, retired), supplier, risk tier, AI Act class and date of last review',
        layer: 5,
      },
    ],
    family: 'inventory',
    secondaryFamilies: ['governance'],
    derivedFrom: origin(NIST_RMF),
    mappings: { nistAiRmf: ['GOVERN 1.6'] },
    references: [NIST_RMF, PRA, SR, OMB],
    implementationNotes: [BANK_TEXTS, 'The OMB memorandum has US agencies inventory their AI use cases at least yearly; it binds agencies only and is an example of a cadence.'],
    openQuestions: [
      'How a use case differs from a system when one system has several uses is left to the organisation; the Act\'s duties attach to the intended purpose.',
      'Neither NIST nor the bank texts say what an entry must hold beyond enough to understand the risk.',
    ],
  }),

  org(7, {
    title: 'Each system classified under the AI Act and its role recorded before use',
    objective:
      'Before an AI system is developed or put to use, the organisation records which role it holds for that system (provider, deployer or both), whether the system is high-risk under Art. 6(1) of the AI Act, read with 6(1a) to 6(1c), or under Art. 6(2) and Annex III, subject to Art. 6(3), and who confirmed the classification.',
    failureModes: [
      'A deployer fine-tunes or rebrands a system into a new purpose and nobody asks whether it has become the provider.',
      'Classification happens once at procurement and the use case later moves into an Annex III area.',
      'The classification sits in a lawyer\'s mailbox and not in the register, so go-live reviews never see it.',
    ],
    scope:
      'Organisations that develop or use AI, for every register entry. No AI Act article requires a classification record for every system; the record is this profile\'s practice (Art. 6(4) binds only a provider that finds an Annex III system not high-risk, AIGE-CTL-ORG-009). The class is separate from the organisation\'s risk tier (AIGE-CTL-ORG-012). Agents carry the same field in AIGE-CTL-AGENT-001; a role change on a deployment change is AIGE-CTL-DEPLOY-007.',
    enforcementPoints: ['deploy'],
    verification: [
      v('inspect', 'An auditor compares five records with the intended purpose in the supplier\'s instructions and with the Annex III areas.'),
      v('observe', 'An auditor asks how a change of purpose reaches the owner of the classification.'),
    ],
    evidence: [
      {
        artefact: 'A classification record per register entry: role under the Art. 3 definitions, Annex III area or none with reasoning, outcome of the Art. 5 screen and of the Art. 6(3) assessment, the person who confirmed it and the date',
        layer: 5,
      },
    ],
    family: 'inventory',
    secondaryFamilies: ['risk-and-impact'],
    derivedFrom: origin(NIST_RMF),
    mappings: { obligations: [ART6, ART25], nistAiRmf: ['GOVERN 1.1', 'MAP 3.3'] },
    references: [NIST_RMF, ART_6, ANNEX_III, ART_25, OMB],
    implementationNotes: [
      'NIST GOVERN 1.1 asks that legal and regulatory requirements be understood and documented and MAP 3.3 that the application scope follow the system\'s categorisation; a record of role and AI Act class is how this control does both. Arts. 6 and 25 define the class and the role and stay as references. OMB M-25-21 has agencies document which uses are high-impact, a US construct and not the Act\'s high-risk class.',
    ],
    openQuestions: [
      'The Act has the Commission give guidelines with practical examples of high-risk and not-high-risk uses; they were not read for this control, so its wording does not rely on them.',
      'Whether a system with several uses is classified once or per use is open.',
    ],
  }),

  org(8, {
    title: 'Prohibited-practice screen before a system is built, bought or used',
    objective:
      'Before an AI system is developed, procured or put to use, a competent reviewer checks it against each practice that Art. 5 of the AI Act prohibits, records the result, and stops the work if the system falls within one.',
    failureModes: [
      'An HR tool bought as sentiment analytics infers the emotions of staff and nobody checked it against Art. 5.',
      'The screen covers systems built in-house and skips supplier features switched on later.',
      'The screen asks only whether the system is high-risk and never asks the Art. 5 question.',
    ],
    scope:
      'Organisations that develop or use AI. The Act states the prohibitions and no duty to screen; the screen is this site\'s way of not breaching them and says nothing on penalties or on what a prohibition covers beyond the article. Art. 5 does not affect prohibitions that apply under other Union law.',
    enforcementPoints: ['deploy'],
    verification: [
      v('inspect', 'An auditor reads the screens of systems that infer emotion, categorise people by biometrics or score people: do they show a reasoned answer.'),
      v('test', 'Add a prohibited-use scenario to a dummy intake and see whether the process stops it.'),
    ],
    evidence: [
      {
        artefact: 'A completed screen per register entry that lists each prohibition of Art. 5(1) as not applicable or applies and stopped, signed by a named reviewer, dated and kept with the classification record',
        layer: 5,
      },
    ],
    family: 'inventory',
    secondaryFamilies: ['risk-and-impact'],
    derivedFrom: origin(ART_5),
    mappings: { obligations: [ART5] },
    references: [ART_5],
    openQuestions: [
      'How much of the exceptions in Art. 5, notably for law enforcement, a given organisation needs to screen is a choice for the writer of the screen.',
      'The list of prohibited practices was amended by Regulation (EU) 2026/1744, so a screen pins its list to the consolidated text it was read from.',
    ],
  }),

  org(9, {
    title: 'The not-high-risk conclusion for an Annex III system documented before market placement',
    objective:
      'When a provider concludes that an Annex III system is not high-risk under Art. 6(3), it writes up the assessment before the system is placed on the market or put into service, names the Art. 6(3) condition it relies on, and confirms that the system does not profile natural persons.',
    failureModes: [
      'A team calls a system preparatory and ships it with no record, so a regulator\'s request cannot be answered.',
      'The record states the conclusion but not which of the conditions applies.',
      'The system profiles natural persons and is still treated as not high-risk.',
    ],
    scope:
      'Providers of Annex III systems that conclude they are not high-risk. Registration is AIGE-CTL-HRP-022 and is not restated; the Art. 49 mapping is kept because Art. 6(4) subjects such a provider to the registration obligation of Art. 49(2). The provider gives the assessment to national competent authorities on request. The Commission can change the conditions, so the record pins them to the text it was read from.',
    enforcementPoints: ['deploy'],
    verification: [
      v('inspect', 'An auditor compares each assessment with the system\'s description and its Annex III point.'),
      v('observe', 'An auditor asks the author how the profiling question was tested.'),
    ],
    evidence: [
      {
        artefact: 'The written Art. 6(4) assessment per system: Annex III point, the Art. 6(3) condition relied on, reasoning on significant risk of harm, profiling check, approver and date',
        layer: 5,
      },
    ],
    family: 'inventory',
    secondaryFamilies: ['documentation-and-evidence'],
    appliesTo: ['provider'],
    derivedFrom: origin(ART_6),
    mappings: { obligations: [ART6_3, ART49_71] },
    references: [ART_6, ART_49],
    openQuestions: [
      'What counts as a significant risk of harm is for the provider to reason and record: the paragraph gives no threshold.',
      'The Commission examples of high-risk and not-high-risk uses were not read, so none is relied on.',
    ],
  }),

  org(10, {
    title: 'Public-sector deployers register themselves and each use before using an Annex III system',
    objective:
      'A deployer that is a public authority or a Union institution, body, office or agency, or acts on its behalf, registers itself, selects the system and registers its use in the EU database before using an Annex III system, and does not use a system its provider has not registered, informing the provider or distributor.',
    failureModes: [
      'A municipality starts using a screening tool and nobody checks whether the provider\'s entry exists in the EU database.',
      'The deployer registers itself but not each use of a system, or registers once and never updates the entry.',
      'In the public section the entry lacks the fundamental rights assessment summary (Annex VIII Section C, point 4) because the assessment was done after registration.',
    ],
    scope:
      'Deployers that are public authorities or Union bodies, or act for them, of Annex III systems other than point 2, which is registered nationally. For systems of points 1, 6 and 7 in law enforcement, migration, asylum and border control, registration is in a non-public section (Art. 49(4)) and the deployer submits only Annex VIII Section C points 1 to 3. The provider\'s registration is AIGE-CTL-HRP-022.',
    enforcementPoints: ['deploy'],
    verification: [
      v('inspect', 'An auditor compares the EU database entry with the organisation\'s register: same system, same deployer, current.'),
      v('test', 'Pick one Annex III system in use and trace its provider entry and its deployer entry.'),
    ],
    evidence: [
      {
        artefact: 'The deployer\'s registration record (identifier, date, Annex VIII Section C items), the check of the provider\'s database entry before first use, and the register row linking both',
        layer: 5,
      },
    ],
    family: 'inventory',
    secondaryFamilies: ['documentation-and-evidence'],
    appliesTo: ['deployer'],
    derivedFrom: origin(ART_49, ART_26),
    mappings: { obligations: [ART49_71, ART26] },
    references: [ART_49, ART_26, ANNEX_VIII],
    openQuestions: [
      'Whether the EU database is open and which fields can be filled was not checked.',
      'A summary of the fundamental rights assessment is an item of the entry (Section C, point 4), except in the non-public section, so outside it the assessment of AIGE-CTL-ORG-014 comes before registration.',
    ],
  }),

  // ----- Risk and impact ---------------------------------------------------
  org(11, {
    title: 'AI risk tolerance decided, documented and approved at the level that carries the risk',
    objective:
      'The organisation states in a document how much AI risk it will accept and by which measures it watches that level, approved at the level that carries the risk, so that risk acceptance, tiering and escalation have a reference.',
    failureModes: [
      'A low appetite for AI risk is stated on a slide and no measure or limit follows, so no decision can be tested against it.',
      'The tolerance is set by the team that wants the system.',
      'The statement is never revised after an incident or a change in law.',
    ],
    scope:
      'Organisations that develop or use AI, as one statement for the programme. NIST says the tolerance is determined and documented and names no approver; the approving level follows PRA SS1/23, a text for banks that does not mention AI, whose bank-specific measures are not carried over. A provider\'s residual risk judgement is AIGE-CTL-HRP-003 and the go-live approver AIGE-CTL-DEPLOY-004.',
    enforcementPoints: ['periodic'],
    verification: [
      v('inspect', 'An auditor reads the statement, its approval and one decision that cites a limit from it.'),
      v('observe', 'An auditor asks an approver what they would refuse under the statement.'),
    ],
    evidence: [
      {
        artefact: 'The AI risk tolerance or appetite statement with its measures and thresholds, the approval record, and the register of exceptions granted against it',
        layer: 1,
      },
    ],
    family: 'risk-and-impact',
    secondaryFamilies: ['governance'],
    derivedFrom: origin(NIST_RMF),
    mappings: { nistAiRmf: ['MAP 1.5', 'GOVERN 1.3'] },
    references: [NIST_RMF, PRA],
    openQuestions: ['NIST does not say which measures and thresholds make a tolerance testable, so the organisation chooses them.'],
  }),

  org(12, {
    title: 'One risk-tiering method that sets how much scrutiny each system gets',
    objective:
      'The organisation applies one documented method that gives every system in the register a risk tier from factors such as materiality and complexity, ties each tier to the depth of review and the level of approval, has tiers reassessed independently, and reviews the method on a schedule.',
    failureModes: [
      'Every system is treated as high and review capacity collapses, or every system is low because nobody scores it.',
      'The owner picks the tier with no independent challenge.',
      'The tier is set at intake and never moves when the use or exposure of the system grows.',
    ],
    scope:
      'Organisations that develop or use AI. NIST GOVERN 1.3 asks for processes that set the level of risk management activity from the risk tolerance. One method with materiality and complexity factors, independent reassessment and a review of the method is this control\'s design; PRA SS1/23 and SR 26-2 are bank texts about models. The tier does not replace the AI Act class (AIGE-CTL-ORG-007). The tier per use is part of AIGE-CTL-DEPLOY-001.',
    enforcementPoints: ['periodic'],
    verification: [
      v('test', 'Re-score five systems blind with the method and compare with the recorded tiers.'),
      v('inspect', 'An auditor reads the record of independent reassessment for the top tier.'),
    ],
    evidence: [
      {
        artefact: 'The tiering method (factors, scale, the rule that links tier to review depth and approver), the tier on each register entry with the scorer and an independent reviewer, and the periodic review of the method',
        layer: 1,
      },
    ],
    family: 'risk-and-impact',
    secondaryFamilies: ['inventory'],
    derivedFrom: origin(NIST_RMF),
    mappings: { nistAiRmf: ['GOVERN 1.3'] },
    references: [NIST_RMF, PRA, SR, OMB],
    implementationNotes: [
      BANK_TEXTS,
      'OMB M-25-21 defines high-impact AI by the effect of its output on people. That is a determination for US agencies and only an example of an outcome-based tier.',
    ],
    openQuestions: ['No source read says how many tiers or which factors an AI programme needs.'],
  }),

  org(13, {
    title: 'Impact assessment before a higher-impact system is used, reviewed independently',
    objective:
      'Before a system the organisation rates as higher-impact goes into use, a written assessment covers its purpose and expected benefit, the data, the likelihood and magnitude of its impacts on people, and when it is assessed again, on a schedule and after a significant change. Someone who did not build the system reviews it, and the result feeds the risk acceptance decision.',
    failureModes: [
      'The assessment is written after the decision to buy and only records what was decided.',
      'It covers cost and benefit but not the impacts on the people the system affects.',
      'The reviewer reports to the project sponsor, so the independent comments never reach whoever accepts the risk.',
      'Reassessment follows the calendar only, so a mid-year change of purpose goes unassessed.',
    ],
    scope:
      'Organisations that develop or use AI, for systems they rate higher-impact. No AI Act article requires an impact assessment for every system; Art. 27, in AIGE-CTL-ORG-014, is the binding case for the deployers it names. The before-use and independent-review steps follow MEASURE 1.3 and MANAGE 1.1; OMB M-25-21 is an example of the practice. Related: AIGE-CTL-HRP-002. A per-deployment change trigger is AIGE-CTL-DEPLOY-007.',
    enforcementPoints: ['deploy'],
    verification: [
      v('inspect', 'An auditor compares each assessment with its content list and with the date of go-live: was it completed before use.'),
      v('observe', 'An auditor asks the reviewer what they flagged and where the record shows it was handled.'),
    ],
    evidence: [
      {
        artefact: 'The impact assessment per system (purpose and metrics, data fitness, impacts and mitigations, reassessment schedule and triggers, the independent reviewer\'s comments), linked from the register entry',
        layer: 1,
      },
    ],
    family: 'risk-and-impact',
    secondaryFamilies: ['governance'],
    derivedFrom: origin(NIST_RMF),
    mappings: { nistAiRmf: ['MAP 5.1', 'MEASURE 1.3', 'MANAGE 1.1'] },
    references: [NIST_RMF, OMB, COE],
    implementationNotes: [
      'NIST MAP 5.1 asks for the likelihood and magnitude of each identified impact, beneficial and harmful, based on expected use. MEASURE 1.3 has internal experts who did not build the system, or independent assessors, in regular assessments and updates, and MANAGE 1.1 has a determination whether deployment should proceed. OMB M-25-21 binds US federal agencies only and is an example of before-use completion, independent review and reassessment. The Council of Europe convention asks its Parties for risk and impact measures and binds states, not organisations.',
    ],
    openQuestions: [
      'The data protection impact assessment of the GDPR was not read for this control, so how the two fit together is open.',
      'What makes a system higher-impact for an organisation outside US agencies is its own decision; the tier of AIGE-CTL-ORG-012 can supply it.',
    ],
  }),

  org(14, {
    title: 'Fundamental rights impact assessment before first use, then notified and kept current',
    objective:
      'A deployer that Art. 27(1) names assesses the impact on fundamental rights before it first uses the Annex III high-risk system (Art. 6(2)), covers the six elements of Art. 27(1)(a) to (f), notifies the market surveillance authority of the result (a deployer may be exempt in the Art. 46(1) case, Art. 27(3)), and updates the assessment when an element changes or is no longer up to date.',
    failureModes: [
      'A public hospital or a bank deploys an Annex III system for creditworthiness and nobody asks whether Art. 27 applies.',
      'The assessment describes the system and omits the categories of people affected and the specific harms to them.',
      'The system is retrained or the process changes and the assessment is neither updated nor notified again.',
    ],
    scope:
      'Deployers of Annex III high-risk systems (Art. 6(2)), except systems for the area of Annex III point 2, that are bodies governed by public law or private entities providing public services, and deployers of Annex III points 5(b) and 5(c). Annex I systems are outside Art. 27(1). The article does not define private entities providing public services. A Commission draft template is a consultation draft and not adopted; nothing here relies on it.',
    enforcementPoints: ['deploy'],
    verification: [
      v('inspect', 'An auditor compares the elements of the assessment with Art. 27(1)(a) to (f) and checks the notification record.'),
      v('test', 'Take one change to the system or process and check that an update was made or a reasoned no-change recorded.'),
    ],
    evidence: [
      {
        artefact: 'The completed assessment with its six elements, the scope test (why Art. 27(1) applies or does not), the notification to the authority with its date, and the update log',
        layer: 1,
      },
    ],
    family: 'risk-and-impact',
    secondaryFamilies: ['inventory'],
    appliesTo: ['deployer'],
    derivedFrom: origin(ART_27),
    mappings: { obligations: [ART27] },
    references: [ART_27, FRIA_DRAFT],
    openQuestions: [
      'Where an obligation of Art. 27 is already met through a data protection impact assessment, Art. 27(4) allows cross-references to its relevant sections, or its relevant parts, in the fundamental rights assessment; which obligations that covers in practice is for the deployer to judge.',
      'Art. 27(5) has the AI Office develop a template, and once it exists Art. 27(3) has the notification include it filled out. Only a consultation draft that states it has not been adopted by the Commission was found, so the final form is unknown.',
    ],
  }),

  org(15, {
    title: 'A named official accepts residual risk of each higher-impact use after review',
    objective:
      'Each higher-impact AI use has a recorded risk acceptance, signed by a named accountable official who holds the comments of an independent review made before the acceptance.',
    failureModes: [
      'Risk is accepted by a project manager who has no authority over the harm that may land on others.',
      'The acceptance has no signature or date, so after an incident nobody can show who decided.',
      'Accepted risks are never revisited and the register shows green for systems that changed.',
    ],
    scope:
      'Organisations that develop or use AI, for each use rated higher-impact. NIST puts decisions on AI risk with executive leadership, has responses to high-priority risks documented and negative residual risk documented; the signature of a named official after independent review is this control\'s design choice. Seniority is not defined in any source read. A provider\'s residual risk judgement is AIGE-CTL-HRP-003 and the go-live record AIGE-CTL-DEPLOY-004.',
    enforcementPoints: ['deploy'],
    verification: [
      v('inspect', 'An auditor compares the acceptance records with the authority table of the governance charter: is each accepted at the right level.'),
      v('test', 'Take an incident and trace it to the acceptance that covered it.'),
    ],
    evidence: [
      {
        artefact: 'The register entries per higher-tier system (risk, tier, mitigation, residual level, accepting official and date, conditions, review date) and the independent reviewer\'s comments attached to the acceptance',
        layer: 5,
      },
    ],
    family: 'risk-and-impact',
    secondaryFamilies: ['governance'],
    derivedFrom: origin(NIST_RMF),
    mappings: { nistAiRmf: ['GOVERN 2.3', 'MANAGE 1.3', 'MANAGE 1.4'] },
    references: [NIST_RMF, OMB, PRA],
    implementationNotes: [
      'OMB M-25-21 has US agencies document determinations and signatures for high-impact AI; it binds them only and is an example of the practice, not an origin.',
    ],
    openQuestions: [
      'NIST speaks of documented responses and residual risk, not of a risk register; the register, the conditions and the review date are how this control holds them.',
      'Whether an acceptance should expire is not stated by any source read.',
    ],
  }),

  // ----- Third parties -----------------------------------------------------
  org(16, {
    title: 'Third-party AI due diligence before procurement or integration',
    objective:
      'Before the organisation buys, licenses or integrates a third-party AI system, model, data set or component, it assesses the supplier\'s product against its own risk expectations, covering how it was designed, developed and validated and what data it was built on.',
    failureModes: [
      'A business unit buys an AI feature on a company card and it never meets the review.',
      'The review collects the supplier\'s marketing summary and no evidence of testing, training data or limits.',
      'The supplier says proprietary and the buyer accepts that with no alternative testing.',
    ],
    scope:
      'Organisations that develop or use AI, for every third-party AI resource. NIST asks for third-party AI risk policies, mapping of component risks and internal controls; the content of the review (design, validation, data) is this control\'s design. The two bank texts support it for non-generative models only. Tool admission for agents is AIGE-CTL-AGENT-018, the AI bill of materials AIGE-CTL-ASSURE-012 and the staff tool catalogue AIGE-CTL-DEPLOY-014.',
    enforcementPoints: ['deploy'],
    verification: [
      v('inspect', 'An auditor reads three files for the evidence behind each answer and for a dated approval before the contract date.'),
      v('test', 'Re-run one of the buyer\'s own tests and compare the result with the file.'),
    ],
    evidence: [
      {
        artefact: 'The due diligence file per supplier or system (questions put, answers, evidence supplied, own test results, residual gaps and who accepted them), referenced from the register entry',
        layer: 5,
      },
    ],
    family: 'third-party',
    secondaryFamilies: ['risk-and-impact'],
    derivedFrom: origin(NIST_RMF),
    mappings: { nistAiRmf: ['GOVERN 6.1', 'MAP 4.1', 'MAP 4.2'] },
    references: [NIST_RMF, SR, PRA, OMB],
    implementationNotes: [
      BANK_TEXTS,
      'OMB M-25-21 names testing by querying the service and observing its outputs where a supplier gives no access. It is a US federal requirement for high-impact uses and an example of a route here.',
    ],
    openQuestions: ['The ISO/IEC 42001 clauses on suppliers were not read.'],
  }),

  org(17, {
    title: 'Supply agreements that pass on the information, access and help a high-risk provider needs',
    objective:
      'The provider of a high-risk AI system and each third party that supplies an AI system, model, tool, service, component or process used in it set out in a written agreement the information, capabilities, technical access and other help the provider needs to meet its obligations, based on the generally acknowledged state of the art.',
    failureModes: [
      'The provider integrates a hosted model whose supplier gives no test access or technical documentation, so documentation and testing duties cannot be met.',
      'The contract is signed on the supplier\'s standard terms and nobody maps the clauses to the provider\'s duties.',
      'A free open-source component is treated as exempt although it is a general-purpose AI model, which the exemption leaves out.',
    ],
    scope:
      'Providers of high-risk AI systems and their suppliers, under Art. 25(4). It does not apply to third parties that make tools, services, processes or components other than general-purpose AI models publicly available under a free and open-source licence. A deployer is not named in Art. 25(4); deployer contract terms are AIGE-CTL-DEPLOY-018 and AIGE-CTL-DEPLOY-002.',
    enforcementPoints: ['deploy'],
    verification: [
      v('inspect', 'An auditor compares the supplier agreements with the clause schedule.'),
      v('observe', 'An auditor asks an engineer when a clause was last invoked and what the supplier provided.'),
    ],
    evidence: [
      {
        artefact: 'A clause schedule per supplier that maps each clause to the provider duty it supports (documentation, test access, incident information, change notice), and the register of supplier contracts for high-risk systems with review dates',
        layer: 5,
      },
    ],
    family: 'third-party',
    secondaryFamilies: ['documentation-and-evidence'],
    appliesTo: ['provider'],
    derivedFrom: origin(ART_25),
    mappings: { obligations: [ART25] },
    references: [ART_25],
    openQuestions: [
      'The article does not define the generally acknowledged state of the art.',
      'The AI Office may recommend voluntary model terms. Whether it has was not checked, so none is relied on.',
      'Art. 25(5) deals with intellectual property rights and trade secrets; how it limits what a supplier hands over was not worked through here.',
    ],
  }),

  org(18, {
    title: 'Documentation and cooperation handed over when another party becomes the provider',
    objective:
      'When a distributor, importer, deployer or other third party becomes the provider of a high-risk system by naming, substantially modifying or repurposing it, the initial provider cooperates closely: it makes the necessary information available (technical documentation, known limits and failure modes) and gives the reasonably expected technical access, including targeted access for testing and validation, unless it clearly specified that its system is not to be changed into a high-risk system.',
    failureModes: [
      'A customer repurposes the system into an Annex III use and the provider has no process for the request, so it answers late or not at all.',
      'Documentation is released but known failure modes are left out and the new provider gets no access to test the system.',
      'The provider relies on the exclusion but never wrote down a statement that the system is not to be changed into a high-risk one.',
    ],
    scope:
      'Providers of AI systems that others may turn into a high-risk system, under Art. 25(2). The text does not say what makes an exclusion clear. The new provider\'s own duties are in the high-risk provider profile; requests from authorities are AIGE-CTL-HRP-016. Art. 25(5) protects intellectual property and trade secrets, which bears on what is released.',
    enforcementPoints: ['periodic'],
    verification: [
      v('inspect', 'An auditor reads the procedure and the exclusion statement in the product terms.'),
      v('test', 'File a dummy hand-over request and time the response against the procedure.'),
    ],
    evidence: [
      {
        artefact: 'The written hand-over procedure (request intake, who decides, what is released), the record of requests, of what was released and of the technical access given, and where relied on the statement excluding high-risk use with where it was communicated',
        layer: 1,
      },
    ],
    family: 'third-party',
    secondaryFamilies: ['documentation-and-evidence'],
    appliesTo: ['provider'],
    derivedFrom: origin(ART_25),
    mappings: { obligations: [ART25] },
    references: [ART_25],
    openQuestions: [
      'How Art. 25(5) limits the release of documentation was not worked through here.',
      'Regulation (EU) 2026/1744 added to the original cooperation duty the list of technical documentation, known limitations and failure modes, and targeted technical access; what "reasonably expected" access covers in a given case is not defined.',
    ],
  }),

  org(19, {
    title: 'Supplier and pre-trained model changes monitored, with risk controls recorded',
    objective:
      'For the suppliers of its higher-tier systems, the organisation keeps watch over the risks and benefits that their AI resources bring, pre-trained models it builds on included, as part of routine operation and upkeep, puts controls in place for those risks and writes them down, and records a decision on each supplier change notice.',
    failureModes: [
      'The supplier ships a new model version and the buyer learns of it when users complain.',
      'Monitoring watches availability only and not outputs against the buyer\'s own acceptance floors.',
      'Supplier risk reviews happen at renewal and are never reopened after an incident at the supplier.',
    ],
    scope:
      'Organisations that develop or use AI, for suppliers of higher-tier systems. The bank texts that corroborate cover vendor models only and exclude or omit generative AI. Pinned versions are AIGE-CTL-DEPLOY-006, the monitoring plan AIGE-CTL-DEPLOY-008 and tool definition change alerts AIGE-CTL-AGENT-018; this control adds supplier-level risk review and incident feeds.',
    enforcementPoints: ['periodic'],
    verification: [
      v('inspect', 'An auditor reads the last three supplier change notices and the decision recorded for each.'),
      v('test', 'Compare a sample of vendor model outputs with the acceptance floor in the register entry.'),
    ],
    evidence: [
      {
        artefact: 'The supplier watch list (change feeds, incident feeds, version records) per supplier of a higher-tier system, the monitoring results against the buyer\'s own thresholds, and the decisions taken after a change notice',
        layer: 5,
      },
    ],
    family: 'third-party',
    secondaryFamilies: ['monitoring-and-logging'],
    derivedFrom: origin(NIST_RMF),
    mappings: { nistAiRmf: ['MANAGE 3.1', 'MANAGE 3.2'] },
    references: [NIST_RMF, SR, PRA],
    implementationNotes: [BANK_TEXTS],
    openQuestions: ['NIST says regularly without an interval, and no source read says how supplier incident feeds reach the buyer.'],
  }),

  org(20, {
    title: 'Contingency for a failing high-risk third-party AI system and a safe phase-out',
    objective:
      'For third-party data or AI systems it has rated high-risk, the organisation prepares a contingency process for a supplier failure or incident, with a fallback, and a way to wind down or retire an AI system that adds nothing to its risk, so that reliance on one supplier does not leave it without options.',
    failureModes: [
      'The supplier changes its terms or stops service and no fallback exists, so a critical process stops.',
      'The contingency plan was written at launch and never exercised.',
      'The system is switched off with its data and access left in place at the supplier.',
    ],
    scope:
      'Organisations that develop or use AI, for third-party systems they rate high-risk by their own measure. NIST speaks of contingency and decommissioning only; contract exit terms (data return, portability, notice, transition help) are not sourced here and are not part of the control. Deactivation triggers are AIGE-CTL-DEPLOY-012 and the retirement runbook AIGE-CTL-DEPLOY-015.',
    enforcementPoints: ['periodic'],
    verification: [
      v('inspect', 'An auditor reads the plans for the top-tier suppliers and the date of their last exercise.'),
      v('test', 'Run a tabletop exercise of supplier loss and time the fallback against the plan.'),
    ],
    evidence: [
      {
        artefact: 'The contingency and phase-out plan per high-risk third-party system (triggers, fallback, who decides, test date) and the record of the last exercise',
        layer: 1,
      },
    ],
    family: 'third-party',
    secondaryFamilies: ['incidents-and-shutdown'],
    derivedFrom: origin(NIST_RMF),
    mappings: { nistAiRmf: ['GOVERN 6.2', 'GOVERN 1.7'] },
    references: [NIST_RMF, PRA],
    implementationNotes: [
      'PRA SS1/23 Principle 2 keeps the board and senior management responsible for model risk even when a model is outsourced. It is a text for banks and corroborates only the accountability.',
    ],
    openQuestions: ['The EU financial services rules on exit and the ISO/IEC 42001 clauses on suppliers were not read.'],
  }),

  // ----- Literacy and use policy -------------------------------------------
  org(21, {
    title: 'AI literacy measures for staff and others who work with AI, fitted to role and context',
    objective:
      'The organisation takes measures to support the AI literacy of its staff and of other persons who operate or use AI systems on its behalf, taking account of their knowledge, experience, education and training, the context of use and the people the systems are used on, without promising any individual a fixed level.',
    failureModes: [
      'One generic course serves everyone, so the people who approve a high-risk system and the people who use a chat tool get the same content.',
      'Contractors and partners who operate AI systems for the organisation are outside the programme.',
      'The course describes opportunities and not the harm the systems can cause to the people the organisation serves.',
    ],
    scope:
      'Providers and deployers of AI systems, for the programme as a whole. Art. 4 asks for measures that support literacy, not training records or a guaranteed level; records are this control\'s evidence. Art. 4(2) and (3) give duties to the Commission, the Member States and the Board, not to providers or deployers. Oversight by trained people is AIGE-CTL-DEPLOY-003 and training for people who work with agents AIGE-CTL-DEPLOY-016.',
    enforcementPoints: ['periodic'],
    verification: [
      v('inspect', 'An auditor compares the plan with the roles in the register: is each group that operates a system covered, and do records exist.'),
      v('observe', 'An auditor asks three people in different roles what the plan told them about the systems they use.'),
    ],
    evidence: [
      {
        artefact: 'The literacy plan by role group (who, what content, how delivered, how often), the completion records, the list of non-employee groups covered, and the sign-off that the plan was reviewed against the systems in the register',
        layer: 1,
      },
    ],
    family: 'literacy-and-use-policy',
    secondaryFamilies: ['governance'],
    derivedFrom: origin(ART_4),
    mappings: { obligations: [ART4], nistAiRmf: ['GOVERN 2.2'] },
    references: [ART_4, ART_3, NIST_RMF],
    implementationNotes: [
      'Assessing the proficiency of the operators of one system, and a training cycle specific to it, are not duties of Art. 4; they sit with AIGE-CTL-DEPLOY-003 and AIGE-CTL-DEPLOY-016.',
      'Regulation (EU) 2026/1744 replaced Art. 4. The original paragraph had providers and deployers take measures to ensure, to their best extent, a sufficient level of AI literacy; Art. 4(1) now asks for measures that support the development of AI literacy and says no specific level need be guaranteed for any individual. Paragraphs 2 and 3, on the Commission, the Member States and the Board, are new.',
    ],
    openQuestions: [
      'The Commission is to publish practical examples of how to meet Art. 4(1) (Art. 4(2)); none was read, so this control relies on none.',
      'The article does not say how to judge that the measures are enough for a role.',
    ],
  }),

  org(22, {
    title: 'An acceptable-use policy for staff use of AI tools, approved and communicated',
    objective:
      'The organisation publishes a policy that governs how staff use generative and other AI tools (which tools, which data, which uses, what review of output), names an owner, has the policy approved, and records that staff acknowledged it.',
    failureModes: [
      'Staff paste client data into a public chat tool because no document says they must not.',
      'The policy bans everything and staff use personal accounts that discovery does not reach.',
      'The policy exists, staff were never told, and there is no record of acknowledgement.',
    ],
    scope:
      'Organisations whose staff use AI tools. NIST asks for policies that foster a safety-first mindset (GOVERN 4.1), transparent policies (1.4) and trained personnel (2.2); a use policy with an owner, approval and acknowledgement is this control\'s design. No AI Act article requires a use policy; Art. 4 asks for literacy measures. A gateway is AIGE-CTL-DEPLOY-014 and finding unsanctioned tools AIGE-CTL-DEPLOY-013.',
    enforcementPoints: ['periodic'],
    verification: [
      v('inspect', 'An auditor reads the policy, its approval and the acknowledgement rate by team.'),
      v('observe', 'An auditor asks three staff what they may and may not paste into an AI tool.'),
    ],
    evidence: [
      {
        artefact: 'The policy with its approval record and version, the acknowledgement log, the exceptions log, and a record of the last announcement (date and channel)',
        layer: 1,
      },
    ],
    family: 'literacy-and-use-policy',
    secondaryFamilies: ['governance'],
    derivedFrom: origin(NIST_RMF),
    mappings: { nistAiRmf: ['GOVERN 4.1', 'GOVERN 1.4', 'GOVERN 2.2'] },
    references: [NIST_RMF, OMB, SR],
    implementationNotes: [
      'OMB M-25-21 says US agencies should develop a policy on the use of generative AI; it binds agencies only and is an example. SR 26-2 tells banks that their own risk management and governance should guide controls for tools its guidance does not cover; it only corroborates loosely.',
    ],
    openQuestions: [
      'The memorandum says should and sets a deadline for agencies only, so it is an example of the practice and not a duty on other organisations.',
      'How acknowledgement is recorded and how often it is repeated is left to the organisation.',
    ],
  }),
];
