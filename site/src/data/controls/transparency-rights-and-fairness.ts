// controls/transparency-rights-and-fairness.ts: the Transparency, Rights and
// Fairness Control Profile, v0.1 (draft). Fifteen reference controls,
// AIGE-CTL-RIGHTS-001 to 015, for what people who interact with or are affected
// by an AI system are told (001 to 006), what they can ask for and contest
// (007 to 011), and how unequal treatment is tested and corrected (012 to 015).
// Each control names the actor it binds: several are deployer duties and no
// control adds 'provider' unless its article does.
//
// Each control is `derived` from a primary source and nothing else:
//
//   derivedFrom -> kind `source`, pointing at the control's own references: the
//                  AI Act article (consolidated text as at 27 July 2026, as
//                  amended by Regulation (EU) 2026/1744) and the GDPR article
//                  where the GDPR is the origin; NIST is a reference for the
//                  fairness controls (012, 013, 015), never an origin
//   objective, failureModes, scope, verification, evidence, openQuestions
//               -> the candidate sheet of task 6.1 (handoffs/controls-taxonomy/
//                  phase3-rights-candidates.md), written in this site's own
//                  words; terms of art and short phrases of the instruments are
//                  kept, the sentences are this site's
//   mappings    -> the AI Act and GDPR obligation rows of ../frameworks.ts for
//                  the articles restated, and NIST AI RMF subcategories only
//                  where the official text plainly matches
//   references  -> the articles; the Council of Europe convention, Colorado
//                  SB26-189, the Korea Framework Act and the voluntary Code of
//                  Practice on transparency of AI-generated content are
//                  additional references only, with what differs noted in the
//                  scope or an implementation note, never an origin
//
// Candidates left out of the sheet's 18, with the reason:
//   CAND-07 (explanation capability declared by the provider): AIGE-CTL-HRP-009
//     already covers Art. 13(1) and 13(3)(b)(iv).
//   CAND-13 (accessibility): folded into 001 to 004 and 009 as a failure mode
//     and an implementation note, as far as Art. 50(5) and GDPR Art. 12(1) go.
//   CAND-18 (feedback loops): AIGE-CTL-HRP-012 covers Art. 15(4) and
//     AIGE-CTL-DEPLOY-009 the check in production; what was left (by group
//     across retraining cycles, a NIST action written for generative AI) is
//     thinner than the text and was dropped.
//
// Order is deliberate and permanent once published: transparency (001 to 006),
// rights and redress (007 to 011), fairness (012 to 015). No control states
// when an article starts to apply: the dates of several of these articles are
// legally unsettled, and a draft control specification is not the place to
// settle them. This site has no affiliation with the Commission.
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

const PROFILE = 'transparency-rights-and-fairness';

export const transparencyRightsAndFairnessProfile: ControlProfile = {
  slug: PROFILE,
  title: 'Transparency, Rights and Fairness Control Profile',
  shortTitle: 'Transparency, rights and fairness',
  version: '0.1',
  status: 'draft',
  reviewerStatus: 'open',
  summary:
    'Reference controls for what people who interact with or are affected by an AI system are told, what they can ask for and contest, and how unequal treatment is tested and corrected. Every control names its actor and is a draft derived from a primary source, open for technical review.',
  scope:
    'The notices, rights and fairness duties of providers and deployers of AI systems, drawn from the AI Act, the GDPR and, for fairness testing, NIST. Instructions for use are the high-risk provider profile\'s, special-category data in datasets is the data admission and privacy profile\'s, and oversight by the operator\'s own staff is the deployment and monitoring profile\'s.',
  published: '2026-11-28',
  updated: '2026-11-28',
  authors: ['jorge-garcia-aibar'],
  reviewers: [],
  changelog: [
    {
      version: '0.1',
      date: '2026-11-28',
      note: 'First draft: 15 controls derived from AI Act Arts. 4a, 9, 10, 13, 26(7), 26(11), 27, 50 and 86, GDPR Arts. 12, 16, 22 and 5(2), and NIST AI 600-1 and AI RMF 1.0, each read in the primary text; open for technical review.',
    },
  ],
  issueTemplate: 'control-review.yml',
};

/** No control of this profile is specified yet, so it has no example observations. */
export const observationExamples: readonly ObservationExample[] = [];

// ---------------------------------------------------------------------------
// References. The origin first; the other instruments are corroboration only.

const READ = '2026-11-28';

const ART_3 = actText('art_3', 'Art. 3', 'definitions; point (39) emotion recognition system, (40) biometric categorisation system, (60) deep fake');
const ART_4A = actText('art_4a', 'Art. 4a', 'processing of special categories of personal data for bias detection and correction');
const ART_9 = actText('art_9', 'Art. 9', 'risk management system; paragraph 8 on testing against metrics and thresholds defined in advance');
const ART_10 = actText('art_10', 'Art. 10', 'data and data governance; paragraph 2 points (f) and (g) on bias, paragraph 3 on statistical properties');
const ART_13 = actText('art_13', 'Art. 13', 'transparency and provision of information to deployers');
const ART_26 = actText('art_26', 'Art. 26', 'obligations of deployers of high-risk AI systems; paragraphs 7 and 11');
const ART_27 = actText('art_27', 'Art. 27', 'fundamental rights impact assessment for high-risk AI systems');
const ART_50 = actText('art_50', 'Art. 50', 'transparency obligations for providers and deployers of certain AI systems');
const ART_85 = actText('art_85', 'Art. 85', 'right to lodge a complaint with a market surveillance authority');
const ART_86 = actText('art_86', 'Art. 86', 'right to explanation of individual decision-making');

const GDPR: Source = {
  title: 'Regulation (EU) 2016/679 (GDPR)',
  gloss:
    'the articles this profile restates: Art. 5(2) accountability, Art. 12 transparent communication and time limits, Art. 13(2)(f), 14(2)(g) and 15(1)(h) logic involved, Art. 16 rectification, Art. 22 automated individual decisions',
  publisher: 'Publications Office of the EU (EUR-Lex)',
  date: READ,
  url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj',
  verified: 'primary',
};

const NIST_600: Source = {
  title: 'NIST AI 600-1, Generative Artificial Intelligence Profile',
  gloss:
    'MEASURE 2.11 suggested actions MS-2.11-001 to 005 on harmful bias and homogenisation; suggested actions written for generative AI, not requirements',
  publisher: 'NIST',
  date: '2024-07-26',
  url: 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf',
  verified: 'primary',
};

