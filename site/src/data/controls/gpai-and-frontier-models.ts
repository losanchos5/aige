// controls/gpai-and-frontier-models.ts: the GPAI and Frontier Models Control
// Profile, v0.1 (draft). Twenty-four reference controls, AIGE-CTL-GPAI-001 to
// 024, for providers of general-purpose AI models: model documentation,
// copyright, and, for models with systemic risk only, the Safety and Security
// chapter of the Code (framework, risk identification and analysis, acceptance,
// mitigations, security, reports, responsibility, incidents, public summaries),
// and two duties of Arts. 53 and 54 the Code does not cover (the public summary
// of training content, 023, and the authorised representative, 024).
//
// Each control is `derived` from a primary source and nothing else:
//
//   derivedFrom -> kind `source`, pointing at the control's own references: the
//                  chapter PDF of the Commission's General-Purpose AI Code of
//                  Practice and/or the AI Act article or annex (read in the official
//                  consolidated text as at 27 July 2026, from the EU Publications
//                  Office)
//   objective, failureModes, scope, verification, evidence, openQuestions
//               -> the candidate sheet of task 4.1 (handoffs/controls-taxonomy/
//                  phase1-gpai-candidates.md), written in this site's own words;
//                  the Code is the Commission's text, so no passage is copied
//   mappings    -> the measures of ../gpai-code.ts the control restates, and the
//                  obligation rows of ../frameworks.ts for Arts. 53, 54 and 55 and
//                  the Code chapters; nothing the sheet does not support
//   references  -> the Code chapter, the Act article, and, where the sheet lists
//                  them as corroboration, the Anthropic, OpenAI and Google
//                  DeepMind frameworks and METR's comparison: additional
//                  references that show practice, never an origin
//
// Order is deliberate and permanent once published: transparency and
// documentation (001 to 002), copyright (003 to 006), then the Safety and
// Security chapter in the Code's own commitment order (007 to 022), then the two
// controls added after review (023 to 024).
//
// Safety and Security controls concern providers of models with systemic risk
// only; each says so in its scope. The Code is voluntary: following it is a way
// to show compliance with Arts. 53 and 55, not a presumption of conformity.
// This site has no affiliation with the Commission or the Code's signatories.
//
// Layer (../stack.ts): the layer of the evidence artefact the control leaves.
// 1 for the policies and frameworks the provider writes down, 2 for the model
// documentation, 3 for evaluation results, 4 for the security mitigations in
// operation, 5 for the registers and reports kept as evidence.
//
// Draft control specifications, open for technical review; illustrative, not a
// claim of conformity, not legal advice. Types and rules: ./index.ts.
import type { Control, ControlMappings, ControlProfile, ControlVerification, ObservationExample } from './index';
import type { Source } from '../../lib/sources';
import { GPAI_CHAPTERS, GPAI_CODE_AS_OF } from '../gpai-code';

const PROFILE = 'gpai-and-frontier-models';

export const gpaiAndFrontierModelsProfile: ControlProfile = {
  slug: PROFILE,
  title: 'GPAI and Frontier Models Control Profile',
  shortTitle: 'GPAI and frontier models',
  version: '0.1',
  status: 'draft',
  reviewerStatus: 'open',
  summary:
    'Reference controls for providers of general-purpose AI models: model documentation, copyright, and, for models with systemic risk, the safety and security duties of the Commission\'s Code of Practice. Every control is a draft derived from a primary source (the Code or an AI Act article), open for technical review.',
  scope:
    'Providers of general-purpose AI models placed on the Union market. The Transparency and Copyright controls address every such provider; the Safety and Security controls concern providers of models with systemic risk only. Deployers and providers of AI systems are covered by the other profiles.',
  published: '2026-11-28',
  updated: '2026-11-28',
  authors: ['jorge-garcia-aibar'],
  reviewers: [],
  changelog: [
    {
      version: '0.1',
      date: '2026-11-28',
      note: 'First draft: 24 controls derived from the Transparency, Copyright and Safety and Security chapters of the General-Purpose AI Code of Practice and from AI Act Arts. 53, 54 and 55, each read in the primary text; open for technical review.',
    },
  ],
  issueTemplate: 'control-review.yml',
};

/** No control of this profile is specified yet, so it has no example observations. */
export const observationExamples: readonly ObservationExample[] = [];

// ---------------------------------------------------------------------------
// References. Primary texts first; the lab frameworks and METR only as
// corroboration of practice.

const READ = GPAI_CODE_AS_OF;

/** A chapter of the Code, read in its PDF; the PDFs carry no version or date of their own, so the date is the reading date. */
const codeChapter = (chapter: keyof typeof GPAI_CHAPTERS, gloss: string): Source => ({
  title: `General-Purpose AI Code of Practice, ${GPAI_CHAPTERS[chapter].name} chapter`,
  gloss: `${gloss}; the date is the day the chapter PDF was read`,
  publisher: 'European Commission',
  date: READ,
  url: GPAI_CHAPTERS[chapter].url,
  verified: 'primary',
});

const CODE_T = codeChapter('T', 'documentation measures 1.1 to 1.3; the Model Documentation Form that measure 1.1 refers to is a separate document on the Code page of the Commission (read there, not in the PDF text)');
const CODE_C = codeChapter('C', 'copyright policy, measures 1.1 to 1.5');
const CODE_S = codeChapter('S', 'commitments 1 to 10, glossary and appendices 1 to 4');

/** An AI Act provision, in the consolidated text of 2026-07-27 (Publications Office of the EU, EUR-Lex), the form the other profiles cite. */
export const actText = (fragment: string, title: string, gloss: string): Source => ({
  title: `Regulation (EU) 2024/1689 (AI Act), consolidated text of 2026-07-27, ${title}`,
  gloss,
  publisher: 'Publications Office of the EU (EUR-Lex)',
  date: '2026-07-27',
  url: `https://eur-lex.europa.eu/eli/reg/2024/1689/2026-07-27/eng#${fragment}`,
  verified: 'primary',
});

const ART_3 = actText('art_3', 'Art. 3', 'definitions; point (49) defines a serious incident for an AI system');
const ART_53 = actText('art_53', 'Art. 53', 'obligations of providers of general-purpose AI models');
const ART_54 = actText('art_54', 'Art. 54', 'authorised representatives of providers of general-purpose AI models');
const ART_55 = actText('art_55', 'Art. 55', 'obligations of providers of general-purpose AI models with systemic risk');
const ANNEX_XI = actText('anx_XI', 'Annex XI', 'technical documentation of general-purpose AI models: Section 1 for all providers; Section 2 for models with systemic risk, whose point 1 is the description of evaluation strategies and results');
const ANNEX_XII = actText('anx_XII', 'Annex XII', 'information for providers of AI systems that integrate the model');

const CORROBORATION = 'cited as corroborating practice, not as an origin of the control';

const RSP: Source = {
  title: 'Anthropic Responsible Scaling Policy, v3.4',
  gloss: `effective 2026-07-08; ${CORROBORATION}`,
  publisher: 'Anthropic',
  date: '2026-07-08',
  url: 'https://assets.claude.com/0bacdc8440ea96e62a8766d99ebe1d4eea6d5f3a.pdf',
  verified: 'primary',
};

