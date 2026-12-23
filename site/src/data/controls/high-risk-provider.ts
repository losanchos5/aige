// controls/high-risk-provider.ts: the High-Risk AI Provider Control Profile, v0.1
// (draft). Twenty-four reference controls, AIGE-CTL-HRP-001 to 024, for the
// provider of a high-risk AI system under Regulation (EU) 2024/1689 (the AI
// Act): the risk management system, the technical requirements of Chapter III
// Section 2, the quality management system and corrective duties, conformity
// (assessment, declaration, CE marking, registration), and post-market
// monitoring with serious incident reporting.
//
// Each control is `derived` from a primary source and nothing else:
//
//   derivedFrom -> kind `source`, pointing at the control's own references: the
//                  AI Act article or annex it restates, read in the official
//                  consolidated text as at 27 July 2026 (EUR-Lex, Publications
//                  Office of the EU), as amended by Regulation (EU) 2026/1744
//   objective, failureModes, scope, verification, evidence, openQuestions
//               -> the candidate sheet of task 9.1 (handoffs/controls-taxonomy/
//                  phase1b-hrp-candidates.md), corrected by the second reading
//                  (second-reading/second-reading.md), written in this site's
//                  own words; no passage of the Regulation is copied
//   mappings    -> the AI Act obligation rows of ../frameworks.ts for the
//                  articles restated, and the ISO/IEC 42001 Annex A rows of
//                  ../threats.ts only where the control plainly matches one
//   references  -> the articles and annexes; the AESIA guides index as an
//                  additional reference where the sheet names a guide with a
//                  matching title: a pointer to practice, never an origin
//
// Order is deliberate and permanent once published: risk management (001 to
// 005), the technical requirements that do not depend on the data (006 to 013:
// documentation, logging, instructions for use, oversight, accuracy,
// robustness, cybersecurity), the quality management system and corrective
// duties (014 to 017), conformity (018 to 022), post-market monitoring and
// incident reporting (023 to 024). Art. 10 (data) is the data-admission and
// privacy profile's; Arts. 18 and 19 (retention) are AIGE-CTL-ASSURE-008's.
//
// No control states when an article starts to apply: the dates of several of
// these articles are legally unsettled, and a draft control specification is not
// the place to settle them. This site has no affiliation with the Commission.
//
// Layer (../stack.ts): the layer of the evidence artefact the control leaves.
// 1 for the process and policy records the provider writes down, 2 for the
// documentation set, 3 for test and evaluation results, 4 for the measures built
// into the system, 5 for the registers and records kept as evidence.
//
// Draft control specifications, open for technical review; illustrative, not a
// claim of conformity, not legal advice. Types and rules: ./index.ts.
import type { Control, ControlMappings, ControlProfile, ControlVerification, ObservationExample } from './index';
import type { Source } from '../../lib/sources';
import { actText } from './gpai-and-frontier-models';

const PROFILE = 'high-risk-provider';

export const highRiskProviderProfile: ControlProfile = {
  slug: PROFILE,
  title: 'High-Risk AI Provider Control Profile',
  shortTitle: 'High-risk provider',
  version: '0.1',
  status: 'draft',
  reviewerStatus: 'open',
  summary:
    'Reference controls for the provider of a high-risk AI system under the AI Act: risk management, the technical requirements, the quality management system, conformity and registration, post-market monitoring and serious incident reporting. Every control is a draft derived from an AI Act article, open for technical review.',
  scope:
    'The duties of the provider of a high-risk AI system under Regulation (EU) 2024/1689. The deployer is covered by the deployment and monitoring profile, and providers of general-purpose AI models by the GPAI and frontier models profile; data governance is the data admission and privacy profile\'s.',
  published: '2026-12-23',
  updated: '2026-12-23',
  authors: ['jorge-garcia-aibar'],
  reviewers: [],
  changelog: [
    {
      version: '0.1',
      date: '2026-12-23',
      note: 'First draft: 24 controls derived from AI Act Arts. 9 to 17, 20 to 22, 43, 47 to 49, 72 and 73 and Annexes IV, V and VIII, each read in the official consolidated text as at 27 July 2026; open for technical review.',
    },
  ],
  issueTemplate: 'control-review.yml',
};

/** No control of this profile is specified yet, so it has no example observations. */
export const observationExamples: readonly ObservationExample[] = [];

// ---------------------------------------------------------------------------
// References. The Act first; the AESIA guides index only as a pointer.

const READ = '2026-11-28';

const ART_3 = actText('art_3', 'Art. 3', 'definitions, including substantial modification, post-market monitoring system and serious incident');
const ART_8 = actText('art_8', 'Art. 8', 'compliance with the requirements for high-risk AI systems');
const ART_9 = actText('art_9', 'Art. 9', 'risk management system');
const ART_11 = actText('art_11', 'Art. 11', 'technical documentation');
const ART_12 = actText('art_12', 'Art. 12', 'record-keeping');
const ART_13 = actText('art_13', 'Art. 13', 'transparency and provision of information to deployers');
const ART_14 = actText('art_14', 'Art. 14', 'human oversight');
const ART_15 = actText('art_15', 'Art. 15', 'accuracy, robustness and cybersecurity');
const ART_16 = actText('art_16', 'Art. 16', 'obligations of providers of high-risk AI systems');
const ART_17 = actText('art_17', 'Art. 17', 'quality management system');
const ART_18 = actText('art_18', 'Art. 18', 'documentation keeping');
const ART_20 = actText('art_20', 'Art. 20', 'corrective actions and duty of information');
const ART_21 = actText('art_21', 'Art. 21', 'cooperation with competent authorities');
const ART_22 = actText('art_22', 'Art. 22', 'authorised representatives of providers of high-risk AI systems');
const ART_43 = actText('art_43', 'Art. 43', 'conformity assessment');
const ART_47 = actText('art_47', 'Art. 47', 'EU declaration of conformity');
const ART_48 = actText('art_48', 'Art. 48', 'CE marking');
const ART_49 = actText('art_49', 'Art. 49', 'registration');
const ART_72 = actText('art_72', 'Art. 72', 'post-market monitoring by providers and post-market monitoring plan');
const ART_73 = actText('art_73', 'Art. 73', 'reporting of serious incidents');
const ANNEX_IV = actText('anx_IV', 'Annex IV', 'technical documentation');
const ANNEX_V = actText('anx_V', 'Annex V', 'EU declaration of conformity');
const ANNEX_VIII = actText('anx_VIII', 'Annex VIII', 'information submitted upon registration');

/**
 * The AESIA (Spanish Agency for the Supervision of Artificial Intelligence)
 * guides index. Only the index page was read, for guide numbers and titles; the
 * guide texts were not. One entry for all guides, because the references of a
 * profile are numbered by URL: each control names its guide in an
 * implementation note.
 */
const AESIA: Source = {
  title: 'AESIA guides to the AI Act, index of guide numbers and titles',
  gloss: `licence CC BY 4.0; only the index page was read, not the guide texts; cited as a pointer to practice, not as an origin of the control; the date is the day the index was read`,
  publisher: 'AESIA',
  date: READ,
  url: 'https://aesia.digital.gob.es/es/guias',
  verified: 'primary',
};