const NIST_RMF: Source = {
  title: 'Artificial Intelligence Risk Management Framework (AI RMF 1.0), NIST AI 100-1',
  gloss: 'section 3.7 "Fair, with Harmful Bias Managed", MEASURE 2.11 and MEASURE 3.3, mapped only where the official text matches the control',
  publisher: 'NIST',
  date: '2023-01-26',
  url: 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf',
  verified: 'primary',
};

const CORROBORATION = 'cited as corroborating practice, not as an origin of the control';

const COE: Source = {
  title: 'Council of Europe Framework Convention on Artificial Intelligence and Human Rights, Democracy and the Rule of Law (CETS 225)',
  gloss: `Arts. 8, 14 and 15 read; they bind the Parties, not operators; ${CORROBORATION}`,
  publisher: 'Council of Europe',
  date: READ,
  url: 'https://rm.coe.int/1680afae3c',
  verified: 'primary',
};

const COLORADO: Source = {
  title: 'Colorado SB26-189, Automated Decision-Making Technology in Consequential Decisions (session law, chapter 131)',
  gloss: `approved 2026-05-14, read 2026-11-28; a US state act whose scope differs from the AI Act's; ${CORROBORATION}`,
  publisher: 'Colorado General Assembly',
  date: '2026-05-14',
  url: 'https://leg.colorado.gov/laws/session-laws/SB26-189/131/download',
  verified: 'primary',
};

const KOREA: Source = {
  title: 'Framework Act on the Development of Artificial Intelligence and the Creation of a Foundation for Trust (Act No. 20676, as amended by Act No. 21311), KLRI English translation',
  gloss: `Art. 31 read in a non-official translation; ${CORROBORATION}`,
  publisher: 'Korea Legislation Research Institute',
  date: '2026-01-20',
  url: 'https://elaw.klri.re.kr/eng_mobile/viewer.do?hseq=73499&type=part&key=18',
  verified: 'secondary',
};

const CODE_OF_PRACTICE: Source = {
  title: 'Code of Practice on Transparency of AI-generated Content (final)',
  gloss: `voluntary; Section 1 on marking and detection by providers, Section 2 on labelling by deployers; ${CORROBORATION}`,
  publisher: 'European Commission, AI Office',
  date: '2026-11-25',
  url: 'https://ec.europa.eu/newsroom/dae/redirection/document/129555',
  verified: 'primary',
};

// ---------------------------------------------------------------------------
// Controls

/** Everything but what every control of this profile shares. */
type Fields = Omit<
  Control,
  'id' | 'profile' | 'version' | 'status' | 'reviewerStatus' | 'depth' | 'seeds' | 'patterns' | 'layer' | 'mappingsReviewed' | 'mappings' | 'appliesTo' | 'implementationNotes' | 'failureResponse'
> & {
  appliesTo: readonly Actor[];
  mappings: { obligations: readonly string[]; nistAiRmf?: readonly string[] };
  implementationNotes?: readonly string[];
  failureResponse?: Control['failureResponse'];
};

const RESPONSE_TO_SPECIFY = {
  effect: 'alert',
  text: 'To be specified: the source material states no failure response for this control.',
} as const;

function rights(n: number, fields: Fields): Control {
  const { mappings, implementationNotes, failureResponse, ...rest } = fields;
  const full: ControlMappings = { obligations: mappings.obligations, iso42001: [], nistAiRmf: mappings.nistAiRmf ?? [], owasp: [] };
  return {
    id: `AIGE-CTL-RIGHTS-${String(n).padStart(3, '0')}`,
    profile: PROFILE,
    version: transparencyRightsAndFairnessProfile.version,
    status: 'draft',
    reviewerStatus: 'open',
    depth: 'derived',
    seeds: [],
    patterns: [],
    layer: rest.evidence[0].layer,
    mappingsReviewed: READ,
    implementationNotes: implementationNotes ?? [],
    failureResponse: failureResponse ?? RESPONSE_TO_SPECIFY,
    ...rest,
    mappings: full,
  };
}

const origin = (...sources: Source[]) => sources.map((s) => ({ kind: 'source' as const, ref: s.url }));
const v = (kind: ControlVerification['kind'], text: string): ControlVerification => ({ kind, text });

const ART4A = 'AIGE-OBL-EUAIA-ART4A';
const ART9 = 'AIGE-OBL-EUAIA-ART9';
const ART10 = 'AIGE-OBL-EUAIA-ART10';
const ART13 = 'AIGE-OBL-EUAIA-ART13';
const ART26_7 = 'AIGE-OBL-EUAIA-ART26-7';
const ART26_11 = 'AIGE-OBL-EUAIA-ART26-11';
const ART27 = 'AIGE-OBL-EUAIA-ART27';
const ART50 = 'AIGE-OBL-EUAIA-ART50';
const ART86 = 'AIGE-OBL-EUAIA-ART86';
const GDPR_15_1H = 'AIGE-OBL-GDPR-ART15-1H';
const GDPR_15_17_21 = 'AIGE-OBL-GDPR-ART15-17-21';
const GDPR_22 = 'AIGE-OBL-GDPR-ART22';

const ACCESSIBLE =
  'Art. 50(5) requires the information to conform to the applicable accessibility requirements; the article does not list them, so the provider or deployer establishes which apply. Test the notice with a screen reader and a keyboard, and give it in text, not only as an image or a hover-only icon.';