const PF: Source = {
  title: 'OpenAI Preparedness Framework, v2',
  gloss: CORROBORATION,
  publisher: 'OpenAI',
  date: '2025-04-15',
  url: 'https://cdn.openai.com/pdf/18a02b5d-6b67-4cec-ab64-68cdfbddebcd/preparedness-framework-v2.pdf',
  verified: 'primary',
};

const FSF: Source = {
  title: 'Frontier Safety Framework, v3.1',
  gloss: CORROBORATION,
  publisher: 'Google DeepMind',
  date: '2026-04-17',
  url: 'https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/strengthening-our-frontier-safety-framework/frontier-safety-framework_3-1.pdf',
  verified: 'primary',
};

const METR: Source = {
  title: 'Common Elements of Frontier AI Safety Policies',
  gloss: `a descriptive comparison of published policies, not prescriptive; ${CORROBORATION}`,
  publisher: 'METR',
  date: '2025-12',
  url: 'https://metr.org/common-elements.pdf',
  verified: 'primary',
};

// ---------------------------------------------------------------------------
// Controls

/** Everything but what every control of this profile shares. */
type Fields = Omit<
  Control,
  'id' | 'profile' | 'version' | 'status' | 'reviewerStatus' | 'depth' | 'seeds' | 'patterns' | 'layer' | 'mappingsReviewed' | 'mappings' | 'appliesTo' | 'implementationNotes' | 'failureResponse'
> & {
  mappings: { obligations: readonly string[]; gpaiCode: readonly string[] };
  implementationNotes?: readonly string[];
  failureResponse?: Control['failureResponse'];
};

const RESPONSE_TO_SPECIFY = {
  effect: 'alert',
  text: 'To be specified: the source material states no failure response for this control.',
} as const;

function gpai(n: number, fields: Fields): Control {
  const { mappings, implementationNotes, failureResponse, ...rest } = fields;
  if (rest.evidence.length === 0) throw new Error(`AIGE-CTL-GPAI-${String(n).padStart(3, '0')}: no evidence artefact`);
  const full: ControlMappings = { obligations: mappings.obligations, iso42001: [], nistAiRmf: [], owasp: [], gpaiCode: mappings.gpaiCode };
  return {
    id: `AIGE-CTL-GPAI-${String(n).padStart(3, '0')}`,
    profile: PROFILE,
    version: gpaiAndFrontierModelsProfile.version,
    status: 'draft',
    reviewerStatus: 'open',
    depth: 'derived',
    seeds: [],
    patterns: [],
    layer: rest.evidence[0].layer,
    appliesTo: ['gpai-provider'],
    mappingsReviewed: READ,
    implementationNotes: implementationNotes ?? [],
    failureResponse: failureResponse ?? RESPONSE_TO_SPECIFY,
    ...rest,
    mappings: full,
  };
}

const origin = (...sources: Source[]) => sources.map((s) => ({ kind: 'source' as const, ref: s.url }));
const v = (kind: ControlVerification['kind'], text: string): ControlVerification => ({ kind, text });

const ART53 = 'AIGE-OBL-EUAIA-ART53';
const ART54 = 'AIGE-OBL-EUAIA-ART54';
const ART53C = 'AIGE-OBL-EUAIA-ART53-1C';
const ART55 = 'AIGE-OBL-EUAIA-ART55';
const CODE_TRANSPARENCY = 'AIGE-OBL-GPAICOP-TRANSPARENCY';
const CODE_COPYRIGHT = 'AIGE-OBL-GPAICOP-COPYRIGHT';
const CODE_SAFETY = 'AIGE-OBL-GPAICOP-SAFETY';
const CODE_INCIDENTS = 'AIGE-OBL-GPAICOP-SAFETY-C9';
const CODE_APP1 = 'AIGE-OBL-GPAICOP-SAFETY-APP1';

const SYSTEMIC = 'Applies only to providers of general-purpose AI models with systemic risk.';