const aesia = (guide: string) => `AESIA lists a guide on this topic by title, guide ${guide}; its text was not read, so nothing here relies on it.`;

// ---------------------------------------------------------------------------
// Controls

/** Everything but what every control of this profile shares. */
type Fields = Omit<
  Control,
  'id' | 'profile' | 'version' | 'status' | 'reviewerStatus' | 'depth' | 'seeds' | 'patterns' | 'layer' | 'mappingsReviewed' | 'mappings' | 'appliesTo' | 'implementationNotes' | 'failureResponse'
> & {
  mappings: { obligations: readonly string[]; iso42001?: readonly string[] };
  implementationNotes?: readonly string[];
  failureResponse?: Control['failureResponse'];
};

const RESPONSE_TO_SPECIFY = {
  effect: 'alert',
  text: 'To be specified: the source material states no failure response for this control.',
} as const;

function hrp(n: number, fields: Fields): Control {
  const { mappings, implementationNotes, failureResponse, ...rest } = fields;
  const full: ControlMappings = { obligations: mappings.obligations, iso42001: mappings.iso42001 ?? [], nistAiRmf: [], owasp: [] };
  return {
    id: `AIGE-CTL-HRP-${String(n).padStart(3, '0')}`,
    profile: PROFILE,
    version: highRiskProviderProfile.version,
    status: 'draft',
    reviewerStatus: 'open',
    depth: 'derived',
    seeds: [],
    patterns: [],
    layer: rest.evidence[0].layer,
    appliesTo: ['provider'],
    mappingsReviewed: READ,
    implementationNotes: implementationNotes ?? [],
    failureResponse: failureResponse ?? RESPONSE_TO_SPECIFY,
    ...rest,
    mappings: full,
  };
}

const origin = (...sources: Source[]) => sources.map((s) => ({ kind: 'source' as const, ref: s.url }));
const v = (kind: ControlVerification['kind'], text: string): ControlVerification => ({ kind, text });

const ART9 = 'AIGE-OBL-EUAIA-ART9';
const ART11 = 'AIGE-OBL-EUAIA-ART11';
const ART12 = 'AIGE-OBL-EUAIA-ART12';
const ART13 = 'AIGE-OBL-EUAIA-ART13';
const ART14 = 'AIGE-OBL-EUAIA-ART14';
const ART15 = 'AIGE-OBL-EUAIA-ART15';
const ART15_4 = 'AIGE-OBL-EUAIA-ART15-4';
const ART17 = 'AIGE-OBL-EUAIA-ART17';
const ART17_1M = 'AIGE-OBL-EUAIA-ART17-1M';
const ART20 = 'AIGE-OBL-EUAIA-ART20';
const ART21 = 'AIGE-OBL-EUAIA-ART21';
const ART22 = 'AIGE-OBL-EUAIA-ART22';
const ART43 = 'AIGE-OBL-EUAIA-ART43';
const ART43_4 = 'AIGE-OBL-EUAIA-ART43-4';
const ART47 = 'AIGE-OBL-EUAIA-ART47';
const ART48 = 'AIGE-OBL-EUAIA-ART48';
const ART49_71 = 'AIGE-OBL-EUAIA-ART49-71';
const ART6_3 = 'AIGE-OBL-EUAIA-ART6-3';
const ART72 = 'AIGE-OBL-EUAIA-ART72';
const ART73 = 'AIGE-OBL-EUAIA-ART73';
const ART73_6 = 'AIGE-OBL-EUAIA-ART73-6';