export const transparencyRightsAndFairnessControls: readonly Control[] = [
  // ----- Transparency ------------------------------------------------------
  rights(1, {
    title: 'Systems that interact with people are designed to tell them it is an AI system',
    objective:
      'The provider designs and develops an AI system intended to interact directly with natural persons so that the persons concerned are told they are interacting with an AI system, clearly and distinguishably at the latest at the time of the first interaction, unless that is obvious to a reasonably well-informed, observant and circumspect person, taking account of the circumstances and the context of use.',
    failureModes: [
      'The disclosure sits only in the terms of service or a help page, so the person meets the system first and is told later or never.',
      'A voice or chat persona is built to pass as human and the exception for the obvious case is claimed with no recorded assessment of who the reasonably well-informed person is.',
      'The provider ships no disclosure mechanism or default text, so an integrator adds none.',
      'The disclosure is an image or an icon that assistive technology does not announce, so the information does not meet the accessibility requirements that Art. 50(5) refers to.',
    ],
    scope:
      'Providers of AI systems intended to interact directly with natural persons, for each interaction channel. Systems authorised by law to detect, prevent, investigate or prosecute criminal offences are out of scope unless they are open to the public for reporting an offence. Telling people who receive messages, calls and chats an agent sends is AIGE-CTL-AGENT-031; this control is the provider\'s design duty for any such system, not only agents.',
    enforcementPoints: ['pre_merge', 'deploy'],
    verification: [
      v('observe', 'An auditor opens each channel as a new user and records the first screen or the first utterance.'),
      v('inspect', 'An auditor compares the disclosure specification and its change history with the shipped build.'),
      v('test', 'Reach the channel through the integration path a customer would use and check that the disclosure survives.'),
    ],
    evidence: [
      {
        artefact: 'Design specification and release checklist showing the disclosure mechanism for each interaction channel (chat, voice, email, API), a capture of first contact for each, and the written assessment for any channel that omits the disclosure because the AI system is obvious',
        layer: 4,
      },
    ],
    family: 'transparency',
    secondaryFamilies: [],
    appliesTo: ['provider'],
    derivedFrom: origin(ART_50),
    mappings: { obligations: [ART50] },
    references: [ART_50, COE, KOREA],
    implementationNotes: [
      ACCESSIBLE,
      'The Korea Framework Act (Art. 31(1), non-official translation) puts a similar notice on the AI business operator, limited to high-impact or generative AI and given in advance; the Council of Europe convention (Art. 15(2)) binds the Parties, not operators. Neither changes this control.',
    ],
    openQuestions: [
      'Art. 50(1) puts the duty on the provider at the design stage, so how a provider checks that a deployer who white-labels the system keeps the notice is open.',
      'The article gives no test for "obvious" beyond its wording, so each product records its own reading.',
    ],
  }),

  rights(2, {
    title: 'Synthetic output marked in a machine-readable format and detectable',
    objective:
      'The provider of an AI system that generates synthetic audio, image, video or text content, general-purpose AI systems included, ensures that its outputs are marked in a machine-readable format and detectable as artificially generated or manipulated, with technical solutions that are effective, interoperable, robust and reliable as far as technically feasible, taking account of the type of content, the cost of implementation and the generally acknowledged state of the art.',
    failureModes: [
      'Outputs carry only a visible watermark or only file metadata, and a re-encode, a screenshot or a copy and paste removes the mark.',
      'The marking works with the provider\'s own detector but no interoperable way of reading it is available to third parties.',
      'The exception for assistive standard editing, or for systems that do not substantially alter the input, is claimed with no record of where the boundary lies for the product.',
    ],
    scope:
      'Providers of AI systems that generate synthetic audio, image, video or text, general-purpose AI systems included. The article excludes systems that only assist standard editing or do not substantially alter the input data or its semantics, and systems authorised by law for criminal-offence work. Signing model files is AIGE-CTL-ASSURE-010, not output marking; the labelling by the deployer is control 003.',
    enforcementPoints: ['pre_merge', 'deploy'],
    verification: [
      v('test', 'Generate samples in each modality, apply the transformations named in the report and run the published detector.'),
      v('inspect', 'An auditor reads the specification of the marking layers and of the interface that lets others detect the mark.'),
      v('observe', 'A detection request from a party outside the provider is answered through the documented route.'),
    ],
    evidence: [
      { artefact: 'Marking and detection design note for each content type, including how outside parties can detect the mark and where the exception boundary lies for the product', layer: 4 },
      { artefact: 'Test report showing that the mark survives named transformations (compression, cropping, re-encoding, paraphrase for text), with measured detection rates', layer: 3 },
    ],
    family: 'transparency',
    secondaryFamilies: ['evaluation-and-testing'],
    appliesTo: ['provider'],
    derivedFrom: origin(ART_50),
    mappings: { obligations: [ART50] },
    references: [ART_50, CODE_OF_PRACTICE, COE, KOREA],
    implementationNotes: [
      'The Code of Practice on transparency of AI-generated content (final, voluntary) asks in its Measure 1.1 for at least two layers of machine-readable marking, with exceptions. The Regulation sets no number of layers, so two is the Code\'s figure, not this control\'s.',
      'The Council of Europe convention (Art. 8) mentions identifying AI-generated content in general terms and binds the Parties; the Korea Framework Act (Art. 31(2), non-official translation) asks operators to indicate generative AI output. Neither is the origin.',
    ],
    openQuestions: [
      'Art. 50(7) lets the Commission specify common rules by implementing act if it judges a code of practice inadequate; the Commission page describes the final Code as an adequate voluntary tool, and no implementing act was checked.',
      'A deployer that fine-tunes a system may become a provider of it; Art. 25 was not read for this control.',
    ],
  }),

  rights(3, {
    title: 'Deep fakes and public-interest text disclosed as artificially generated',
    objective:
      'A deployer that uses an AI system to generate or manipulate image, audio or video content constituting a deep fake, or text published to inform the public on matters of public interest, discloses that the content was artificially generated or manipulated, clearly and distinguishably at the latest at the first exposure and in a form that meets the applicable accessibility requirements.',
    failureModes: [
      'A campaign or a newsroom publishes an AI-generated realistic video or voice with no label because nobody owns the check.',
      'AI-written public-interest text is published and the editorial-control exception is claimed with no named person holding editorial responsibility.',
      'The label is present but not clear and distinguishable: small, off screen, or not announced in audio.',
    ],
    scope:
      'Deployers that generate or manipulate such content. For evidently artistic, creative, satirical, fictional or analogous work the duty is limited to disclosing the content in a way that does not hamper display or enjoyment. Text that had human review or editorial control, with a person holding editorial responsibility, and uses authorised by law for criminal-offence work are out of scope. The provider side is control 002.',
    enforcementPoints: ['deploy', 'runtime'],
    verification: [
      v('inspect', 'An auditor compares a sample of published items with the log of items that carry the label.'),
      v('observe', 'An auditor follows the publishing workflow end to end for one deep fake and one text item.'),
      v('test', 'Check that the label is visible at each placement and reachable with assistive technology.'),
    ],
    evidence: [
      {
        artefact: 'Disclosure procedure naming who decides, the label specification (wording or icon, placement per medium), a log of published items with the label applied, and for each text item that relied on the exception the record of the human review and the person responsible',
        layer: 1,
      },
    ],
    family: 'transparency',
    secondaryFamilies: ['documentation-and-evidence'],
    appliesTo: ['deployer'],
    derivedFrom: origin(ART_50),
    mappings: { obligations: [ART50] },
    references: [ART_50, ART_3, CODE_OF_PRACTICE, KOREA],
    implementationNotes: [
      ACCESSIBLE,
      'Art. 3(60) defines a deep fake by content that would falsely appear to a person to be authentic or truthful; the control follows that definition.',
      'The Code of Practice (voluntary) commits its signatories to an EU icon for the disclosure in its Section 2. The Korea Framework Act (Art. 31(3), non-official translation) applies to any operator that provides such outputs, not only to deployers, and the text read has no editorial exception.',
    ],
    openQuestions: [
      '"Matters of public interest" is not defined in the text read, and the Commission guidelines on Art. 50 were not read.',
      'For artistic works the label is limited to disclosing existence "in an appropriate manner", which a reviewer judges case by case.',
    ],
  }),

  rights(4, {
    title: 'People exposed to emotion recognition or biometric categorisation are told it operates',
    objective:
      'A deployer of an emotion recognition system or a biometric categorisation system informs the natural persons exposed to it of the operation of the system, clearly and distinguishably at the latest at the time of first exposure and in a form that meets the applicable accessibility requirements, and processes the personal data in accordance with the data protection rules that apply.',
    failureModes: [
      'Cameras or call analytics infer mood or sentiment and the notice mentions "analytics" only.',
      'The notice is on a website while the exposure happens in a shop, a branch or a call, where nobody sees it.',
      'The deployer assumes the vendor contract covers the notice and no one has inspected the place of exposure.',
    ],
    scope:
      'Deployers of such systems, for each place or channel of exposure. Systems permitted by law for criminal-offence detection, prevention or investigation, with safeguards, are out of scope. Art. 3(40) excludes biometric categorisation that is ancillary to another commercial service and strictly necessary for objective technical reasons, so the scoping decision is recorded. Art. 5 restricts some uses and was not read here.',
    enforcementPoints: ['deploy', 'runtime'],
    verification: [
      v('observe', 'An auditor walks or calls the exposure point as an affected person and records the notice met.'),
      v('inspect', 'An auditor compares the inventory of systems with these functions with procurement records.'),
    ],
    evidence: [
      {
        artefact: 'Inventory of systems that infer emotions or assign biometric categories, with the place and moment of notice for each, photographs or recordings of the notice in place, and the reference of the data protection assessment',
        layer: 1,
      },
    ],
    family: 'transparency',
    secondaryFamilies: ['data-and-privacy'],
    appliesTo: ['deployer'],
    derivedFrom: origin(ART_50),
    mappings: { obligations: [ART50] },
    references: [ART_50, ART_3],
    implementationNotes: [
      ACCESSIBLE,
      'The Colorado act, the Korea Framework Act and the Council of Europe convention contain no equivalent duty in the text read, so nothing here rests on them.',
    ],
    openQuestions: [
      'Whether a prohibition under Art. 5 makes the notice moot or insufficient for a given system was not examined.',
    ],
  }),

  rights(5, {
    title: 'People subject to a high-risk decision are told an AI system is used',
    objective:
      'A deployer of a high-risk AI system referred to in Annex III that makes decisions, or assists in making decisions, related to natural persons informs those persons that they are subject to the use of the system, without prejudice to the Art. 50 notices.',
    failureModes: [
      'The notice sits in a privacy policy and the applicant, patient or borrower never sees it.',
      'The deployer treats a human sign-off on a model score as no use of AI and sends no notice, although the article covers systems that assist in making decisions.',
      'The notice says AI is used but nothing tells the person where to ask for an explanation or a review.',
    ],
    scope:
      'Deployers of Annex III high-risk AI systems, for each use case that decides or assists in deciding about natural persons. For law-enforcement use Art. 13 of Directive (EU) 2016/680 applies instead. The deployer\'s inward document, the provider\'s instructions, is AIGE-CTL-DEPLOY-002; this control is the outward notice to the person. Related: AIGE-CTL-AGENT-040, the notice about agents.',
    enforcementPoints: ['deploy', 'runtime'],
    verification: [
      v('observe', 'An auditor goes through the application or claim flow as an affected person and notes where the notice appears.'),
      v('inspect', 'An auditor compares the list of Annex III use cases with the deployer\'s AI inventory.'),
      v('test', 'Take a sample of decisions and check that a notice reached the person and that its date is recorded.'),
    ],
    evidence: [
      {
        artefact: 'List of the Annex III use cases the deployer runs, the notice text and its delivery point for each, and delivery logs (page, letter, message) with the date of the first notice',
        layer: 1,
      },
    ],
    family: 'rights-and-redress',
    secondaryFamilies: ['transparency'],
    appliesTo: ['deployer'],
    derivedFrom: origin(ART_26),
    mappings: { obligations: [ART26_11] },
    references: [ART_26, ART_50, GDPR, COLORADO],
    implementationNotes: [
      'Art. 26(11) names no time for the notice. Colorado\'s design is a notice that is clear and reasonably proximate to the interaction, which is that law\'s choice and not the Act\'s; Colorado covers decisions that automated technology materially influences in listed domains, which is not the same set as Annex III.',
      'Where GDPR Art. 22 applies, Arts. 13(2)(f) and 14(2)(g) add meaningful information about the logic involved; this control does not restate them.',
    ],
    openQuestions: [
      'Where "assists in making decisions" ends, for example a human who confirms a score after a glance, is not defined in the article.',
      'Colorado asks for the notice before the decision; whether to carry that over as a requirement of this profile is a choice for the reviewers.',
    ],
  }),

  rights(6, {
    title: 'Workers and their representatives are told before a high-risk system is used at work',
    objective:
      'A deployer that is an employer informs workers\' representatives and the affected workers, before putting into service or using a high-risk AI system at the workplace, that they will be subject to its use. The information is provided, where applicable, in accordance with the Union and national rules and procedures on information of workers and their representatives.',
    failureModes: [
      'A monitoring or scoring tool goes live in a team and the representatives hear about it from the staff.',
      'Workers are told once in an all-hands message, and new hires or contractors in scope are never told.',
      'The notice names "new tools" without saying that a system will evaluate or decide about the workers.',
    ],
    scope:
      'Deployers that are employers, for each high-risk AI system used at the workplace; employment systems under Annex III are the main case, not the only one. Which national procedure applies is left to national law by the article. Training for people who work with agents is AIGE-CTL-DEPLOY-016, not this notice.',
    enforcementPoints: ['deploy'],
    verification: [
      v('inspect', 'An auditor checks that the notice for each workplace system is dated before it was put into service, using the AI inventory.'),
      v('observe', 'An auditor asks a sample of affected workers and one representative whether and when they were told.'),
    ],
    evidence: [
      {
        artefact: 'Dated notice to the representatives and to the affected workers for each workplace system, with the distribution list or acknowledgement, and the national information procedure followed',
        layer: 1,
      },
    ],
    family: 'transparency',
    secondaryFamilies: [],
    appliesTo: ['deployer'],
    derivedFrom: origin(ART_26),
    mappings: { obligations: [ART26_7] },
    references: [ART_26, COLORADO],
    implementationNotes: [
      'Colorado treats employees and job applicants as consumers for its notice duties, which corroborates the coverage of workers; it has no duty to inform representatives, so only that part is corroborated.',
    ],
    openQuestions: [
      'Which national procedures apply, and who counts as an affected worker (contractors, new hires, applicants), is left to national law.',
    ],
  }),

  // ----- Rights and redress ------------------------------------------------
  rights(7, {
    title: 'An affected person can obtain an explanation of the role of the AI system in a decision',
    objective:
      'The deployer of a high-risk AI system listed in Annex III, except point 2, gives an affected person who is subject to a decision it took on the basis of the system\'s output, and which produces legal effects or similarly significantly affects them in a way they consider adverse to health, safety or fundamental rights, clear and meaningful explanations on request of the role of the AI system in the decision-making procedure and the main elements of the decision taken.',
    failureModes: [
      'The request goes to a generic support queue that answers that the system decided.',
      'The explanation names the model but not the role it played or the main elements of the decision, so it is not meaningful.',
      'Requests are answered late or never because no owner or time limit exists.',
    ],
    scope:
      'Deployers of those systems, for each request. Where the GDPR already gives the person this information, Art. 86(3) adds no second right; whether it does is decided per decision. Exceptions and restrictions from other law stay (Art. 86(2)). The provider\'s documentation is AIGE-CTL-HRP-009.',
    enforcementPoints: ['runtime', 'periodic'],
    verification: [
      v('test', 'File a request as an affected person for a past decision and compare the answer with the decision record.'),
      v('inspect', 'An auditor compares a sample of answered requests with the decision logs for the role of the system and the main elements.'),
    ],
    evidence: [
      {
        artefact: 'Explanation procedure (who answers, the template, the source of the factors) and a sample of answered requests with the request date and the answer date',
        layer: 5,
      },
    ],
    family: 'rights-and-redress',
    secondaryFamilies: ['transparency'],
    appliesTo: ['deployer'],
    derivedFrom: origin(ART_86),
    mappings: { obligations: [ART86, GDPR_15_1H] },
    references: [ART_86, ART_13, GDPR, COLORADO, COE],
    implementationNotes: [
      'Art. 86 sets no deadline, and GDPR Art. 12(3) covers only requests under GDPR Arts. 15 to 22. A request that is also a GDPR Art. 15 access request carries the Art. 12(3) limit: one month, extendable by two further months, with the extension notified within the first month. Using that clock for every Art. 86 request is this profile\'s choice.',
      'The factors the deployer draws on come from the explanation capability the provider declares where applicable (Art. 13(3)(b)(iv)), so the procedure names that source.',
      'Colorado asks the deployer for a plain-language description of the decision and the role of the technology within thirty days after the decision, on its own initiative, not on request, and lets the deployer withhold trade secrets provided it tells the consumer; the AI Act text read has no such clause. The convention (Art. 14(2)(b)) binds the Parties.',
    ],
    openQuestions: [
      'What counts as the "main elements of the decision" is not defined in the article.',
      'A second reader must decide which route (Art. 86 or the GDPR) a given decision takes, as Art. 86(3) defers to other Union law.',
    ],
  }),

  rights(8, {
    title: 'A person can have a solely automated decision reviewed by a human',
    objective:
      'Where a decision based solely on automated processing, including profiling, produces legal effects or similarly significantly affects a person and is allowed under Art. 22(2)(a) or (c) GDPR, the deployer as controller implements suitable measures, at least the right to obtain human intervention, to express a point of view and to contest the decision.',
    failureModes: [
      'The human review only re-reads the system output and confirms it, with no access to the underlying facts and a record of near-zero reversals.',
      'The review path exists on paper but the person is never told how to start it.',
      'The reviewer has no authority to change the outcome or is not trained on the limits of the system.',
    ],
    scope:
      'Deployers that are controllers of personal data and take decisions based solely on automated processing. Art. 22(2) lets such a decision stand where it is necessary for a contract, authorised by law or based on explicit consent; Art. 22(3) states these safeguards for the contract and consent cases. The AI Act gives no individual right to human review, only an explanation (control 007). Oversight by the operator\'s own staff is AIGE-CTL-DEPLOY-003.',
    enforcementPoints: ['runtime', 'periodic'],
    verification: [
      v('test', 'Submit a request for a decision known to rest on a wrong input and follow it to the outcome.'),
      v('inspect', 'An auditor checks the reviewers\' training and authority records and reads a sample of decisions for independent consideration.'),
    ],
    evidence: [
      {
        artefact: 'Review procedure with the reviewers\' qualifications and authority, the intake record for each request, the outcomes (upheld, changed, reason) and reversal figures by period',
        layer: 5,
      },
    ],
    family: 'rights-and-redress',
    secondaryFamilies: [],
    appliesTo: ['deployer'],
    derivedFrom: origin(GDPR),
    mappings: { obligations: [GDPR_22], nistAiRmf: ['MEASURE 3.3'] },
    references: [GDPR, COLORADO, COE, NIST_RMF],
    implementationNotes: [
      'Colorado reaches further: any decision the technology materially influences, with an opportunity for meaningful human review and reconsideration "to the extent commercially reasonable". Its definition of review (a reviewer who is trained, does not default to the system output and can change the result) is a good practice for the intervention in Art. 22(3) but is not the GDPR text.',
      'NIST AI RMF 1.0 MEASURE 3.3 asks for feedback processes through which end users can report problems and appeal system outcomes; the Council of Europe convention (Art. 15(1)) asks the Parties for effective procedural guarantees. Neither is the origin.',
    ],
    openQuestions: [
      'This control stops where Art. 22 stops, at decisions based solely on automated processing; whether to reach decisions the system only materially influences, as Colorado does, is open.',
      'No text read sets a deadline for the review; Art. 12(3) covers the information on action taken.',
    ],
  }),

  rights(9, {
    title: 'Data subject requests answered within the GDPR time limit; complaint routes kept apart',
    objective:
      'The deployer as controller answers requests under Arts. 15 to 22 GDPR free of charge unless manifestly unfounded or excessive, without undue delay and within one month of receipt, extendable by two months with notice in the first month; if it does not act, it gives reasons and the complaint and judicial remedy routes. Where Art. 27 applies, its impact assessment describes the complaint mechanisms (Art. 27(1)(f)); that clock does not apply to them unless also a request under Arts. 15 to 22.',
    failureModes: [
      'Requests arrive in several mailboxes and no log shows the receipt date, so the one-month clock cannot be shown.',
      'A refusal gives no reason and no mention of the supervisory authority or of a court.',
      'The channel handles only data requests, and a complaint that the AI treated the person unfairly has nowhere to go.',
      'The request form or the reply is not in an accessible form or in plain language, so the person cannot use the route.',
    ],
    scope:
      'Deployers that are controllers, for requests under Arts. 15 to 22 GDPR; complaint routes are kept apart from that clock. Art. 85 binds the authority, not the deployer. Complaints of rightsholders about training data are AIGE-CTL-GPAI-006. Related: AIGE-CTL-AGENT-040, contact points for disputed decisions by agents. Art. 27(1) covers bodies governed by public law, private entities providing public services and Annex III points 5(b) and (c); Annex III point 2 is excepted.',
    enforcementPoints: ['runtime', 'periodic'],
    verification: [
      v('test', 'Submit requests under Arts. 15 to 22 GDPR and time the answers; no clock is applied to complaints.'),
      v('inspect', 'An auditor checks the register against the clocks, a sample of refusals for the reasons and the remedy wording, and that the complaint routes are described.'),
    ],
    evidence: [
      {
        artefact: 'Intake and response procedure with its clocks, the register of requests with the received and answered dates, the standard refusal text, and where Art. 27 applies the section of the fundamental rights impact assessment on complaint arrangements',
        layer: 5,
      },
    ],
    family: 'rights-and-redress',
    secondaryFamilies: [],
    appliesTo: ['deployer'],
    derivedFrom: origin(GDPR, ART_27),
    mappings: { obligations: [ART27, GDPR_22, GDPR_15_17_21, GDPR_15_1H], nistAiRmf: ['MEASURE 3.3'] },
    references: [GDPR, ART_27, ART_85, COE, NIST_RMF],
    implementationNotes: [
      'GDPR Art. 12(1) asks for a concise, transparent, intelligible and easily accessible form in clear and plain language, and Art. 12(5) for the information and actions to be free of charge, except that where a request is manifestly unfounded or excessive the controller may charge a reasonable fee or refuse, and bears the burden of showing it; this is how accessibility reaches this control. Test the route with a screen reader and in each language of the service.',
      'The Council of Europe convention (Art. 14(2)(c)) asks the Parties for an effective possibility of complaint to the competent authorities; NIST AI RMF 1.0 MEASURE 3.3 asks for feedback and appeal processes. Neither is the origin.',
    ],
    openQuestions: [
      'How should one message that is both a complaint and a request under Arts. 15 to 22 GDPR be split, so that the one-month clock runs for the request part only?',
      'Colorado sets no reconsideration deadline in its act and no complaint channel beyond enforcement by the attorney general, so the clock here is the GDPR\'s alone.',
    ],
  }),

  rights(10, {
    title: 'Data used in a decision can be corrected, and the correction reaches the system',
    objective:
      'The deployer as controller lets a person have inaccurate personal data used in a decision that an AI system influenced rectified without undue delay, and incomplete data completed, including by a supplementary statement, taking account of the purposes of the processing, so that the corrected value is the one the system uses.',
    failureModes: [
      'The record is corrected in the source system but the feature store or the scoring batch keeps the old value.',
      'No one re-evaluates the decision after the correction, so the person has a clean record and the same outcome.',
      'The person is never told which data was used, so cannot tell what to correct.',
    ],
    scope:
      'Deployers that are controllers of personal data used in a decision an AI system influenced. Art. 16 covers personal data, not model outputs, and whether an inference is personal data to rectify is not settled by the sources read. Carrying rights changes through the training-data ledger and the affected models is AIGE-CTL-DATA-011; this control is the route a person uses and the correction in the decision path.',
    enforcementPoints: ['runtime', 'periodic'],
    verification: [
      v('test', 'Correct a known-wrong field and check it in every downstream store and in the next scoring run.'),
      v('inspect', 'An auditor compares the request register with the data lineage.'),
    ],
    evidence: [
      {
        artefact: 'Correction procedure, the data lineage showing which stores a correction must reach (feature stores and caches included), and request records with the receipt, correction and any re-decision dates',
        layer: 5,
      },
    ],
    family: 'rights-and-redress',
    secondaryFamilies: ['data-and-privacy'],
    appliesTo: ['deployer'],
    derivedFrom: origin(GDPR),
    mappings: { obligations: [GDPR_15_17_21] },
    references: [GDPR, COLORADO],
    implementationNotes: [
      'Re-evaluating the decision after a correction is this profile\'s practice; no EU text read ties a correction to a new decision.',
      'Colorado asks the deployer to give instructions for requesting the personal data and correcting factually incorrect or materially inaccurate data, and does not require correction of opinions, predictions or scores; that exclusion is a difference from the GDPR text, not part of this control.',
    ],
    openQuestions: [
      'The GDPR text read does not say whether an inference is personal data that must be rectified.',
      'Art. 12(3) gives one month for the response; the time for the correction itself is "without undue delay".',
    ],
  }),

  rights(11, {
    title: 'Requests, answers and outcomes are recorded so compliance can be shown',
    objective:
      'The deployer as controller records each explanation, review, correction and complaint request about a decision an AI system influenced, with the answer given, the dates and the outcome, so that it is able to demonstrate compliance with the data protection principles and, where it refuses a request as manifestly unfounded or excessive, to demonstrate that character.',
    failureModes: [
      'Requests are handled by email with no register, so the deployer cannot show a single response date.',
      'A request is refused as excessive with no recorded reasoning.',
      'Records are purged at a general mail-retention age shorter than the period in which the decision can be challenged.',
    ],
    scope:
      'Deployers that are controllers. Art. 5(2) GDPR is a general accountability duty and names no AI decisions, and no EU text read sets a retention period for these records, so none is set here. Colorado requires three years after the decision, a figure that exists only there. System log retention is AIGE-CTL-DEPLOY-010; complaint and appeal rates by group are AIGE-CTL-DEPLOY-009.',
    enforcementPoints: ['periodic'],
    verification: [
      v('inspect', 'An auditor compares register entries with the underlying decisions.'),
      v('test', 'Draw ten decisions and trace any request about them to its record.'),
    ],
    evidence: [
      {
        artefact: 'Request register linking each request to the decision record, with the answer text, the dates and the outcome, its retention rule, and a periodic summary (counts of requests, answers and reversals)',
        layer: 5,
      },
    ],
    family: 'rights-and-redress',
    secondaryFamilies: ['documentation-and-evidence'],
    appliesTo: ['deployer'],
    derivedFrom: origin(GDPR),
    mappings: { obligations: [] },
    references: [GDPR, COLORADO],
    implementationNotes: [
      'Where no rule sets a period, one workable choice is the longest period in which the decision can be challenged; it is a choice of the deployer, not a figure from a text.',
    ],
    openQuestions: [
      'Art. 5(2) names no retention period and no AI decisions, so what the record must hold is a choice of this profile, for the reviewers to test.',
    ],
  }),

  // ----- Fairness ----------------------------------------------------------
  rights(12, {
    title: 'Fairness definitions, groups and thresholds fixed before testing',
    objective:
      'Before fairness testing starts, the provider records which groups matter for the intended use, which fairness metrics apply and why, which data and benchmark limitations apply, and which thresholds count as a pass, so that the test cannot be tuned afterwards to its result.',
    failureModes: [
      'The team runs several fairness metrics after training and reports the one that passes.',
      'One metric is used with no statement of why it fits a case where it conflicts with accuracy by group.',
      'The thresholds are the vendor\'s defaults and no one tied them to the harm in the intended use.',
    ],
    scope:
      'Providers of AI systems that decide about or affect people, for each system. This is the fairness part of two broader controls: AIGE-CTL-HRP-004 (testing a high-risk system against metrics set in advance) and AIGE-CTL-ASSURE-001 (the frozen test plan). Art. 9(8) AI Act speaks of prior defined metrics and probabilistic thresholds, not of fairness.',
    enforcementPoints: ['pre_merge'],
    verification: [
      v('inspect', 'An auditor compares the date and version history of the plan with the test logs.'),
      v('test', 'Re-run the metrics of the plan on the current build and compare with the report.'),
    ],
    evidence: [
      {
        artefact: 'Fairness test plan dated before the first test run: groups, metric definitions with the rationale, thresholds, data used and benchmark limitations, with a version history showing no change after the results',
        layer: 1,
      },
    ],
    family: 'fairness',
    secondaryFamilies: ['evaluation-and-testing', 'governance'],
    appliesTo: ['provider'],
    derivedFrom: origin(ART_9),
    mappings: { obligations: [ART9], nistAiRmf: ['MEASURE 2.11'] },
    references: [ART_9, NIST_600, NIST_RMF],
    implementationNotes: [
      'Fixing fairness metrics and thresholds before testing is this profile\'s application of Art. 9(8) to fairness; NIST AI RMF 1.0 MEASURE 2.11 and the NIST AI 600-1 actions are the source for what to measure, and are suggested actions, not requirements.',
      'NIST AI RMF 1.0 section 3.7 notes that standards of fairness are hard to define and differ across cultures, and that a system with harmful bias mitigated is not necessarily fair, so the plan states why each metric fits the harm in the intended use.',
      'NIST AI 600-1 suggests applying general fairness metrics (for example demographic parity and equalized odds) and documenting the assumptions and limitations of benchmarks (MS-2.11-001 and MS-2.11-002); MS-2.11-003 suggests identifying the classes of individuals and groups that may be affected, which feeds the choice of groups.',
    ],
    openQuestions: [
      'No binding text read names a fairness metric or a threshold, and an appropriate threshold is a judgement the sources do not settle.',
      'If a reviewer judges the delta over AIGE-CTL-HRP-004 and AIGE-CTL-ASSURE-001 too thin, this control can be folded into AIGE-CTL-HRP-004.',
    ],
  }),

  rights(13, {
    title: 'Declared performance for specific groups comes from a test on suitable data',
    objective:
      'Where the provider declares performance regarding specific persons or groups of persons in the instructions for use (Art. 13(3)(b)(v)), the figures come from a test on data sets with the statistical properties Art. 10(3) asks for, as appropriate to the intended purpose.',
    failureModes: [
      'Only an aggregate accuracy figure is reported, hiding a large gap for one subgroup.',
      'The test data has too few people from a group to measure anything and the report is silent about that.',
      'The instructions for use declare overall accuracy and say nothing about group performance although the system decides about people.',
    ],
    scope:
      'Providers of high-risk AI systems, for each version. Art. 10(3) asks for data sets with appropriate statistical properties for the persons or groups concerned, where applicable; Art. 13(3)(b)(v) the declaration when appropriate. No article makes per-group testing a duty. Per-group accuracy figures are also AIGE-CTL-HRP-005, and the declaration in general AIGE-CTL-HRP-009.',
    enforcementPoints: ['pre_merge', 'deploy'],
    verification: [
      v('test', 'Recompute the group metrics from a held-out set on the shipped build.'),
      v('inspect', 'An auditor compares the report with the plan (control 012) and the instructions for use with the report.'),
    ],
    evidence: [
      {
        artefact: 'Disaggregated test report (groups, sample sizes, metric values with intervals, gaps against the plan) and the section of the instructions for use declaring group performance or recording why none is given',
        layer: 3,
      },
    ],
    family: 'fairness',
    secondaryFamilies: ['evaluation-and-testing', 'transparency'],
    appliesTo: ['provider'],
    derivedFrom: origin(ART_13, ART_10),
    mappings: { obligations: [ART10, ART13], nistAiRmf: ['MEASURE 2.11'] },
    references: [ART_13, ART_10, NIST_600],
    implementationNotes: [
      'Testing performance by group before release is voluntary practice drawn from NIST (AI RMF 1.0 MEASURE 2.11, AI 600-1), not a duty of any article. AI 600-1 suggests measuring performance across demographic groups and subgroups, covering quality of service and the allocation of services and resources, and comparing outcome distributions across and within groups, including intersecting groups (MS-2.11-002 and MS-2.11-004). Intersecting groups are a practice to apply where the data allow, not an article requirement.',
      'The same measurement by group after go-live, on the deployer side, is AIGE-CTL-DEPLOY-009.',
    ],
    openQuestions: [
      'Collecting group labels for testing can itself need special-category data; control 014 sets the conditions.',
      'Art. 13(3)(b)(v) is conditional ("when appropriate") so a provider may omit the declaration with a reason, and the text read does not say which groups are relevant.',
    ],
  }),

  rights(14, {
    title: 'Special-category data for bias detection only under the Art. 4a conditions',
    objective:
      'A provider or deployer within Art. 4a(2) that exceptionally processes special categories of personal data to detect and correct bias does so only to the extent strictly necessary, for biases likely to affect health and safety, harm fundamental rights or lead to discrimination prohibited under Union law, and only while all the conditions and safeguards of Art. 4a(1) are applied.',
    failureModes: [
      'A team collects ethnicity or health data into an evaluation set for fairness with no necessity test and no deletion date.',
      'The sensitive labels sit next to production data, open to more people than the condition on authorised access allows.',
      'The record of processing activities has no entry explaining why other data would not do.',
    ],
    scope:
      'AIGE-CTL-DATA-007 already holds the Art. 4a(1) conditions for datasets with special-category data, whoever the actor. This control adds the Art. 4a(2) purpose test for providers and deployers of other AI systems and models and deployers of high-risk systems. Art. 4a(2) creates no obligation to detect and correct bias.',
    enforcementPoints: ['pre_merge', 'periodic'],
    verification: [
      v('inspect', 'An auditor reads the necessity assessment, the access logs, the deletion evidence and the record of processing for each bias-detection exercise.'),
      v('test', 'Try to reach the sensitive evaluation data with an account outside the authorised list.'),
    ],
    evidence: [
      {
        artefact: 'Necessity assessment for each bias-detection exercise, the data-handling record (pseudonymisation, access list, deletion event) and the entry in the record of processing activities',
        layer: 1,
      },
    ],
    family: 'fairness',
    secondaryFamilies: ['data-and-privacy'],
    appliesTo: ['provider', 'deployer'],
    derivedFrom: origin(ART_4A),
    mappings: { obligations: [ART4A] },
    references: [ART_4A, ART_10, GDPR],
    implementationNotes: [
      'This profile\'s practice, not part of what Art. 4a(2) provides: where there is no dataset card, outcomes are also measured by group.',
      'Art. 4a applies in addition to the GDPR, so a lawful basis under the GDPR is still needed; Art. 4a(1)(b) requires technical limitations on the re-use of the data, so the sensitive labels kept for measuring bias are not re-used for other purposes.',
    ],
    openQuestions: [
      'GDPR Art. 9 was not read for this control, so which Art. 9(2) condition fits each exercise is for the reviewer.',
      'Art. 4a(2) is permissive: the control applies only when an organisation chooses to process such data for bias measurement.',
    ],
  }),

  rights(15, {
    title: 'Identified data biases met with appropriate detection, prevention and mitigation measures',
    objective:
      'The provider of a high-risk AI system takes appropriate measures to detect, prevent and mitigate the possible biases identified in examining its training, validation and testing data sets (Art. 10(2)(g)).',
    failureModes: [
      'The examination finds a skew, for example under-representation of a group, and the ticket is closed as accepted with no recorded reason.',
      'The data is rebalanced but the results by group are never measured again, so the effect on outcomes is unknown.',
      'Mitigation is applied once for the first model version and not repeated when the data or the model change.',
    ],
    scope:
      'Providers of high-risk AI systems. Examining the data is AIGE-CTL-DATA-008 and this control starts where it ends; the fairness plan is control 012. Art. 10(6) limits the data rules to testing data sets for systems not trained on data.',
    enforcementPoints: ['pre_merge', 'periodic'],
    verification: [
      v('inspect', 'An auditor compares the findings register with the data examination records.'),
      v('test', 'Re-run the named fairness test on the current build and compare with the recorded result after mitigation.'),
    ],
    evidence: [
      {
        artefact: 'Bias findings register (finding, group affected, decision: mitigate, accept with a reason, or not applicable), the mitigation applied, and the results before and after for the same metric',
        layer: 3,
      },
    ],
    family: 'fairness',
    secondaryFamilies: ['evaluation-and-testing', 'data-and-privacy'],
    appliesTo: ['provider'],
    derivedFrom: origin(ART_10),
    mappings: { obligations: [ART10], nistAiRmf: ['MEASURE 2.11'] },
    references: [ART_10, ART_9, NIST_RMF],
    implementationNotes: [
      'Recording for each finding whether it was mitigated, accepted with a reason or found not applicable, and re-testing a measure against thresholds set in advance, are this profile\'s practice, not duties of Art. 10(2)(g); the re-test follows Art. 9(6) and 9(8) by analogy.',
      'The basis to process special categories of personal data for bias detection moved from Art. 10(5), now deleted, to Art. 4a; control 014 and AIGE-CTL-DATA-007 hold its conditions.',
      'NIST AI RMF 1.0 MEASURE 2.11 asks for fairness and bias to be evaluated and the results documented, which corroborates the record.',
    ],
    openQuestions: [
      'Art. 10(2)(g) asks for appropriate measures, not a stated outcome, so acceptance with a recorded reason must be allowed.',
      'The decision record and the re-test are not worded in Art. 10(2)(g), and a reviewer may judge them stricter than the text.',
    ],
  }),
];