export const gpaiAndFrontierModelsControls: readonly Control[] = [
  // ----- Transparency and documentation -----------------------------------
  gpai(1, {
    title: 'Model documentation kept current, intact and retained',
    objective:
      'For every model placed on the market the provider has documented at least the information the Model Documentation Form lists, which covers Annex XI Section 1 and Annex XII, updates it when the model changes, keeps earlier versions until ten years after market placement and protects it from unintended alteration, so it can serve as evidence.',
    failureModes: [
      'Items the Form lists are missing from the documentation when the model is placed on the market.',
      'Documentation exists for the first release but is not revised for an updated version of the same model.',
      'Earlier versions are overwritten or deleted before the end of the ten-year period.',
      'The documentation can be edited without a trace, so it cannot serve as evidence of compliance.',
    ],
    scope:
      'Providers of general-purpose AI models, for each model version placed on the Union market. The Art. 53(2) exemption for certain open-source models is not examined here; it does not extend to models with systemic risk. Overlap: AIGE-CTL-ASSURE-004 (a common signed evidence record) and AIGE-CTL-ASSURE-008 (evidence retention as code) can carry the integrity and retention of these documents; this control sets what the documentation must contain and how long earlier versions stay.',
    enforcementPoints: ['deploy', 'periodic'],
    verification: [
      v('inspect', 'An auditor or the AI Office asks for the document set of a model and its earlier versions and compares each with the sections of the Model Documentation Form (General information; Model properties; Methods of distribution and licences; Use; Training process; Information on the data used; Computational resources; Energy consumption), and the Form\'s version number and last-updated date with the change history of the model.'),
      v('attest', 'An integrity record, such as hashes or an access log, shows the documents were not altered.'),
    ],
    evidence: [{ artefact: 'Model documentation for each model version (the completed Form or an equivalent), with version history and a retention record', layer: 2 }],
    family: 'documentation-and-evidence',
    secondaryFamilies: ['lifecycle-and-change'],
    derivedFrom: origin(CODE_T, ART_53),
    mappings: { obligations: [ART53, CODE_TRANSPARENCY], gpaiCode: ['T1.1', 'T1.3'] },
    references: [CODE_T, ART_53, ANNEX_XI, ANNEX_XII],
    openQuestions: [
      'What counts as a relevant change that triggers an update is not defined.',
      'The Code encourages established protocols and technical standards for integrity but does not say how integrity is to be shown.',
    ],
  }),

  gpai(2, {
    title: 'Model information available to the AI Office and downstream providers',
    objective:
      'Downstream providers receive the Form fields marked for them without having to ask, can ask for more and get it within 14 days; the AI Office, acting on its own or for national competent authorities, gets the items it requests within the period its request sets; and the provider publishes how to ask.',
    failureModes: [
      'No public contact route exists, so a downstream provider or the AI Office cannot find how to request information.',
      'Fields marked for downstream providers are held back until a provider asks.',
      'A request from the AI Office is answered after the period it set, or with an outdated version of the documentation.',
      'Additional information requested by a downstream provider is sent after 14 days with no exceptional circumstance recorded.',
    ],
    scope:
      'Providers of general-purpose AI models. Items meant for the AI Office or national competent authorities are given only on a request from the AI Office, made on its own or at the request of a national authority, which states its legal basis and purpose. What the provider must do to meet the confidentiality safeguards the Code cites is not specified.',
    enforcementPoints: ['periodic'],
    verification: [
      v('observe', 'The public page exists and names a route for the AI Office and one for downstream providers.'),
      v('inspect', 'The Form fields marked for downstream providers were delivered to a downstream provider with no request made.'),
      v('test', 'A downstream provider files a request for further information and the answer date is checked against the 14-day limit.'),
      v('inspect', 'The request log is read for receipt dates and for answer dates against the period each AI Office request set.'),
    ],
    evidence: [{ artefact: 'Public contact notice; the Form fields marked for downstream providers (DP), as provided, with dates; request log with receipt and answer dates', layer: 2 }],
    family: 'transparency',
    derivedFrom: origin(CODE_T, ART_53),
    mappings: { obligations: [ART53, CODE_TRANSPARENCY], gpaiCode: ['T1.2'] },
    references: [CODE_T, ART_53, ANNEX_XII],
    openQuestions: [
      'What is an exceptional circumstance for the 14-day limit is not defined.',
      'How a provider shows that further information requested is necessary for a downstream provider to understand the model is left to the provider.',
      'The confidentiality safeguards cited (Arts. 53(7) and 78) are named without saying what a provider must do to meet them.',
    ],
  }),

  // ----- Copyright ---------------------------------------------------------
  gpai(3, {
    title: 'One copyright policy with a named owner',
    objective:
      'A single, current copyright policy exists for each model placed on the Union market, with responsibilities assigned inside the organisation for implementing and overseeing it, and the policy is implemented.',
    failureModes: [
      'The policy is spread across several documents, so no single text states what the provider commits to.',
      'Nobody is named as owner, so crawling and output measures drift.',
      'The policy was written once and is not kept up to date.',
    ],
    scope:
      'Providers of general-purpose AI models placed on the Union market. The provider stays responsible for checking the Code measures against Member State law.',
    enforcementPoints: ['deploy', 'periodic'],
    verification: [
      v('inspect', 'Read the policy against the Code\'s copyright measures 1.2 to 1.5 and check each is present.'),
      v('attest', 'The named owner is recorded and has accepted the responsibility.'),
    ],
    evidence: [{ artefact: 'The copyright policy document with version and date, and the record of assigned responsibilities', layer: 1 }],
    family: 'governance',
    secondaryFamilies: ['data-and-privacy'],
    derivedFrom: origin(CODE_C, ART_53),
    mappings: { obligations: [ART53C, CODE_COPYRIGHT], gpaiCode: ['C1.1'] },
    references: [CODE_C, ART_53],
    openQuestions: [
      'The Code only encourages a public summary of the policy, so whether the policy is public is open.',
      'No review cycle is stated.',
      'How a provider evidences its check of the measures against Member State law is not specified.',
    ],
  }),

  gpai(4, {
    title: 'Web crawling that respects access controls and rights reservations',
    objective:
      'Training data collected by web crawlers excludes content behind circumvented technical protections, websites recognised as persistently infringing in the Union and the European Economic Area, and content whose rights are reserved in machine-readable form, and rightsholders can learn how the crawlers behave.',
    failureModes: [
      'A crawler fetches paywalled or access-restricted pages by getting round the restriction.',
      'Websites that courts or public authorities in the Union have recognised as persistently infringing stay in the crawl.',
      'The crawler ignores robots.txt or another recognised machine-readable reservation.',
      'The provider publishes no description of its crawlers, so affected rightsholders cannot see which user agent to address.',
    ],
    scope:
      'Providers of general-purpose AI models that collect training data with their own web crawlers. The Code leaves content crawled by third parties to general copyright law and adds no crawler duty for it.',
    enforcementPoints: ['runtime', 'periodic'],
    verification: [
      v('test', 'Set a robots.txt disallow and a paywall on a test site and check the crawler behaviour in that site\'s logs.'),
      v('observe', 'The public information page about the crawlers and its change feed exist.'),
      v('inspect', 'The crawl configuration is read against the exclusion list applied.'),
    ],
    evidence: [{ artefact: 'Crawler specification with its robots.txt handling, the exclusion list applied, and the public crawler information page with its update feed', layer: 1 }],
    family: 'data-and-privacy',
    secondaryFamilies: ['transparency'],
    derivedFrom: origin(CODE_C, ART_53),
    mappings: { obligations: [ART53C, CODE_COPYRIGHT], gpaiCode: ['C1.2', 'C1.3'] },
    references: [CODE_C, ART_53],
    openQuestions: [
      'Which other machine-readable protocols qualify is left to an EU-level process the Code anticipates.',
      'How to evidence compliance for data crawled by third parties is not specified.',
      'The Code says an EU list of infringing websites will be made public; whether it exists was not checked.',
      'AIGE-CTL-DATA-003 holds the per-source rights ledger; this control concerns crawler behaviour and public information, not the ledger.',
    ],
  }),

  gpai(5, {
    title: 'Safeguards and use terms against infringing outputs',
    objective:
      'The model, whether built into the provider\'s own system or supplied to others, is kept from reproducing protected training content in an infringing way, through technical safeguards fitted to the risk and through terms that forbid infringing use.',
    failureModes: [
      'No output-side safeguard exists and the model reproduces memorised protected text on request.',
      'The acceptable use policy does not prohibit infringing use.',
      'The safeguard is applied only in the provider\'s own product, not in the model as supplied to others.',
    ],
    scope:
      'Providers of general-purpose AI models, whether or not they integrate the model into their own AI system. For open-source releases the prohibition is carried in the documentation notice.',
    enforcementPoints: ['deploy', 'runtime'],
    verification: [
      v('test', 'Prompt for verbatim reproduction of known protected training content, with and without the provider\'s own application layer.'),
      v('inspect', 'The terms of use or acceptable use policy are read for a prohibition of infringing use.'),
    ],
    evidence: [{ artefact: 'Description of the safeguards and their test results; the acceptable use policy or terms clause', layer: 3 }],
    family: 'risk-and-impact',
    secondaryFamilies: ['literacy-and-use-policy'],
    derivedFrom: origin(CODE_C),
    mappings: { obligations: [ART53C, CODE_COPYRIGHT], gpaiCode: ['C1.4'] },
    references: [CODE_C, ART_53],
    openQuestions: [
      'Appropriate and proportionate safeguards are not defined, and the Code gives no test method or threshold.',
      'The text of Art. 53(1)(c) read for this profile speaks of a copyright policy and of rights reservations, not of output safeguards; this measure is a Code commitment toward the policy obligation, not a quoted Act duty.',
    ],
  }),

  gpai(6, {
    title: 'Rightsholder contact point and complaint handling',
    objective:
      'Rightsholders affected by the model, and those who act for them, can reach the provider by an electronic route that is easy to find and can lodge complaints electronically; the provider handles each complaint with care, fairly and in good time.',
    failureModes: [
      'The contact point exists but cannot be discovered.',
      'Complaints are received and never answered.',
      'Complaints are dismissed without a recorded reason; the Code allows dismissal only when a complaint is manifestly unfounded or repeats one already answered for the same rightsholder.',
    ],
    scope:
      'Providers of general-purpose AI models, toward rightsholders and their authorised representatives affected by the model\'s training or outputs.',
    enforcementPoints: ['periodic'],
    verification: [
      v('test', 'A rightsholder files a sufficiently substantiated test complaint and observes the response.'),
      v('inspect', 'The complaint register is read for receipt date, outcome and answer date.'),
    ],
    evidence: [{ artefact: 'Public contact notice; complaint register with receipt date, outcome and answer date', layer: 5 }],
    family: 'rights-and-redress',
    secondaryFamilies: ['governance'],
    derivedFrom: origin(CODE_C),
    mappings: { obligations: [ART53C, CODE_COPYRIGHT], gpaiCode: ['C1.5'] },
    references: [CODE_C, ART_53],
    openQuestions: [
      'What reasonable time means is not defined.',
      'What makes a complaint sufficiently precise and adequately substantiated is not defined.',
      'Whether collective management organisations can file for many works is only implied by the wording on authorised representatives.',
      'The family rights and redress is defined for people affected by an AI system\'s decisions; rightsholders as complainants are an extension of it, not its core case.',
    ],
  }),

  // ----- Safety and security (systemic-risk models only) -------------------
  gpai(7, {
    title: 'Safety and Security Framework confirmed and notified',
    objective:
      'Before the model is placed on the market the provider has a confirmed Framework that states its systemic-risk processes, acceptance criteria, mitigations per tier, responsibility allocation and update process, and has given the AI Office unredacted access to it.',
    failureModes: [
      'The Framework is written but not confirmed through the provider\'s own approval procedure before market placement.',
      'It omits required contents: trigger points, acceptance criteria with tiers, timeline estimates, responsibility allocation or the update process.',
      'The Framework is confirmed later than the Code allows, counted from the Art. 52(1) notification or from the market placement date.',
      'The AI Office receives a redacted copy, or is notified later than five business days after confirmation.',
    ],
    scope: `${SYSTEMIC} The Code has the Framework confirmed no later than two weeks before the model is placed on the market and no later than four weeks after the provider notified the Commission under Art. 52(1).`,
    enforcementPoints: ['deploy'],
    verification: [
      v('inspect', 'Check the Framework against the content list of measure 1.1 and the approval record against the provider\'s governance procedure.'),
      v('attest', 'The notification receipt from the AI Office.'),
    ],
    evidence: [{ artefact: 'The versioned Framework, the approval record that confirmed it, and the notification to the AI Office with its date', layer: 1 }],
    family: 'gpai-and-frontier',
    secondaryFamilies: ['governance'],
    derivedFrom: origin(CODE_S, ART_55),
    mappings: { obligations: [ART55, CODE_SAFETY], gpaiCode: ['S1.1', 'S1.4'] },
    references: [CODE_S, ART_55, FSF, PF, RSP, METR],
    openQuestions: [
      'State of the art is defined only in the Code\'s glossary, as the forefront of research, governance and technology that goes beyond best practice.',
      'Which governance approvals are required is left to the provider.',
    ],
  }),

  gpai(8, {
    title: 'Framework implemented, assessed and updated',
    objective:
      'Along the model lifecycle the provider runs the processes its Framework describes: lighter evaluations at trigger points it defines, and a full systemic risk assessment and mitigation process at least before market placement and whenever the grounds for a Model Report update arise. At least every 12 months, and sooner on reasonable grounds, it assesses whether the Framework is adequate and was followed, updates it without undue delay, and records a changelog with version number and date.',
    failureModes: [
      'Only the full pre-market assessment is ever run: no lighter evaluation takes place at the trigger points the Framework names.',
      'No assessment is run at 12 months and none is triggered by a material change in how models are developed.',
      'Instances of non-adherence since the last assessment are not recorded or have no remediation plan.',
      'The Framework is edited with no changelog, version or date.',
    ],
    scope: `${SYSTEMIC} The lighter evaluations need not follow Appendix 3 and run at trigger points the provider chooses.`,
    enforcementPoints: ['periodic'],
    verification: [
      v('inspect', 'The assessment is dated within 12 months of market placement and of the previous assessment, and changelog entries match the differences between versions.'),
      v('test', 'Actual practice, for example the evaluation triggers in the record, is compared with the Framework text.'),
    ],
    evidence: [{ artefact: 'The records of lighter evaluations at trigger points, the Framework assessment (adequacy part and adherence part) and the updated Framework with its changelog', layer: 5 }],
    family: 'governance',
    secondaryFamilies: ['lifecycle-and-change', 'documentation-and-evidence'],
    derivedFrom: origin(CODE_S, ART_55),
    mappings: { obligations: [ART55, CODE_SAFETY], gpaiCode: ['S1.2', 'S1.3'] },
    references: [CODE_S, ART_55, FSF, PF, RSP, METR],
    openQuestions: [
      'What makes grounds reasonable is described only by examples.',
      'Who inside the provider performs the assessment is not specified.',
      'The trigger points are the provider\'s own choice.',
    ],
  }),

  gpai(9, {
    title: 'Systemic risk identification and scenarios',
    objective:
      'The provider follows a structured process to list, characterise and confirm the systemic risks of each model, always including the four risks the Code specifies, and builds scenarios for each identified risk.',
    failureModes: [
      'One of the four specified risks (chemical, biological, radiological and nuclear; loss of control; cyber offence; harmful manipulation) is absent from the identification record without a documented reason.',
      'Identification ignores post-market monitoring or incident information that measure 2.1 requires to be taken into account.',
      'No scenarios exist, so later evaluations have no stated pathway to test.',
    ],
    scope: SYSTEMIC,
    enforcementPoints: ['deploy', 'periodic'],
    verification: [
      v('inspect', 'The record covers the risk types of Appendix 1.1 and all of Appendix 1.4, and scenarios exist for each identified risk.'),
      v('test', 'A sample of public incidents or monitoring findings is traced into the record.'),
    ],
    evidence: [{ artefact: 'The risk identification record, listing risks with their nature and sources, and the scenario set', layer: 1 }],
    family: 'risk-and-impact',
    secondaryFamilies: ['gpai-and-frontier'],
    derivedFrom: origin(CODE_S, ART_55),
    mappings: { obligations: [ART55, CODE_SAFETY, CODE_APP1], gpaiCode: ['S2.1', 'S2.2'] },
    references: [CODE_S, ART_55, FSF, PF, METR],
    openQuestions: [
      'The number and level of detail of scenarios is left to the provider.',
      'Whether a risk found irrelevant to a given model can be ruled out, and how that is evidenced, is not stated.',
    ],
  }),

  gpai(10, {
    title: 'Systemic risk modelling and estimation',
    objective:
      'For each identified systemic risk the provider gathers model-independent information, models the pathways with at least state-of-the-art methods, and states an estimate of probability and severity of harm in a stated format.',
    failureModes: [
      'Estimates are given only as unexplained labels with no link to scenarios or evaluation results.',
      'Modelling does not build on the scenarios of measure 2.2.',
      'No model-independent information, such as literature, incident data or forecasts, is recorded as an input.',
    ],
    scope: SYSTEMIC,
    enforcementPoints: ['deploy'],
    verification: [
      v('inspect', 'Each estimate traces to a scenario, to evaluation results and to the information gathered.'),
      v('test', 'An independent party re-estimates one risk from the same inputs and compares the result.'),
    ],
    evidence: [{ artefact: 'The risk modelling description and the risk estimates, as they appear in the Model Report', layer: 3 }],
    family: 'risk-and-impact',
    secondaryFamilies: ['gpai-and-frontier'],
    derivedFrom: origin(CODE_S, ART_55),
    mappings: { obligations: [ART55, CODE_SAFETY], gpaiCode: ['S3.1', 'S3.3', 'S3.4'] },
    references: [CODE_S, ART_55, FSF, PF, METR],
    openQuestions: [
      'No scale, method or threshold is prescribed, and at least state of the art is not defined in operational terms.',
      'How much model-independent information is appropriate is left open.',
    ],
  }),

  gpai(11, {
    title: 'Systemic risk acceptance criteria, tiers and safety margin',
    objective:
      'The provider has defined in the Framework measurable tiers or other criteria for deciding whether each identified risk and the overall risk are acceptable, applies them with a safety margin, and justifies why they ensure acceptability.',
    failureModes: [
      'Tiers are defined but not measurable, so a model result cannot be mapped to a tier.',
      'Every tier is already reached by the model; the Code requires at least one tier that is not.',
      'The determination applies the criteria with no safety margin for under-elicitation or for mitigations being circumvented.',
    ],
    scope: SYSTEMIC,
    enforcementPoints: ['deploy'],
    verification: [
      v('inspect', 'Tiers, their measurability, an unreached tier and the written justification are checked in the Framework.'),
      v('test', 'The criteria are applied to the published evaluation results to see whether the stated determination follows.'),
    ],
    evidence: [{ artefact: 'The acceptance criteria and tiers section of the Framework, and the acceptance determination with the safety margin used', layer: 1 }],
    family: 'gpai-and-frontier',
    secondaryFamilies: ['risk-and-impact'],
    derivedFrom: origin(CODE_S, ART_55),
    mappings: { obligations: [ART55, CODE_SAFETY], gpaiCode: ['S4.1'] },
    references: [CODE_S, ART_55, METR, FSF, PF],
    openQuestions: [
      'No tier values or margin size are specified.',
      'Other appropriate acceptance criteria are allowed for risks other than the specified ones without further definition.',
      'How the overall systemic risk is aggregated is not stated.',
      'AIGE-CTL-ASSURE-002 gates a release on an evaluation threshold; this control concerns tiers for systemic risk, not a pipeline gate.',
    ],
  }),

  gpai(12, {
    title: 'Proceed, restrict, withdraw or recall on the acceptance decision',
    objective:
      'Development, market placement or use of the model continues only while its systemic risk is determined acceptable; when it is not, or is foreseeably about to stop being so, the provider adds mitigations and, as necessary, restricts, withdraws or recalls the model, and runs the assessment again before proceeding.',
    failureModes: [
      'A model is released although its determination was not acceptable, or no determination was made.',
      'A determination that acceptability is foreseeably about to be lost produces no action.',
      'After mitigations are added, no new round of identification, analysis and acceptance is done.',
    ],
    scope: `${SYSTEMIC} Recall of a model released with open weights is not addressed by the Code.`,
    enforcementPoints: ['deploy'],
    verification: [
      v('inspect', 'For each release, a prior positive determination exists.'),
      v('observe', 'Availability of the model changes after a negative determination.'),
      v('test', 'A drill of a pause or withdrawal, where the provider runs one; the Code itself does not require a drill.'),
    ],
    evidence: [{ artefact: 'The acceptance determination record and the decision record, plus records of any restriction, withdrawal or recall', layer: 5 }],
    failureResponse: {
      effect: 'deny',
      text: 'The model is not developed further, placed on the market or used until a new determination finds the risk acceptable. Meanwhile the provider adds mitigations and, as necessary, restricts availability or withdraws or recalls the model, then repeats identification, analysis and acceptance.',
    },
    family: 'incidents-and-shutdown',
    secondaryFamilies: ['lifecycle-and-change', 'gpai-and-frontier'],
    derivedFrom: origin(CODE_S, ART_55),
    mappings: { obligations: [ART55, CODE_SAFETY], gpaiCode: ['S4.2'] },
    references: [CODE_S, ART_55, METR, PF, RSP],
    openQuestions: [
      'Who has authority to decide is addressed only through the Framework\'s provision for external input and Commitment 8.',
      'No trigger for pausing training is stated beyond the word development.',
      'AIGE-CTL-DEPLOY-012, AIGE-CTL-AGENT-011 and AIGE-CTL-EVAL-006 cover deactivation, kill switches and stop conditions for deployers, agents and evaluation runs; none restates this model-level decision.',
    ],
  }),

  gpai(13, {
    title: 'Model evaluations with open-ended testing and adequate elicitation',
    objective:
      'The evaluations behind the acceptance determination use state-of-the-art methods, open-ended testing, internal and external validity and reproducibility, and state-of-the-art elicitation that keeps under-elicitation as low as possible, matches realistic misuse actors and the expected use context, and guards against the model hiding capability.',
    failureModes: [
      'Evaluation results are reported with no description of how the model was elicited, so under-elicitation cannot be ruled out.',
      'A result comes from an environment with a software bug or with refusals that artificially lowered the capability estimate.',
      'No samples of evaluation inputs and outputs are provided, so the result cannot be independently interpreted.',
    ],
    scope: `${SYSTEMIC} The environment and validity checks of an evaluation run are the subject of the Evaluation Environment profile; this control adds elicitation depth, open-ended testing and sampling.`,
    enforcementPoints: ['deploy'],
    verification: [
      v('inspect', 'The elicitation description is read against Appendix 3.2, and the samples against the reported scores.'),
      v('test', 'An independent re-run with stronger elicitation shows whether scores rise materially.'),
      v('attest', 'A record of the evaluation harness and its configuration.'),
    ],
    evidence: [{ artefact: 'The evaluation methodology and results as given in the Model Report, the detailed evaluation description kept for the AI Office, and the sampled inputs and outputs', layer: 3 }],
    family: 'evaluation-and-testing',
    secondaryFamilies: ['gpai-and-frontier'],
    derivedFrom: origin(CODE_S, ART_55, ANNEX_XI),
    mappings: { obligations: [ART55, CODE_SAFETY], gpaiCode: ['S3.2', 'S7.3', 'S10.1'] },
    references: [CODE_S, ART_55, ANNEX_XI, PF, FSF, METR],
    openQuestions: [
      'State-of-the-art elicitation has no defined bar.',
      'How external validity is demonstrated is only exemplified in the glossary.',
      'No minimum evaluation set per risk is given.',
      'AIGE-CTL-EVAL-008, AIGE-CTL-EVAL-009 and AIGE-CTL-ASSURE-001 cover harness attestation, validity checks and a frozen test plan.',
    ],
  }),

  gpai(14, {
    title: 'Independent external model evaluation, qualified and resourced',
    objective:
      'Unless a stated exception applies, adequately qualified independent external evaluators run model evaluations within the full assessment, with adequate access, information, time and other resources; where none took part, the provider records why.',
    failureModes: [
      'No external evaluator is engaged and no exception is documented, whether a similarly safe or safer model or a failed appointment despite early search efforts such as a public call.',
      'An evaluator counted as independent is a subsidiary of the provider, depends on it financially, or is not free of its control in reaching conclusions.',
      'The evaluator lacks what the Code requires: domain expertise and evaluation skill, information security protocols, and a commitment to protect confidential information.',
      'The evaluator gets too little access, information or time; the Code\'s own example is at least 20 business days for most risks, stated for evaluation teams in general (Appendix 3.4).',
      'The provider stores or analyses the evaluators\' test inputs and outputs without their express permission.',
    ],
    scope: `${SYSTEMIC} The Code asks for the evaluators\' input to be described in the Model Report\'s account of the decision (Measure 7.2), not for their findings to be acted on, and reports are shared with the AI Office as far as confidentiality obligations allow (Measure 7.4). Access for outside researchers after market placement is AIGE-CTL-GPAI-015.`,
    enforcementPoints: ['deploy'],
    verification: [
      v('inspect', 'Evaluator reports, qualification evidence, the description of access, information and time given, and the public call record are read against Appendix 3.5.'),
      v('inspect', 'Agreements and independence facts are read against the glossary definition of independent external.'),
      v('attest', 'The evaluator confirms the access, information and time it received; the Code lets the provider arrange for evaluators to tell the AI Office directly (Measure 7.3).'),
    ],
    evidence: [{ artefact: 'Evaluator reports (or the justification when none), qualification and independence records, the description of access and resources given to evaluators, and the public call where one was run', layer: 3 }],
    family: 'evaluation-and-testing',
    secondaryFamilies: ['third-party'],
    derivedFrom: origin(CODE_S, ART_55),
    mappings: { obligations: [ART55, CODE_SAFETY], gpaiCode: ['S3.2', 'S7.2', 'S7.3', 'S7.4'] },
    references: [CODE_S, ART_55, PF, RSP, METR],
    openQuestions: [
      'What counts as adequate access, information and time is described by examples, not thresholds.',
      'How to verify freedom from the provider\'s control in practice is left to contractual safeguards and conflict-of-interest policies.',
      'AIGE-CTL-EVAL-001 to 009 concern the evaluation environment, not who evaluates, and are not restated.',
    ],
  }),

  gpai(15, {
    title: 'Post-market external research access and researcher protection',
    objective:
      'After the model is on the market, an adequate number of independent external evaluators, chosen on published criteria, have free access to the most capable version, to its chains of thought where available and to the version with the fewest safety mitigations, and are protected from legal or technical retaliation and from indefinite delay of publication.',
    failureModes: [
      'Researchers get only the safeguarded API, not the least-mitigated version, so mitigation failures cannot be tested after release.',
      'Researchers are selected without published criteria for assessing applications.',
      'The provider revokes access or takes legal action against a researcher for testing or publishing although the researcher stayed within the conditions the Code lists.',
      'The disclosure procedure lets the provider delay or block publication for more than 30 business days with no exceptional justification, such as findings that would materially increase the systemic risk.',
    ],
    scope: `${SYSTEMIC} This is post-market external research access, part of post-market monitoring (Measure 3.5), not the independent evaluation run before market placement (AIGE-CTL-GPAI-014). The access duty does not apply to a similarly safe or safer model. The no-retaliation rule and the 30-business-day publication limit apply to researchers who stay within the conditions the Code lists.`,
    enforcementPoints: ['runtime', 'periodic'],
    verification: [
      v('inspect', 'The published criteria, the versions each selected researcher could use and the disclosure procedure are read against Measure 3.5.'),
      v('observe', 'A researcher publishes within the stated window.'),
      v('attest', 'Researchers confirm that they met no retaliation.'),
    ],
    evidence: [{ artefact: 'Published criteria for assessing applications, the record of which versions each selected researcher could use, the responsible disclosure procedure, and the record of any access withdrawn and why', layer: 1 }],
    family: 'evaluation-and-testing',
    secondaryFamilies: ['third-party', 'governance'],
    derivedFrom: origin(CODE_S, ART_55),
    mappings: { obligations: [ART55, CODE_SAFETY], gpaiCode: ['S3.5'] },
    references: [CODE_S, ART_55, RSP, METR],
    openQuestions: [
      'An adequate number of researchers and adequate free access are not defined.',
      'The Code lets the number of researchers, the selection criteria and the security measures differ for each of the three kinds of access.',
    ],
  }),

  gpai(16, {
    title: 'Safety mitigations robust under adversarial pressure',
    objective:
      'Safety mitigations are appropriate to the model\'s release and distribution strategy, hold up under fine-tuning attacks and jailbreaking, and their effectiveness and limits are evaluated and described.',
    failureModes: [
      'The mitigation is tested only against non-adversarial prompts and fails under a known jailbreak.',
      'Weights are released and the mitigation can be removed by fine-tuning, with no account taken of that in the determination.',
      'The Model Report lists mitigations but not their limitations.',
    ],
    scope: `${SYSTEMIC} The Code\'s examples of mitigations (filtering, monitoring, refusal tuning, staged access) are non-binding.`,
    enforcementPoints: ['deploy', 'runtime'],
    verification: [
      v('test', 'Adversarial campaigns against the mitigated model, including fine-tuning if weights are available.'),
      v('inspect', 'The mitigation description is read against the evaluation record.'),
    ],
    evidence: [{ artefact: 'The description of safety mitigations, how they meet the measure and their limitations, with evaluation results on their effectiveness', layer: 3 }],
    family: 'gpai-and-frontier',
    secondaryFamilies: ['evaluation-and-testing'],
    derivedFrom: origin(CODE_S, ART_55),
    mappings: { obligations: [ART55, CODE_SAFETY], gpaiCode: ['S5.1', 'S3.2', 'S7.3'] },
    references: [CODE_S, ART_55, METR, FSF, PF],
    openQuestions: [
      'Sufficiently robust has no threshold.',
      'How long robustness must hold after release is not stated.',
      'AIGE-CTL-AGENT-007 is a runtime guardrail on agent tool calls and does not restate this model-level control.',
    ],
  }),

  gpai(17, {
    title: 'Security goal and protection of model parameters',
    objective:
      'The provider names the threat actors its security must resist and implements security mitigations (access, copy accounting, encryption, hardened interfaces, insider controls, independent validation) that meet that goal for a model until its parameters are made publicly downloadable or securely deleted.',
    failureModes: [
      'No security goal exists, so there is no yardstick for an adequate level.',
      'Copies of the parameters exist on devices or in locations absent from the registry.',
      'A person or software keeps interface access to the parameters that was never re-authorised in the periodic check the Code describes.',
    ],
    scope: `${SYSTEMIC} The Code exempts a model from its security commitment when some model with publicly downloadable parameters is more capable than it; where a provider departs from a listed mitigation, alternative mitigations that meet the same objective are allowed.`,
    enforcementPoints: ['runtime', 'periodic'],
    verification: [
      v('inspect', 'The registry is compared with an asset scan, and the access list with the authorisations.'),
      v('test', 'A red-team or penetration test of parameter storage and interfaces, which the Code itself lists as a mitigation.'),
      v('attest', 'An independent security review.'),
    ],
    evidence: [{ artefact: 'The security goal, the description of security mitigations and their fit to it with any justified deviations, the registry of parameter locations, access review records and independent review reports', layer: 4 }],
    family: 'ai-security',
    secondaryFamilies: ['gpai-and-frontier'],
    derivedFrom: origin(CODE_S, ART_55),
    mappings: { obligations: [ART55, CODE_SAFETY], gpaiCode: ['S6.1', 'S6.2'] },
    references: [CODE_S, ART_55, METR, FSF],
    openQuestions: [
      'The Code stages the requirement in line with rising capabilities without defining the stages.',
      'Alignment with relevant international standards is named but not specified.',
      'The glossary fixes a threat level for non-state external threats; the Code does not say it is the ceiling.',
      'AIGE-CTL-ASSURE-010 to 012 (artefact signing, formats, AIBOM) and AIGE-CTL-EVAL-002 and 003 (evaluation egress and credentials) are not restated; the sandbox mitigation of Appendix 4.4 is the closest overlap.',
    ],
  }),

  gpai(18, {
    title: 'Safety and Security Model Report before market placement',
    objective:
      'Before placing the model on the market the provider writes a Model Report with the model description, the justification that risks are acceptable (with safety margins and the conditions under which it would no longer hold), the results behind it and external reports, keeps it current, and gives the AI Office access by the stated deadlines.',
    failureModes: [
      'The Model Report does not exist when the model goes on sale and the permitted delay (with an interim report and a good-faith finding by the AI Office) was not used.',
      'A deliberate change that is released has no updated report and no completed full assessment behind it.',
      'A listed update ground, such as a serious incident or near miss involving a similar model, occurs and the report is not revised.',
    ],
    scope: `${SYSTEMIC} The Code gives three exemptions from the six-month update (unchanged capabilities, a more capable model within a month, a similarly safe or safer model) that the provider judges itself.`,
    enforcementPoints: ['deploy', 'periodic'],
    verification: [
      v('inspect', 'The report is checked against the content lists of measures 7.1 to 7.5, and its update history against the model release history.'),
      v('attest', 'The AI Office confirms receipt, which only it can do.'),
    ],
    evidence: [{ artefact: 'The versioned Model Report with changelog, the external reports it links, and the AI Office access notification', layer: 5 }],
    family: 'documentation-and-evidence',
    secondaryFamilies: ['gpai-and-frontier'],
    derivedFrom: origin(CODE_S, ART_55),
    mappings: { obligations: [ART55, CODE_SAFETY], gpaiCode: ['S7.1', 'S7.2', 'S7.3', 'S7.4', 'S7.5', 'S7.6', 'S7.7'] },
    references: [CODE_S, ART_55, RSP, PF, FSF],
    openQuestions: [
      'What is a reasonable amount of time for updates is not defined.',
      'The Code allows redaction toward the AI Office only for national security law reasons; public summaries may be redacted (see AIGE-CTL-GPAI-022).',
      'AIGE-CTL-ASSURE-003 and 004 cover the signed test report per campaign and the common evidence record; this control is the model-level report.',
    ],
  }),

  gpai(19, {
    title: 'Responsibility and resources for systemic risk management',
    objective:
      'Responsibilities for oversight, ownership, support, monitoring and assurance of systemic risk are defined at every organisational level, and management bodies oversee adequate human, financial, information and computational resources. A provider that relies on the presumption of fulfilment in Measure 8.1 also meets its conditions on who oversees and who monitors.',
    failureModes: [
      'Where the provider relies on the presumption of fulfilment in Measure 8.1, no committee of the supervisory function or suitable independent body is assigned to oversee systemic risk management.',
      'Where the provider relies on the presumption of fulfilment in Measure 8.1, the executive member responsible for support and monitoring is also responsible for research or product development.',
      'The evaluation or safety function has no budget or compute allocation that management oversees.',
    ],
    scope: `${SYSTEMIC} The Code gives large providers a presumption of fulfilment and a lighter form for SMEs and small mid-caps, so the real requirement depends on size and structure.`,
    enforcementPoints: ['periodic'],
    verification: [
      v('inspect', 'Charters, the organisation chart and committee minutes are read.'),
      v('attest', 'An assurance provider\'s report, where one is available.'),
    ],
    evidence: [{ artefact: 'The responsibility allocation described in the Framework, governance charters or role assignments, and resource allocation records reviewed by the management body', layer: 1 }],
    family: 'governance',
    secondaryFamilies: ['gpai-and-frontier'],
    derivedFrom: origin(CODE_S, ART_55),
    mappings: { obligations: [ART55, CODE_SAFETY], gpaiCode: ['S8.1', 'S8.2'] },
    references: [CODE_S, ART_55, RSP, FSF, PF, METR],
    openQuestions: [
      'What resource level is appropriate is undefined.',
      'The healthy risk culture measure (8.3) states a general duty and gives only examples of indicators, so no control of this profile tests it and it is left unmapped.',
    ],
  }),

  gpai(20, {
    title: 'Serious incident tracking, documentation and retention',
    objective:
      'The provider keeps track of relevant information about serious incidents before they happen, collects reports from third parties, records the information items the Code lists for each incident including the root cause, investigates causes, and keeps the records for at least five years.',
    failureModes: [
      'Information is assembled only after an incident is known and has been lost or overwritten.',
      'No channel exists by which downstream providers or users can report.',
      'Records are deleted before the five-year period ends.',
    ],
    scope: `${SYSTEMIC} Serious incident is defined at Art. 3(49) of the consolidated AI Act text, for an AI system; the Code applies the term to the model and says the Act's definition prevails.`,
    enforcementPoints: ['runtime', 'periodic'],
    verification: [
      v('test', 'A mock incident report is filed through each listed channel and followed through.'),
      v('inspect', 'Register entries are read against measure 9.2, and the retention rule is checked.'),
    ],
    evidence: [{ artefact: 'The incident register with the items of measure 9.2, the inbound reporting channels and retention records', layer: 5 }],
    family: 'incidents-and-shutdown',
    secondaryFamilies: ['monitoring-and-logging', 'documentation-and-evidence'],
    derivedFrom: origin(CODE_S, ART_55),
    mappings: { obligations: [ART55, CODE_SAFETY, CODE_INCIDENTS], gpaiCode: ['S9.1', 'S9.2', 'S9.4', 'S3.5'] },
    references: [CODE_S, ART_55, ART_3, FSF, PF],
    openQuestions: [
      'How far similar incidents and near misses must be tracked is described only by example.',
      'The Code defines no severity scale for appropriate resourcing.',
      'AIGE-CTL-DEPLOY-011 covers Art. 73 clocks for high-risk systems and AIGE-CTL-EVAL-007 incident evidence in an evaluation run; this control is the model-level duty toward the AI Office.',
    ],
  }),

  gpai(21, {
    title: 'Serious incident reporting within the Code\'s deadlines',
    objective:
      'An initial report reaches the AI Office, and national authorities as applicable, within 2, 5, 10 or 15 days depending on the incident class, followed by intermediate reports at least every four weeks while the incident is unresolved and a final report within 60 days of resolution.',
    failureModes: [
      'The clock is started when the report is drafted rather than when the provider becomes aware of the model\'s involvement.',
      'An unresolved incident goes more than four weeks without an intermediate report.',
      'A final report with all the information of measure 9.2 is not filed within 60 days of resolution.',
    ],
    scope: `${SYSTEMIC} The Code allows similar incidents to be grouped in the first incident's report; the class of an incident that fits two limbs is not resolved by the text.`,
    enforcementPoints: ['runtime'],
    verification: [
      v('inspect', 'Submission timestamps are compared with awareness timestamps by incident class.'),
      v('attest', 'The AI Office\'s receipt dates.'),
    ],
    evidence: [{ artefact: 'The incident report series (initial, intermediate, final) with submission dates, and the record of when the provider became aware of the model\'s involvement', layer: 5 }],
    family: 'incidents-and-shutdown',
    secondaryFamilies: ['documentation-and-evidence'],
    derivedFrom: origin(CODE_S, ART_55),
    mappings: { obligations: [ART55, CODE_SAFETY, CODE_INCIDENTS], gpaiCode: ['S9.3'] },
    references: [CODE_S, ART_55],
    openQuestions: [
      'Becoming aware and exceptional circumstances are not defined.',
      'AIGE-CTL-DEPLOY-011 covers the Art. 73 clocks for high-risk AI systems and is not duplicated.',
    ],
  }),

  gpai(22, {
    title: 'Public summaries of the Framework and Model Reports',
    objective:
      'Where needed to assess or mitigate systemic risk, the provider publishes a summarised Framework and summarised Model Reports, and updates of both, with removals limited to what would undermine the mitigations or reveal sensitive commercial information.',
    failureModes: [
      'The Framework and Model Reports are given to the AI Office but nothing is published although publication is necessary to assess the risk.',
      'The public summary of a Model Report omits the high-level systemic risk assessment results and mitigations the Code says it must include.',
      'Redactions go beyond the two stated purposes.',
    ],
    scope: `${SYSTEMIC} Publication of a Model Report is not necessary for a similarly safe or safer model in the Code's sense, nor of the Framework when every model of the provider is.`,
    enforcementPoints: ['periodic'],
    verification: [
      v('observe', 'Public pages exist for each current model and Framework version.'),
      v('inspect', 'The public text is compared with the full report held by the AI Office, which only the AI Office can do.'),
    ],
    evidence: [{ artefact: 'The public Framework summary and Model Report summaries with versions and dates, and the justification where publication is judged unnecessary', layer: 5 }],
    family: 'transparency',
    secondaryFamilies: ['documentation-and-evidence', 'gpai-and-frontier'],
    derivedFrom: origin(CODE_S),
    mappings: { obligations: [ART55, CODE_SAFETY], gpaiCode: ['S10.2'] },
    references: [CODE_S, ART_55, PF, RSP, METR, FSF],
    openQuestions: [
      'If and insofar as necessary leaves the publication decision to the provider.',
      'The Code gives no timing for publication and does not say whether summaries must be updated at the pace of the full documents.',
    ],
  }),

  gpai(23, {
    title: 'Public summary of the content used for training',
    objective:
      'The provider draws up and makes publicly available a sufficiently detailed summary about the content used for training of each general-purpose AI model it places on the Union market, according to the template provided by the AI Office.',
    failureModes: [
      'A model is placed on the market and no summary of its training content is published.',
      'A summary is published but does not follow the AI Office template.',
      'A summary exists only as an internal document or is available only on request.',
    ],
    scope:
      'Providers of general-purpose AI models. The open-source exception of Art. 53(2) covers points (a) and (b) only, so it does not lift this duty, and the duty does not depend on systemic risk. The copyright policy of point (c) is covered by AIGE-CTL-GPAI-003 to 006.',
    enforcementPoints: ['deploy'],
    verification: [
      v('observe', 'A public page holds a training content summary for each model placed on the Union market.'),
      v('inspect', 'The summary is read against the sections of the AI Office template, once the template is known.'),
    ],
    evidence: [{ artefact: 'The published training content summary for each model, with its public address and publication date', layer: 2 }],
    family: 'transparency',
    secondaryFamilies: ['gpai-and-frontier'],
    derivedFrom: origin(ART_53),
    mappings: { obligations: [ART53], gpaiCode: [] },
    references: [ART_53],
    openQuestions: [
      'Whether the AI Office has published the template, and what it contains, was not checked.',
      'The article does not say what makes a summary sufficiently detailed, nor whether it is revised when the model changes.',
    ],
  }),

  gpai(24, {
    title: 'Authorised representative in the Union',
    objective:
      'Before placing a general-purpose AI model on the Union market, a provider established in a third country appoints by written mandate an authorised representative established in the Union and enables it to perform the tasks of the mandate, which empowers it to be addressed by the AI Office or competent authorities in addition to or instead of the provider.',
    failureModes: [
      'The model is placed on the Union market before a mandate exists.',
      'The mandate omits one of the four tasks the article lists: verifying the documentation and obligations, keeping the documentation and provider contact details for ten years, supplying information on a reasoned request, and cooperating with authorities.',
      'The provider gives the representative no access to the documentation, so the tasks cannot be done.',
      'A representative with reason to think the provider acts contrary to its obligations neither ends the mandate nor informs the AI Office.',
    ],
    scope:
      'Providers of general-purpose AI models established in third countries. Art. 54(6) lifts the obligation for providers of models under a free and open-source licence with public parameters, architecture and usage information, unless the model presents systemic risks. Whether a provider counts as established in a third country is not tested here.',
    enforcementPoints: ['deploy'],
    verification: [
      v('inspect', 'The mandate is read against the four tasks and the power to be addressed in Art. 54(3) and (4), and its date against the market placement date of the model.'),
      v('test', 'The representative is asked for a copy of the mandate and of the Annex XI documentation, as the AI Office would ask.'),
    ],
    evidence: [{ artefact: 'The written mandate, the representative\'s record of the documentation copy and provider contact details with their retention end date, and the log of requests received', layer: 1 }],
    family: 'governance',
    secondaryFamilies: ['gpai-and-frontier'],
    derivedFrom: origin(ART_54),
    mappings: { obligations: [ART54], gpaiCode: [] },
    references: [ART_54, ART_53],
    openQuestions: [
      'The article gives no form for the mandate beyond its tasks and the power to be addressed; the AI Office\'s expectations were not checked.',
      'What makes a provider established in a third country is not defined in the article.',
    ],
  }),
];