export const highRiskProviderControls: readonly Control[] = [
  // ----- Risk management ---------------------------------------------------
  hrp(1, {
    title: 'Risk management system run as a continuous lifecycle process',
    objective:
      'The provider runs a documented risk management system for each high-risk AI system, kept in place as a process that is carried out again and again across the whole life of the system and reviewed and updated on a regular, systematic basis.',
    failureModes: [
      'The risk analysis is a one-off document written before launch and never revisited.',
      'No scheduled or event-driven review exists, so the system is not reviewed regularly.',
      'The process covers development only and stops once the system is on the market.',
    ],
    scope:
      'Providers of high-risk AI systems, for each system. The risk management system is taken into account when showing that the Section 2 requirements are met (Art. 8(1)). The steps of the process are controls 002 to 005 of this profile.',
    enforcementPoints: ['periodic'],
    verification: [
      v('inspect', 'An auditor compares the versions of the risk management documents with the release history and the incident history of the system.'),
      v('observe', 'A review record follows a life-cycle event, such as a new release or an incident, and changes or confirms the risk analysis.'),
    ],
    evidence: [{ artefact: 'The documented risk management system with its version history, and its description inside the technical documentation (Annex IV point 5)', layer: 1 }],
    family: 'risk-and-impact',
    secondaryFamilies: ['governance', 'lifecycle-and-change'],
    derivedFrom: origin(ART_9),
    mappings: { obligations: [ART9] },
    references: [ART_9, ART_8, ANNEX_IV, AESIA],
    implementationNotes: [aesia('05, "Guía de gestión de riesgos"')],
    openQuestions: [
      'How often "regular" review is not quantified.',
      'Art. 9(10) lets the process be part of, or combined with, risk procedures that other Union law requires, so a second reader must decide what counts as the same system.',
      'How compliance with the requirements is shown against the state of the art that Art. 8(1) points to is not stated.',
    ],
  }),

  hrp(2, {
    title: 'Risks identified and estimated, and re-evaluated from post-market data',
    objective:
      'The provider identifies and analyses the known and reasonably foreseeable risks to health, safety or fundamental rights, estimates and evaluates them for the intended purpose and for reasonably foreseeable misuse, and evaluates further risks from the data of the post-market monitoring system.',
    failureModes: [
      'Only the intended use is analysed and misuse scenarios are absent.',
      'Fundamental-rights risks are missing and only safety is assessed.',
      'Findings from post-market monitoring never reach the risk analysis, so the register still reflects the day of launch.',
    ],
    scope:
      'Providers of high-risk AI systems. Art. 9(3) limits the risks in scope to those that can reasonably be mitigated or eliminated through design and development or through adequate technical information. The deployer-side monitoring plan is AIGE-CTL-DEPLOY-008.',
    enforcementPoints: ['periodic'],
    verification: [
      v('inspect', 'An auditor compares the risk register with the intended purpose and with the misuse scenarios the provider considered.'),
      v('test', 'Take a documented post-market finding and trace it into a register entry or a recorded decision not to add one.'),
    ],
    evidence: [{ artefact: 'Risk analysis and risk register inside the documented risk management system, with dated entries tied to post-market findings', layer: 1 }],
    family: 'risk-and-impact',
    secondaryFamilies: ['monitoring-and-logging'],
    derivedFrom: origin(ART_9),
    mappings: { obligations: [ART9, ART72] },
    references: [ART_9, ART_72, AESIA],
    implementationNotes: [aesia('05, "Guía de gestión de riesgos", and guide 13, "Guía Vigilancia poscomercialización"')],
    openQuestions: [
      'Which risks Art. 9(3) leaves out, and who records the exclusion, is open.',
      'How far "reasonably foreseeable" extends is not defined in the article.',
    ],
  }),

  hrp(3, {
    title: 'Targeted risk measures adopted and residual risk judged acceptable',
    objective:
      'The provider adopts risk management measures aimed at the risks it identified, gives due consideration to the combined effect of the Section 2 requirements, works through the Art. 9(5) points (design and development, mitigation and control, information and training for deployers) and records that the residual risk of each hazard and the overall residual risk are judged acceptable.',
    failureModes: [
      'A risk is handled only by a warning in the instructions although design elimination or reduction was technically feasible.',
      'Residual risk is judged only overall, with no judgement for each hazard.',
      'Measures for one requirement, for example accuracy, are adopted without checking their interaction with another, for example robustness.',
    ],
    scope:
      'Providers of high-risk AI systems, for each risk in the register. The go-live decision of the deployer is AIGE-CTL-DEPLOY-004; the release gate on test results is AIGE-CTL-ASSURE-002.',
    enforcementPoints: ['pre_merge', 'periodic'],
    verification: [
      v('inspect', 'An auditor checks the register: every identified risk has a measure or a stated reason, and the record shows which Art. 9(5) point was applied.'),
      v('attest', 'A named approver signs the judgement that the residual risk is acceptable.'),
    ],
    evidence: [{ artefact: 'Risk treatment record per risk: measure, Art. 9(5) point applied, residual risk per hazard, overall residual risk and the approver of the judgement', layer: 1 }],
    family: 'risk-and-impact',
    secondaryFamilies: ['governance'],
    derivedFrom: origin(ART_9),
    mappings: { obligations: [ART9, ART13] },
    references: [ART_9, ART_13, AESIA],
    implementationNotes: [aesia('05, "Guía de gestión de riesgos"')],
    openQuestions: [
      'The article gives no definition or threshold of "acceptable" and does not say who judges.',
      '"Technically feasible" is left to the provider, and whether the three Art. 9(5) points are ranked is not stated.',
      'Residual-risk statements should reach the instructions for use; the instructions are control 009.',
    ],
  }),

  hrp(4, {
    title: 'Test results used to select risk measures, before market placement',
    objective:
      'Before the high-risk AI system is placed on the market or put into service, and as fits during development, the provider tests it against metrics and probability thresholds set in advance for its intended purpose. The results select the risk measures that fit best and show that the system meets the Section 2 requirements and performs consistently.',
    failureModes: [
      'Tests measure accuracy only and do not check the other Section 2 requirements.',
      'No test result can be traced to a risk measure it selected or confirmed.',
    ],
    scope:
      'Providers of high-risk AI systems. The delta from other controls is that test results select the risk measures, cover the Section 2 requirements and exist before placing on the market or putting into service. Freezing the test plan and thresholds is AIGE-CTL-ASSURE-001, and the dated and signed test report is AIGE-CTL-ASSURE-003; this control does not restate either.',
    enforcementPoints: ['pre_merge', 'deploy'],
    verification: [
      v('inspect', 'An auditor finds the risk measure each result selected or confirmed and checks that the results predate market placement.'),
      v('test', 'Re-run a sample test and compare the outcome with the report.'),
    ],
    evidence: [{ artefact: 'Test logs and test reports with the metrics and thresholds used, each linked to the risk measure it selected or confirmed (dating and signing of the reports, Annex IV point 2(g), is AIGE-CTL-ASSURE-003)', layer: 3 }],
    family: 'evaluation-and-testing',
    secondaryFamilies: ['risk-and-impact'],
    derivedFrom: origin(ART_9),
    mappings: { obligations: [ART9], iso42001: ['A.6.2.4'] },
    references: [ART_9, ANNEX_IV, AESIA],
    implementationNotes: [aesia('09, "Guía de Precisión"')],
    openQuestions: [
      'Art. 9(7) allows testing in real-world conditions under Art. 60, which was not read for this control.',
      'If a reviewer judges the delta over AIGE-CTL-ASSURE-001 and AIGE-CTL-ASSURE-003 too thin, this control can be folded into control 003.',
    ],
  }),

  hrp(5, {
    title: 'Effect on persons under 18 and other vulnerable groups considered',
    objective:
      'The provider records whether, given the intended purpose, the high-risk AI system is likely to have an adverse impact on persons under the age of 18 and, as appropriate, on other vulnerable groups, and acts on the answer within the risk management system.',
    failureModes: [
      'No record shows that the question was asked.',
      'Minors are dismissed because the product is meant for adults although use by minors is foreseeable.',
      'Performance for specific groups is never measured, so the accuracy for specific persons or groups that Annex IV point 3 asks for cannot be stated.',
    ],
    scope:
      'Providers of high-risk AI systems. Representativeness of data is the data admission profile (AIGE-CTL-DATA-008) and group monitoring in production is the deployer-side AIGE-CTL-DEPLOY-009.',
    enforcementPoints: ['pre_merge', 'periodic'],
    verification: [
      v('inspect', 'An auditor compares the assessment with the intended purpose and the expected user population.'),
      v('test', 'Check the per-group performance claims against test data.'),
    ],
    evidence: [{ artefact: 'Dated assessment of the effect on minors and vulnerable groups inside the risk management documentation, and per-group accuracy figures in the technical documentation', layer: 1 }],
    family: 'risk-and-impact',
    secondaryFamilies: ['fairness'],
    derivedFrom: origin(ART_9),
    mappings: { obligations: [ART9, ART13] },
    references: [ART_9, ANNEX_IV, ART_13, AESIA],
    implementationNotes: [aesia('05, "Guía de gestión de riesgos"')],
    openQuestions: [
      '"Vulnerable groups" is not defined in the articles read, and "as appropriate" leaves the choice of groups to the provider.',
      'How this control relates to bias testing on data under Art. 10 and Art. 4a is for the reviewer to fix.',
    ],
  }),

  // ----- Technical requirements --------------------------------------------
  hrp(6, {
    title: 'Technical documentation drawn up before market placement and kept up to date',
    objective:
      'The provider draws up the technical documentation before the high-risk AI system is placed on the market or put into service, keeps it up to date, and writes it so that national competent authorities and notified bodies get the information needed to assess compliance in a clear and comprehensive form.',
    failureModes: [
      'The documentation is compiled after the system is already on the market.',
      'A new version or a change to the system leaves the documentation unchanged.',
      'The text cannot be used to judge compliance because it is neither clear nor complete.',
    ],
    scope:
      'Providers of high-risk AI systems, for each system and version. What the documentation must contain is control 007; keeping it for the retention period is AIGE-CTL-ASSURE-008.',
    enforcementPoints: ['deploy', 'periodic'],
    verification: [
      v('inspect', 'An auditor compares the date of the first documentation version with the date of market placement, and the change log of the system with the documentation versions.'),
    ],
    evidence: [{ artefact: 'Technical documentation with a version history that shows its first date against the placing-on-the-market date', layer: 2 }],
    family: 'documentation-and-evidence',
    secondaryFamilies: ['lifecycle-and-change'],
    derivedFrom: origin(ART_11),
    mappings: { obligations: [ART11], iso42001: ['A.6.2.7'] },
    references: [ART_11, ART_16, ART_18, AESIA],
    implementationNotes: [aesia('15, "Guía Documentación Técnica"')],
    openQuestions: [
      'Art. 11(1) lets small and medium-sized enterprises and small mid-cap enterprises give the Annex IV elements in a simplified form that the Commission is to establish; whether that form exists was not checked.',
      'Art. 11(2), a single set of documentation for products under other Union legislation, is out of scope here.',
    ],
  }),

  hrp(7, {
    title: 'Annex IV content complete in the technical documentation',
    objective:
      'The technical documentation contains at least the information Annex IV lists, as applicable to the system, including the description of the risk management system, the test reports, the description of changes made through the life cycle and the description of the post-market evaluation system.',
    failureModes: [
      'One of the Annex IV points is missing, typically a later one, and nobody notices because no checklist exists.',
      'Test reports are present but undated or unsigned, contrary to Annex IV point 2(g).',
      'Pre-determined changes (point 2(f)) and changes through the life cycle (point 6) are not kept in step with the real release history.',
    ],
    scope:
      'Providers of high-risk AI systems. The dataset documentation that feeds Annex IV point 2(d) is AIGE-CTL-DATA-002 and the AI bill of materials is AIGE-CTL-ASSURE-012; this control checks that the content is present, not how each part is produced.',
    enforcementPoints: ['deploy', 'periodic'],
    verification: [
      v('inspect', 'An auditor ticks each Annex IV point against the document and asks why any missing point does not apply.'),
      v('test', 'Pick a release and check that point 6 and point 2(g) have an entry for it.'),
    ],
    evidence: [{ artefact: 'Technical documentation with a completeness map from each Annex IV point to the section that holds it', layer: 2 }],
    family: 'documentation-and-evidence',
    secondaryFamilies: ['risk-and-impact'],
    derivedFrom: origin(ART_11),
    mappings: { obligations: [ART11], iso42001: ['A.6.2.7'] },
    references: [ART_11, ANNEX_IV, AESIA],
    implementationNotes: [
      aesia('15, "Guía Documentación Técnica"'),
      "Recording why an Annex IV point does not apply to the system is this site's recommendation, not a duty stated in the Act.",
    ],
    openQuestions: [
      '"As applicable" lets the provider leave points out, and the Act states no test for when a point does not apply.',
      'Art. 11(3) lets the Commission amend Annex IV by delegated act, so the list needs a re-read date.',
    ],
  }),

  hrp(8, {
    title: 'Automatic event logging built into the system',
    objective:
      'The high-risk AI system technically allows the automatic recording of events (logs) over its lifetime, at a level of traceability suited to its intended purpose, so that situations involving risk or substantial modification can be identified and post-market monitoring and deployer monitoring are facilitated.',
    failureModes: [
      'The system has no event recording that a provider or deployer can use.',
      'Logs exist but omit the events that would show a risk or a change beyond what was foreseen.',
      'Deployers cannot collect or read the logs because no mechanism or description is supplied.',
    ],
    scope:
      'Providers of high-risk AI systems, as a design property of the system. Art. 12(3) sets minimum log content only for remote biometric identification systems and is not covered. Retention by the deployer is AIGE-CTL-DEPLOY-010 and by the provider AIGE-CTL-ASSURE-008.',
    enforcementPoints: ['pre_merge', 'runtime'],
    verification: [
      v('test', 'In a test deployment, perform each listed event type and find it in the log.'),
      v('inspect', 'An auditor compares the logging specification with the purposes in Art. 12(2).'),
    ],
    evidence: [{ artefact: 'Logging specification and sample logs from a test run; the description of the log mechanisms for deployers is part of the instructions for use (Art. 13(3)(f))', layer: 4 }],
    family: 'monitoring-and-logging',
    secondaryFamilies: ['documentation-and-evidence'],
    derivedFrom: origin(ART_12),
    mappings: { obligations: [ART12, ART13], iso42001: ['A.6.2.8'] },
    references: [ART_12, ART_13, AESIA],
    implementationNotes: [aesia('12, "Guía de registros"')],
    openQuestions: [
      'Outside the biometric case, log content is "appropriate to the intended purpose" and has no floor.',
      'Protection of logs and access control to them are not stated in the articles read, so this control does not require them.',
    ],
  }),

  hrp(9, {
    title: 'Instructions for use delivered with the system, with the Art. 13(3) content',
    objective:
      'The provider designs the high-risk AI system to be transparent enough for deployers to interpret its output and use it appropriately, and supplies instructions for use in an appropriate digital format or otherwise, with concise, complete, correct and clear information that contains at least the items of Art. 13(3).',
    failureModes: [
      'An item of Art. 13(3) is missing, for example the known circumstances of misuse or the description of the log mechanisms.',
      'The accuracy stated is not the level in the test report.',
      'The instructions do not say which changes were pre-determined, so a deployer cannot tell a substantial modification from a foreseen one.',
    ],
    scope:
      'Providers of high-risk AI systems, for each version. The deployer holding and following the instructions is AIGE-CTL-DEPLOY-002, and the deployer reading the pre-determined changes is AIGE-CTL-DEPLOY-007.',
    enforcementPoints: ['deploy'],
    verification: [
      v('inspect', 'An auditor checks the instructions against the items of Art. 13(3) and their sub-items.'),
      v('test', 'Compare the stated accuracy and metrics with the signed test report.'),
    ],
    evidence: [{ artefact: 'Instructions for use of each version (electronic instructions for use are also named in Annex VIII Section A point 12)', layer: 2 }],
    family: 'transparency',
    secondaryFamilies: ['documentation-and-evidence'],
    derivedFrom: origin(ART_13),
    mappings: { obligations: [ART13], iso42001: ['A.8.2'] },
    references: [ART_13, ANNEX_IV, ANNEX_VIII, AESIA],
    implementationNotes: [aesia('08, "Guía Transparencia"')],
    openQuestions: [
      '"Appropriate digital format" and whether the information is comprehensible are not tested by the text.',
      'Whether the instructions must be revised for each version is not stated in Art. 13.',
    ],
  }),

  hrp(10, {
    title: 'Human oversight measures identified by the provider, built in or for the deployer',
    objective:
      'Before placing the high-risk AI system on the market or putting it into service, the provider identifies oversight measures that fit its risks, level of autonomy and context of use: measures built into the system where technically feasible, measures identified for the deployer to implement, or both. The measures let the assigned people understand, interpret, override and interrupt the system, including through a stop or similar procedure that brings it to a halt in a safe state.',
    failureModes: [
      'No oversight measure of either type is identified: nothing is built in and nothing is identified for the deployer.',
      'The measures give no way to disregard or override a result or to stop the system in a safe state.',
      'Overseers get nothing that helps them interpret the output or notice over-reliance on it, so the capacities in Art. 14(4) cannot be used.',
    ],
    scope:
      'Providers of high-risk AI systems. The trained people with authority to stop the system on the deployer side are AIGE-CTL-DEPLOY-003. Art. 14(5), two-person verification for remote biometric identification, is not covered.',
    enforcementPoints: ['pre_merge', 'deploy'],
    verification: [
      v('test', 'In a test deployment, an assigned person tries each Art. 14(4) capacity: monitor operation, notice over-reliance, interpret the output, disregard or override it, interrupt the system.'),
      v('inspect', 'An auditor compares the assessment with the split between built-in measures and measures for the deployer.'),
    ],
    evidence: [{ artefact: 'Assessment of the human oversight measures needed (Annex IV point 2(e)) and the oversight measures listed in the instructions for use', layer: 4 }],
    family: 'human-oversight',
    secondaryFamilies: ['transparency'],
    derivedFrom: origin(ART_14),
    mappings: { obligations: [ART14, ART13] },
    references: [ART_14, ART_13, ANNEX_IV, AESIA],
    implementationNotes: [aesia('06, "Guía Vigilancia humana"')],
    openQuestions: [
      '"When technically feasible" is not defined.',
      'The article asks for oversight measures commensurate with risk, autonomy and context but gives no scale, and the control joins the two measure types and the Art. 14(4) capacities, which a reviewer may split.',
    ],
  }),

  hrp(11, {
    title: 'Accuracy levels and metrics declared in the instructions for use',
    objective:
      'The provider designs and develops the high-risk AI system to reach an appropriate level of accuracy and to perform consistently in that respect throughout its life cycle, and declares the levels of accuracy and the relevant accuracy metrics in the accompanying instructions for use.',
    failureModes: [
      'The declared level is not the level measured, or the metric is not named.',
      'Accuracy is declared once and never rechecked, although the article asks for consistent performance throughout the life cycle.',
      'The metrics chosen do not fit the intended purpose and nothing records why they were chosen.',
    ],
    scope:
      'Providers of high-risk AI systems. Resilience is control 012 and cybersecurity control 013. Blocking a release below its threshold is AIGE-CTL-ASSURE-002.',
    enforcementPoints: ['pre_merge', 'deploy', 'periodic'],
    verification: [
      v('test', 'Reproduce the declared metric under the stated test conditions.'),
      v('inspect', 'An auditor compares the declaration with the test report and with later post-market monitoring results.'),
    ],
    evidence: [{ artefact: 'Accuracy declaration in the instructions for use, the matching test report and the description of the appropriateness of the performance metrics (Annex IV point 4)', layer: 3 }],
    family: 'evaluation-and-testing',
    secondaryFamilies: ['transparency'],
    derivedFrom: origin(ART_15),
    mappings: { obligations: [ART15, ART13] },
    references: [ART_15, ART_13, ANNEX_IV, AESIA],
    implementationNotes: [aesia('09, "Guía de Precisión"')],
    openQuestions: [
      'The article prescribes no numeric level.',
      'Art. 15(2) has the Commission encourage benchmarks and measurement methods; whether any exist was not checked.',
    ],
  }),

  hrp(12, {
    title: 'Resilience to errors and faults, and feedback-loop mitigation',
    objective:
      'The high-risk AI system is as resilient as possible to errors, faults or inconsistencies within it or its environment, including interaction with people and other systems, through technical and organisational measures. Redundancy, including backup or fail-safe plans, is one permitted way to reach robustness, not a requirement. A system that keeps learning after market placement reduces or removes the risk of biased output feeding future input (feedback loops).',
    failureModes: [
      'No test covers behaviour under faulty input, component failure or interaction with other systems.',
      'No technical or organisational measure addresses faults, so a fault ends in an uncontrolled output.',
      'A system that learns after deployment feeds its own outputs back into training or input with no mitigation.',
    ],
    scope:
      'Providers of high-risk AI systems. The feedback-loop duty applies only to systems that continue to learn after being placed on the market. Deactivation and degraded modes on the deployer side are AIGE-CTL-DEPLOY-012.',
    enforcementPoints: ['pre_merge', 'runtime'],
    verification: [
      v('test', 'Run fault-injection and malformed-input tests and observe how the system behaves.'),
      v('inspect', 'For a continuously learning system, an auditor reads the feedback-loop analysis.'),
    ],
    evidence: [{ artefact: 'Robustness test results and a description of the resilience and feedback-loop measures in the technical documentation', layer: 3 }],
    family: 'evaluation-and-testing',
    secondaryFamilies: ['incidents-and-shutdown'],
    derivedFrom: origin(ART_15),
    mappings: { obligations: [ART15, ART15_4] },
    references: [ART_15, ANNEX_IV, AESIA],
    implementationNotes: [aesia('10, "Guía Solidez"')],
    openQuestions: [
      '"As resilient as possible" has no measure, and the technical and organisational measures the article requires are not listed.',
      'For a system that does not continue to learn, the feedback-loop duty does not apply, and the record should say so.',
    ],
  }),

  hrp(13, {
    title: 'Cybersecurity against unauthorised third parties, including AI-specific attacks',
    objective:
      'The high-risk AI system withstands attempts by unauthorised third parties to change how it is used, what it outputs or how it performs by exploiting weaknesses. Its technical solutions fit the circumstances and risks and, where appropriate, prevent, detect, respond to, resolve and control attacks such as data poisoning, model poisoning, adversarial examples and confidentiality attacks.',
    failureModes: [
      'Security covers the hosting stack only and no test addresses poisoning or adversarial inputs.',
      'Pre-trained components used in training are accepted without checking, so model poisoning is open.',
      'No detection or response path exists for an attack on training data or inputs, only prevention.',
    ],
    scope:
      'Providers of high-risk AI systems. The AI-specific measures are conditional on "where appropriate", so the record states the reason for each one left out. Model artefact signing is AIGE-CTL-ASSURE-010 and safe model formats AIGE-CTL-ASSURE-011.',
    enforcementPoints: ['pre_merge', 'deploy', 'runtime'],
    verification: [
      v('test', 'Run adversarial-example and poisoning exercises against a copy of the system and check that detection fires.'),
      v('inspect', 'An auditor reads how pre-trained components are treated in the supply chain.'),
    ],
    evidence: [{ artefact: 'Description of the cybersecurity measures put in place (Annex IV point 2(h)) and the security and adversarial test results that support it', layer: 4 }],
    family: 'ai-security',
    secondaryFamilies: ['evaluation-and-testing'],
    derivedFrom: origin(ART_15),
    mappings: { obligations: [ART15] },
    references: [ART_15, ANNEX_IV, AESIA],
    implementationNotes: [aesia('11, "Guía Ciberseguridad"')],
    openQuestions: [
      'Harmonised standards on cybersecurity were not read.',
      'Model extraction is covered only through "confidentiality attacks or model flaws" and is not named in the article.',
    ],
  }),

  // ----- Quality management and corrective duties --------------------------
  hrp(14, {
    title: 'Quality management system documented and covering the Art. 17 aspects',
    objective:
      'The provider has a quality management system that is documented in a systematic and orderly manner as written policies, procedures and instructions and covers at least the aspects listed in Art. 17(1), including a compliance strategy and an accountability framework for management and staff, implemented in proportion to the size of the organisation without lowering the rigour and level of protection needed for compliance.',
    failureModes: [
      'Several of the Art. 17(1) aspects have no written procedure.',
      'No accountability framework names who is responsible for each aspect.',
      'Proportionality is used as the reason to drop rigour, which Art. 17(2) does not allow.',
    ],
    scope:
      'Providers of high-risk AI systems. Post-market monitoring and incident reporting are Art. 17(1) aspects covered by controls 023 and 024, which this control points to and does not restate. Internal audit from the evidence store is AIGE-CTL-ASSURE-009.',
    enforcementPoints: ['periodic'],
    verification: [
      v('inspect', 'An auditor maps each Art. 17(1) aspect to the document that covers it.'),
      v('attest', 'Management signs off the accountability framework.'),
    ],
    evidence: [{ artefact: 'Quality management system documentation, with a map from each Art. 17(1) aspect to the document that covers it', layer: 1 }],
    family: 'lifecycle-and-change',
    secondaryFamilies: ['governance', 'documentation-and-evidence'],
    derivedFrom: origin(ART_17),
    mappings: { obligations: [ART17, ART17_1M] },
    references: [ART_17, ART_16, AESIA],
    implementationNotes: [aesia('04, "Guía del sistema de gestión de la calidad"')],
    openQuestions: [
      'Art. 17(3) lets the aspects be part of a quality management system required by sectoral Union law, and Art. 17(4) deems the duty fulfilled for certain financial institutions by following their internal governance rules, except Art. 17(1) points (g), (h) and (i); how equivalence is shown is open.',
      'EN 18286:2026, which the Commission presents as the standard for Art. 17, was not read.',
    ],
  }),

  hrp(15, {
    title: 'Corrective actions and duty of information on non-conformity',
    objective:
      'When the provider considers or has reason to consider that a system it placed on the market or put into service does not conform, it acts at once to correct, withdraw, disable or recall it, and tells distributors and, where applicable, deployers, the authorised representative and importers. If it presents a risk, it also investigates the causes, with the reporting deployer where applicable, and informs the market surveillance authorities and any notified body that issued a certificate.',
    failureModes: [
      'A suspected non-conformity sits in a ticket with no decision on withdrawing, disabling or recalling.',
      'Distributors and deployers are not told, so they keep supplying and using the system.',
      'The authority, or the notified body that issued a certificate, is not told the nature of the non-compliance when the system presents a risk.',
    ],
    scope:
      'Providers of high-risk AI systems. The time limits for serious incidents are control 024. Deactivation and suspension on the deployer side are AIGE-CTL-DEPLOY-012.',
    enforcementPoints: ['runtime', 'periodic'],
    verification: [
      v('test', 'Tabletop exercise: simulate a non-conformity and time the decision and the notices.'),
      v('inspect', 'An auditor reads the record of past cases.'),
    ],
    evidence: [{ artefact: 'Non-conformity record with the date of suspicion, the decision, the corrective action and the notifications sent', layer: 5 }],
    family: 'incidents-and-shutdown',
    secondaryFamilies: ['lifecycle-and-change'],
    derivedFrom: origin(ART_20),
    mappings: { obligations: [ART20] },
    references: [ART_20, ART_16, AESIA],
    implementationNotes: [aesia('14, "Guía Gestión de Incidentes" (the topic match is not verified)')],
    openQuestions: [
      '"Immediately" is not quantified, and "consider or have reason to consider" is a judgement of the provider, so the record of who judged matters.',
      'What a risk within the meaning of Art. 79(1) is was not read.',
    ],
  }),

  hrp(16, {
    title: 'Cooperation with competent authorities on a reasoned request',
    objective:
      'On a reasoned request from a competent authority, the provider supplies the information and documentation needed to demonstrate that the high-risk AI system conforms to the Section 2 requirements, in a language the authority can easily understand, and gives access to the automatically generated logs to the extent they are under its control.',
    failureModes: [
      'No named owner or channel receives a request, so it is missed.',
      'The documentation exists only in the language of the provider.',
      'Logs are held in a way that the provider cannot retrieve on request.',
    ],
    scope:
      'Providers of high-risk AI systems. Keeping the documentation and logs for the retention period is AIGE-CTL-ASSURE-008, and answering an audit from the evidence store is AIGE-CTL-ASSURE-009.',
    enforcementPoints: ['periodic'],
    verification: [
      v('test', 'Drill: a mock reasoned request, with the time to deliver the documents and a log extract.'),
      v('inspect', 'An auditor reads the request register and the language of past deliveries.'),
    ],
    evidence: [{ artefact: 'Request register (date received, authority, items asked, date and content supplied) and a compiled conformity file that can be handed over', layer: 5 }],
    family: 'documentation-and-evidence',
    secondaryFamilies: ['governance'],
    derivedFrom: origin(ART_21),
    mappings: { obligations: [ART21] },
    references: [ART_21, ART_16, AESIA],
    implementationNotes: [aesia('04, "Guía del sistema de gestión de la calidad", guide 14, "Guía Gestión de Incidentes", and guide 15, "Guía Documentación Técnica"')],
    openQuestions: [
      'Art. 21 sets no deadline, confidentiality handling under Art. 78 was not read, and who judges a request to be reasoned is not stated.',
    ],
  }),

  hrp(17, {
    title: 'Authorised representative appointed in the Union by written mandate',
    objective:
      'A provider established in a third country appoints, by written mandate and before making the high-risk AI system available on the Union market, an authorised representative established in the Union, and enables it to perform the tasks the mandate specifies, including verifying that the EU declaration of conformity and the technical documentation have been drawn up.',
    failureModes: [
      'A third-country provider makes a system available in the Union with no mandate.',
      'The mandate omits some of the tasks of Art. 22(3).',
      'The representative has no access to the declaration, the documentation and the logs it must be able to produce.',
    ],
    scope:
      'Providers established in third countries only. The duties of the representative itself (Art. 22(3) and (4)) bind the representative and are not restated.',
    enforcementPoints: ['deploy', 'periodic'],
    verification: [
      v('inspect', 'An auditor compares the mandate with the tasks of Art. 22(3).'),
      v('test', 'Ask the representative for the documentation and a log extract.'),
    ],
    evidence: [{ artefact: 'The written mandate and the provider\'s record of the access it gave the representative', layer: 5 }],
    family: 'governance',
    secondaryFamilies: ['third-party'],
    derivedFrom: origin(ART_22),
    mappings: { obligations: [ART22] },
    references: [ART_22],
    openQuestions: [
      'The site has no actor value for the authorised representative, so whether to add one is a design question for the family model.',
      'Art. 22(1) says "prior to making their systems available", which differs from the placing on the market used in other articles.',
    ],
  }),

  // ----- Conformity ---------------------------------------------------------
  hrp(18, {
    title: 'Conformity assessment completed before placing on the market',
    objective:
      'Before the high-risk AI system is placed on the market or put into service, the provider has completed the conformity assessment procedure that Art. 43 prescribes for it, and records which procedure it followed and why.',
    failureModes: [
      'The system is placed on the market before the procedure is closed.',
      'For a system under Annex III point 1, the internal-control procedure is used although harmonised standards were applied only in part, which Art. 43(1) sends to the procedure with a notified body (points 2 to 8 use internal control, Art. 43(2)).',
      'No record shows which procedure applied, so the choice cannot be reviewed.',
    ],
    scope:
      'Providers of high-risk AI systems. Annex III points 2 to 8 use internal control; point 1 opts between internal control and a notified body in set circumstances. Annex I Section A systems follow the sectoral procedure; as amended, the quality management system of Art. 17 is also assessed (Art. 43(3)), and a manufacturer using a no-third-party option must have applied standards covering all Section 2 requirements. A system under both Annex I Section A and Annex III follows the sectoral procedure.',
    enforcementPoints: ['deploy'],
    verification: [
      v('inspect', 'An auditor compares the completion date with the market placement date and the procedure with the standards actually applied.'),
      v('attest', 'Where a notified body took part, its certificate and decisions are on file.'),
    ],
    evidence: [{ artefact: 'Conformity assessment record (procedure, standards applied, date of completion) and, where a notified body took part, the certificate and decisions it issued', layer: 5 }],
    family: 'lifecycle-and-change',
    secondaryFamilies: ['documentation-and-evidence'],
    derivedFrom: origin(ART_43),
    mappings: { obligations: [ART43] },
    references: [ART_43, ART_16, ART_18, ANNEX_VIII, AESIA],
    implementationNotes: [aesia('03, "Guía Evaluación de conformidad"')],
    openQuestions: [
      'Annexes VI and VII were not read, so the content of each procedure is out of scope here.',
      'Arts. 40 and 41 (standards and common specifications) were not read, so what counts as applied in full is open.',
      'When a notified body issues a certificate, Annex VIII Section A point 8 also asks for it in the registration.',
    ],
  }),

  hrp(19, {
    title: 'New conformity assessment on substantial modification, with changes pre-determined',
    objective:
      'The provider classifies each change to a high-risk AI system already assessed as a substantial modification or not, measured from the system its conformity assessment covered and not from the last release, and repeats the conformity assessment for any substantial modification. For a system that continues to learn after being placed on the market, changes the provider pre-determined at the initial conformity assessment and documented in the technical documentation are not substantial; for any other system the test is the definition of substantial modification.',
    failureModes: [
      'Engineering ships a change as minor and nobody compares it with the pre-determined changes.',
      'A continuously learning system drifts outside the documented pre-determined changes without a new assessment.',
      'Changes are compared with the last release, so a series of small steps, each of them routine, ends outside what the conformity assessment foresaw.',
      'The pre-determined changes exist only in the heads of the team and not in the technical documentation or the instructions for use.',
    ],
    scope:
      'Providers of high-risk AI systems. This is the provider side of the classification; the deployer side is AIGE-CTL-DEPLOY-007, which reads the same changes from the instructions for use.',
    enforcementPoints: ['pre_merge', 'deploy'],
    verification: [
      v('inspect', 'An auditor samples changes from the release log. Each classification names the conformity assessment and the version of the technical documentation that cover the system, the assessed value or state the change is measured from, and the pre-determined change it is compared with, if there is one. The last release is the reference only where a pre-determined change is written as a rolling limit.'),
      v('test', 'Introduce a change outside the pre-determined changes and check that it is not passed as pre-determined and goes to classification as a possible substantial modification. Then, for a parameter with a pre-determined change, ship two changes that are each inside it when compared with the release before and together outside it when measured from the assessed value: the second one goes to classification too. A change to a parameter with no pre-determined change goes to classification.'),
      v('inspect', 'A change classified as not substantial leaves the reference where it was. Only a new conformity assessment, with its technical documentation, sets a new one. The pre-determined changes in the instructions for use (Art. 13(3)(c)) change only with it.'),
    ],
    evidence: [{ artefact: 'Change classification record per change (substantial or not, measured from which assessed reference, against which pre-determined change), the description of pre-determined changes in the technical documentation, and the new assessment record when one is triggered', layer: 5 }],
    family: 'lifecycle-and-change',
    secondaryFamilies: ['risk-and-impact'],
    derivedFrom: origin(ART_43),
    mappings: { obligations: [ART43_4, ART13] },
    references: [ART_43, ART_3, ANNEX_IV, ART_13],
    openQuestions: [
      'The limb of the Art. 3(23) definition on effect on compliance or a change of intended purpose has no test in the text.',
      'Arts. 3(23) and 43(4) measure from the initial conformity assessment. The text does not say that a later assessment sets a new reference; this control reads it that way.',
      'The case where a deployer becomes the provider (Art. 25) was not read.',
    ],
  }),

  hrp(20, {
    title: 'EU declaration of conformity drawn up per system, with Annex V content',
    objective:
      'For each high-risk AI system the provider writes an EU declaration of conformity that is machine-readable and signed, on paper or electronically. It carries the Annex V information and states that the system meets the Section 2 requirements; by drawing it up the provider takes responsibility for that compliance, and it keeps the declaration up to date as appropriate.',
    failureModes: [
      'The declaration is signed before the conformity assessment is complete.',
      'An Annex V point is missing, for instance the statement on personal data where personal data are processed.',
      'The declaration is not revised after a substantial modification and no longer matches the system.',
    ],
    scope:
      'Providers of high-risk AI systems, for each system. Keeping the declaration for the retention period is AIGE-CTL-ASSURE-008.',
    enforcementPoints: ['deploy'],
    verification: [
      v('inspect', 'An auditor compares the declaration with Annex V and with the date of the conformity assessment record.'),
      v('attest', 'A named person with their function signs the declaration (Annex V point 8).'),
    ],
    evidence: [{ artefact: 'The EU declaration of conformity with the Annex V points, in a language the national authorities concerned can easily understand', layer: 5 }],
    family: 'documentation-and-evidence',
    secondaryFamilies: ['governance'],
    derivedFrom: origin(ART_47),
    mappings: { obligations: [ART47] },
    references: [ART_47, ANNEX_V, ART_16],
    openQuestions: [
      '"As appropriate" does not say when an update is due.',
      'Where harmonised standards are listed in the declaration, their status was not checked.',
    ],
  }),

  hrp(21, {
    title: 'CE marking affixed correctly, digital marking accessible',
    objective:
      'The provider affixes the CE marking to the high-risk AI system, or to its packaging or accompanying documentation where that is not possible or warranted, visibly, legibly and indelibly, uses a digital CE marking for a system provided digitally only if it can easily be accessed, and follows the marking with the identification number of the notified body where one took part.',
    failureModes: [
      'The marking is not visible, legible and indelible, and no packaging or documentation marking is used where affixing it to the system is not possible.',
      'A software-only system carries no digital marking that can easily be reached.',
      'The notified body number is missing from the marking or from promotional material that mentions meeting the CE marking requirements.',
    ],
    scope:
      'Providers of high-risk AI systems. Where other Union law also requires the marking, Art. 48(5) applies and is not elaborated here.',
    enforcementPoints: ['deploy'],
    verification: [
      v('observe', 'Open the interface or inspect the product, packaging or documentation and find the marking and the number.'),
      v('inspect', 'An auditor checks that a digital marking can be reached from the interface or a machine-readable code.'),
    ],
    evidence: [{ artefact: 'The marked system, packaging or documentation: an observable artefact, since the article names no record', layer: 5 }],
    family: 'documentation-and-evidence',
    secondaryFamilies: ['transparency'],
    derivedFrom: origin(ART_48),
    mappings: { obligations: [ART48] },
    references: [ART_48, ART_16],
    openQuestions: [
      'The general principles of CE marking that Art. 48(1) takes over from the Union product-marking rules were not read.',
      'This control is thin; a reviewer may fold it into control 020.',
    ],
  }),

  hrp(22, {
    title: 'Registration in the EU database before placing on the market',
    objective:
      'Before placing on the market or putting into service a high-risk AI system listed in Annex III (other than point 2), or a system it has concluded is not high-risk under Art. 6(3), the provider or its authorised representative registers itself and the system in the EU database with the Annex VIII information, and keeps that information up to date.',
    failureModes: [
      'A system is on the market with no database entry.',
      'The status, certificate or instructions in the entry are not updated after a recall or a change.',
      'A system the provider treats as not high-risk is not registered and the Art. 6(3) condition relied on is not recorded.',
    ],
    scope:
      'Providers of Annex III systems and of systems they conclude are not high-risk. Some entries sit in a non-public section (Art. 49(4)); Annex III point 2 systems are registered nationally. Reconciling the deployer registry is AIGE-CTL-DEPLOY-013, a different control.',
    enforcementPoints: ['deploy', 'periodic'],
    verification: [
      v('observe', 'The public database entry exists and shows the current status.'),
      v('inspect', 'An auditor compares the entry with Annex VIII and with the release history.'),
    ],
    evidence: [{ artefact: 'The EU database entry with the Annex VIII Section A information, or, for a system concluded not to be high-risk, the Section B information with the condition relied on', layer: 5 }],
    family: 'inventory',
    secondaryFamilies: ['documentation-and-evidence'],
    derivedFrom: origin(ART_49),
    mappings: { obligations: [ART49_71, ART6_3] },
    references: [ART_49, ANNEX_VIII, ART_16],
    openQuestions: [
      'Annex VIII Section B had points 7 and 9 deleted by Regulation (EU) 2026/1744, so any list of registration data for Art. 49(2) systems that cites them is out of date.',
      'Art. 71 (the EU database) and Art. 6 were not read.',
    ],
  }),

  // ----- Post-market monitoring and incidents -------------------------------
  hrp(23, {
    title: 'Post-market monitoring system and plan',
    objective:
      'The provider sets up and documents a post-market monitoring system that is proportionate to the AI technology and its risks. The system actively and systematically collects, records and analyses relevant data, including data that deployers supply, to evaluate whether the Section 2 requirements continue to be met. It rests on a plan that forms part of the technical documentation.',
    failureModes: [
      'The provider monitors only its own telemetry and has no route for data supplied by deployers.',
      'The plan exists outside the technical documentation, so Annex IV point 9 is unmet.',
      'Data are collected but never compared with the Section 2 requirements or fed into the risk analysis.',
    ],
    scope:
      'Providers of high-risk AI systems. The deployer-side monitoring plan with thresholds and owners is AIGE-CTL-DEPLOY-008, and the live status of controls is AIGE-CTL-ASSURE-005. The article excludes sensitive operational data of deployers that are law-enforcement authorities.',
    enforcementPoints: ['runtime', 'periodic'],
    verification: [
      v('inspect', 'An auditor compares the plan with the data sources Art. 72(2) names.'),
      v('test', 'Submit a deployer report and trace it to an analysis and, where needed, to the risk analysis (control 002).'),
    ],
    evidence: [{ artefact: 'Post-market monitoring plan inside the technical documentation (Annex IV point 9), with records of the data collected and the analyses made', layer: 5 }],
    family: 'monitoring-and-logging',
    secondaryFamilies: ['risk-and-impact', 'documentation-and-evidence'],
    derivedFrom: origin(ART_72),
    mappings: { obligations: [ART72, ART9, ART12], iso42001: ['A.6.2.6'] },
    references: [ART_72, ART_3, ANNEX_IV, AESIA],
    implementationNotes: [aesia('13, "Guía Vigilancia poscomercialización"')],
    openQuestions: [
      'Art. 72(3) provides for Commission guidance, including a plan template, rather than a template adopted by implementing act, so the format of the plan is not fixed.',
      'The analysis of interaction with other AI systems applies only "where relevant" and has no criterion.',
    ],
  }),

  hrp(24, {
    title: 'Serious incident report and provider investigation without altering the system',
    objective:
      'The provider reports a serious incident to the market surveillance authorities of the Member States where it occurred within the Art. 73 time limits, may file an initial incomplete report followed by a complete one, then investigates without delay, including a risk assessment and corrective action, cooperates with the authorities, and does not alter the system in a way that may affect the evaluation of causes before informing them.',
    failureModes: [
      'The clock is counted from the awareness of the provider alone, although the awareness of the deployer also starts it.',
      'The provider waits for a complete picture and files nothing, instead of an initial incomplete report.',
      'The system is rolled back or retrained before the authority is told, destroying the evidence of cause.',
    ],
    scope:
      'Providers of high-risk AI systems placed on the Union market. The incident record and reporting clocks across regimes are AIGE-CTL-DEPLOY-011; the delta kept here is the provider investigation, the initial report and the rule against altering the system. Art. 73(9) and (10) narrow reporting for providers under equivalent sectoral rules and for medical devices.',
    enforcementPoints: ['runtime'],
    verification: [
      v('test', 'Tabletop exercise: an incident with a late deployer notice, checking the clock and the filing route.'),
      v('inspect', 'An auditor reads past incident files for the step that informs the authority before the system is changed.'),
    ],
    evidence: [{ artefact: 'The serious incident report as filed, with date and authority, and the investigation record with the risk assessment and the corrective action', layer: 5 }],
    family: 'incidents-and-shutdown',
    secondaryFamilies: ['governance'],
    derivedFrom: origin(ART_73),
    mappings: { obligations: [ART73, ART73_6], iso42001: ['A.8.4'] },
    references: [ART_73, ART_3, AESIA],
    implementationNotes: [aesia('14, "Guía Gestión de Incidentes"')],
    openQuestions: [
      'Shorter limits apply for a widespread infringement or a serious incident of the Art. 3(49)(b) kind and for the death of a person; a reviewer should decide whether to state them or leave them to the article.',
      'Art. 73(7) provides for Commission guidance; whether it has been issued was not checked.',
    ],
  }),
];
