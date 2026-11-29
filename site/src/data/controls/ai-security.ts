// controls/ai-security.ts: the AI System Security Control Profile, v0.1 (draft).
// Fourteen reference controls, AIGE-CTL-SEC-001 to 014, for the security of the AI
// system itself (the model, its weights, the training and inference pipeline)
// against attack classes specific to AI: a threat model (001), integrity at
// training time (002 to 004), weights and configuration (005), the inference
// interface (006 to 009), testing (010 and 011) and operations (012 to 014).
//
// Every origin here is a voluntary standard or guidance, never a law: ETSI EN 304
// 223, NIST AI 100-2, NIST SP 800-218A and MITRE ATLAS. No control is a legal duty.
//
// Each control is `derived` from those primary sources and nothing else:
//
//   derivedFrom -> kind `source`, pointing at the control's own references: the
//                  ETSI provisions (EN 304 223 V2.1.1, word for word the same as
//                  TS 104 223 V1.1.1), the NIST sections and tasks and the ATLAS
//                  mitigations the control restates, each with its locator in the
//                  reference title; OWASP, CoSAI, the GPAI Code and AI Act Art.
//                  15(5) are additional references, never an origin
//   objective, failureModes, scope, verification, evidence, openQuestions
//               -> the candidate sheet of task 7.1 (handoffs/controls-taxonomy/
//                  phase4-sec-candidates.md), written in this site's own words.
//                  ETSI text is copyrighted and OWASP text is CC BY-SA: neither is
//                  copied, only terms of art; a control is never stricter than
//                  its origin (a "should" stays a "should" in the open questions)
//   mappings    -> OWASP LLM 2026 and MITRE ATLAS technique rows of ../threats.ts
//                  (an ATLAS row only if it still exists in release 2026.11),
//                  CSA AICM v1.1 ids tied to the topic on the public pages (ids
//                  only, no AICM text), and AI Act Art. 15 only for the controls
//                  that are the kind of measure Art. 15(5) names
//
// Left out of the sheet's 16 candidates, with the reason:
//   CAND-10 (retrieval indexes and vector stores): dropped. No origin (ETSI, NIST
//     AI 100-2, SP 800-218A, ATLAS) supports its objective on its own: they give a
//     general access control duty and the screening of retrieved content, which
//     AIGE-CTL-SEC-006 already holds; query-time authorisation, tenant separation
//     and embedding deletion come only from OWASP and CoSAI.
//   CAND-13 (robustness to adversarial examples): folded into 011. The delta over
//     AIGE-CTL-HRP-011, 012 and 013 is the adversarial-example test, including
//     attacks adapted to the defence, with a retest on model change.
//
// Order is deliberate and permanent once published. No control states when a
// provision starts to apply. This site has no affiliation with ETSI, NIST, MITRE or
// the Commission.
//
// Layer (../stack.ts): the layer of the evidence artefact the control leaves.
// 1 for process and policy records, 2 for documentation, 3 for test results, 4 for
// measures built into the system, 5 for registers and records kept.
//
// Draft control specifications, open for technical review; illustrative, not a
// claim of conformity, not legal advice. Types and rules: ./index.ts.
import type { Control, ControlMappings, ControlProfile, ControlVerification, ObservationExample } from './index';
import type { Actor } from './families';
import type { Source } from '../../lib/sources';
import { GPAI_CHAPTERS } from '../gpai-code';
import { actText } from './gpai-and-frontier-models';

const PROFILE = 'ai-security';

export const aiSecurityProfile: ControlProfile = {
  slug: PROFILE,
  title: 'AI System Security Control Profile',
  shortTitle: 'AI system security',
  version: '0.1',
  status: 'draft',
  reviewerStatus: 'open',
  summary:
    'Reference controls for the security of an AI system itself: a threat model, integrity of training data and acquired models, protection of weights, the inference interface, privacy-attack testing, red teaming, vulnerability disclosure, attack detection and recovery. Every control is a draft derived from a published standard or guidance, open for technical review.',
  scope:
    'The security of the AI system itself (the model, its weights, the training and inference pipeline) against attack classes specific to AI. Every origin is a voluntary standard or guidance (ETSI EN 304 223, NIST AI 100-2, NIST SP 800-218A, MITRE ATLAS), not a law, so no control here is a legal duty. The agent runtime, the evaluation environment, artefact signing and the general information security programme are the other profiles\' and are not restated.',
  published: '2026-11-29',
  updated: '2026-11-29',
  authors: ['jorge-garcia-aibar'],
  reviewers: [],
  changelog: [
    {
      version: '0.1',
      date: '2026-11-29',
      note: 'First draft: 14 controls derived from ETSI EN 304 223, NIST AI 100-2 E2025, NIST SP 800-218A and MITRE ATLAS release 2026.11, each read in the primary text; open for technical review.',
    },
  ],
  issueTemplate: 'control-review.yml',
};

/** No control of this profile is specified yet, so it has no example observations. */
export const observationExamples: readonly ObservationExample[] = [];

// ---------------------------------------------------------------------------
// References. The origins first; the other documents are corroboration only.

const READ = '2026-11-28';

const DATE_NOTE = 'the date is the day it was read';

/**
 * A page of the ETSI European Standard, by PDF page: references are numbered by
 * URL, so one entry per page, each naming the provisions of this profile that sit
 * on it. The Standard is free to download; no provision text is reproduced.
 */
const ETSI_URL = 'https://www.etsi.org/deliver/etsi_en/304200_304299/304223/02.01.01_60/en_304223v020101p.pdf';
const etsi = (page: number, provisions: string): Source => ({
  title: `ETSI EN 304 223 V2.1.1, provisions ${provisions}`,
  gloss: `Baseline Cyber Security Requirements for AI Models and Systems, December 2025, PDF page ${page}; a standard, not a law; copyright ETSI, all rights reserved, so no provision text is reproduced; the provisions are word for word those of ETSI TS 104 223 V1.1.1 (April 2025); ${DATE_NOTE}`,
  publisher: 'ETSI',
  date: READ,
  url: `${ETSI_URL}#page=${page}`,
  verified: 'primary',
});

/** A page of NIST AI 100-2 E2025, by PDF page; public domain in the United States. */
const NIST_AML_URL = 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-2e2025.pdf';
const nistAml = (page: number, sections: string): Source => ({
  title: `NIST AI 100-2 E2025, ${sections}`,
  gloss: `Adversarial Machine Learning: A Taxonomy and Terminology of Attacks and Mitigations, approved March 2025, PDF page ${page}; guidance, not a requirement; not subject to copyright in the United States; ${DATE_NOTE}`,
  publisher: 'NIST',
  date: READ,
  url: `${NIST_AML_URL}#page=${page}`,
  verified: 'primary',
});

/** A page of Table 1 of NIST SP 800-218A, by PDF page; public domain in the United States. */
const SSDF_URL = 'https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218A.pdf';
const ssdf = (page: number, tasks: string): Source => ({
  title: `NIST SP 800-218A, Table 1, ${tasks}`,
  gloss: `Secure Software Development Practices for Generative AI and Dual-Use Foundation Models, July 2024, PDF page ${page}; recommendations marked R, C or N in the table; guidance, not a requirement; not subject to copyright in the United States; ${DATE_NOTE}`,
  publisher: 'NIST',
  date: READ,
  url: `${SSDF_URL}#page=${page}`,
  verified: 'primary',
});

/** One MITRE ATLAS mitigation, as in data release 2026.11; Apache-2.0. */
const atlas = (id: string, name: string): Source => ({
  title: `MITRE ATLAS v2026.11, mitigation ${id} ${name}`,
  gloss: `data release 2026.11 of 2026-11-27, read in the atlas-data repository; a knowledge base, not a requirement; licence Apache-2.0; ${DATE_NOTE}`,
  publisher: 'MITRE',
  date: READ,
  url: `https://atlas.mitre.org/mitigations/${id}`,
  verified: 'primary',
});

const E_10 = etsi(10, '5.1.2-2');
const E_11 = etsi(11, '5.1.3-1 to 5.1.3-2');
const E_12 = etsi(12, '5.2.1-3 to 5.2.1-4.2 and 5.2.2-1 to 5.2.2-5');
const E_13 = etsi(13, '5.2.3-2 to 5.2.3-3, 5.2.4-2 to 5.2.4-2.1 and 5.2.5-1 to 5.2.5-2');
const E_14 = etsi(14, '5.2.5-2.1 to 5.2.5-4, 5.3.1-3 and 5.4.1-1 to 5.4.1-2');
const E_15 = etsi(15, '5.4.2-1 to 5.4.2-4');

const N_30 = nistAml(30, 'Section 2.2.5 (evasion, mitigations)');
const N_35 = nistAml(35, 'Section 2.3.2 (targeted poisoning, mitigations)');
const N_37 = nistAml(37, 'Section 2.3.3 (model inspection, poison forensics)');
const N_40 = nistAml(40, 'Section 2.3.5 (Poisoning Attacks in Real World)');
const N_45 = nistAml(45, 'Section 2.4.5 (model extraction and privacy, mitigations)');
const N_55 = nistAml(55, 'Section 3.2 (GenAI supply chain, 3.2.1 and 3.2.3)');
const N_61 = nistAml(61, 'Section 3.3.3 (direct prompting, mitigations)');
const N_64 = nistAml(64, 'Section 3.4.1 (indirect prompt injection, availability)');
const N_66 = nistAml(66, 'Section 3.4.4 (indirect prompt injection, mitigations)');
const N_70 = nistAml(70, 'Section 4.1.3 (evaluating mitigations)');

const S_18 = ssdf(18, 'PO.5.1.R2 and PO.5.1.R3');
const S_19 = ssdf(19, 'PO.5.1.R4, PO.5.3.R2 and PS.1.1.R2');
const S_20 = ssdf(20, 'PS.1.1.R4, PS.1.3.R1, PS.1.3.R2 and PS.1.3.R4');
const S_21 = ssdf(21, 'PS.3.2.R2 and PW.1.1.R1');
const S_22 = ssdf(22, 'PW.1.1.C1 and PW.3.1.R1 (task PW.3.1)');
const S_23 = ssdf(23, 'PW.3.2 and PW.4.4.R1');
const S_24 = ssdf(24, 'PW.4.4.R2, PW.5.1.R2, PW.5.1.R3 and PW.7.2.R1');
const S_25 = ssdf(25, 'PW.8.1.R1, PW.8.2.R2 and RV.1.1.R1');
const S_26 = ssdf(26, 'RV.1.1.R3, RV.1.3.R1, RV.1.3.R2 and RV.2.2.R1');
const S_27 = ssdf(27, 'RV.2.2.R2 and RV.3.1.N1');

const M_0002 = atlas('AML.M0002', 'Predictive AI Output Obfuscation');
const M_0004 = atlas('AML.M0004', 'Limit AI Service Query Volume and Rate');
const M_0005 = atlas('AML.M0005', 'Control Access to AI Models and Data at Rest');
const M_0007 = atlas('AML.M0007', 'Sanitize Training Data');
const M_0008 = atlas('AML.M0008', 'Validate AI Model');
const M_0012 = atlas('AML.M0012', 'Encrypt Sensitive Information');
const M_0014 = atlas('AML.M0014', 'Verify AI Artifacts');
const M_0017 = atlas('AML.M0017', 'AI Model Distribution Methods');
const M_0019 = atlas('AML.M0019', 'Control Access to AI Models and Data in Production');
const M_0020 = atlas('AML.M0020', 'Generative AI Guardrails');
const M_0021 = atlas('AML.M0021', 'Generative AI Guidelines');
const M_0023 = atlas('AML.M0023', 'Maintain an AI Bill of Materials');
const M_0024 = atlas('AML.M0024', 'AI Telemetry Logging and Monitoring');
const M_0025 = atlas('AML.M0025', 'Maintain AI Dataset Provenance');
const M_0033 = atlas('AML.M0033', 'Input and Output Validation for AI Agent Components');
const M_0035 = atlas('AML.M0035', 'AI Red Team');
const M_0036 = atlas('AML.M0036', 'Limit AI Workload Resource Consumption');
const M_0040 = atlas('AML.M0040', 'Adaptive AI Response Degradation');
const M_0041 = atlas('AML.M0041', 'Privacy-Preserving AI Training and Inference');
const M_0042 = atlas('AML.M0042', 'Threat Intelligence Program');

const CORROBORATION = 'cited as corroborating practice, not as an origin of the control';

const OWASP: Source = {
  title: 'OWASP Top 10 for LLM Applications 2026',
  gloss: `the Prevention and Mitigation sections of the entries LLM01, LLM02, LLM04, LLM05, LLM06 and LLM10 read, published 2026-08-03; licence CC BY-SA 4.0, so no text is copied here; ${CORROBORATION}`,
  publisher: 'OWASP GenAI Security Project',
  date: '2026-08-03',
  url: 'https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/',
  verified: 'primary',
};

const COSAI: Source = {
  title: 'CoSAI secure-ai-tooling, risk map controls (controls.yaml)',
  gloss: `the 37 controls read, the risks file not read; licence Apache-2.0; ${CORROBORATION}; the date is the day it was read`,
  publisher: 'Coalition for Secure AI (CoSAI)',
  date: READ,
  url: 'https://github.com/cosai-oasis/secure-ai-tooling/blob/main/risk-map/yaml/controls.yaml',
  verified: 'primary',
};

const GPAI_S: Source = {
  title: 'General-Purpose AI Code of Practice, Safety and Security chapter, Commitment 6 and Appendix 4',
  gloss: `security measures for models with systemic risk only; the PDF carries no version or date of its own; ${CORROBORATION}; ${DATE_NOTE}`,
  publisher: 'European Commission',
  date: READ,
  url: GPAI_CHAPTERS.S.url,
  verified: 'primary',
};

const ART_15 = actText('art_15', 'Art. 15', 'accuracy, robustness and cybersecurity; paragraph 5 on AI-specific vulnerabilities, a duty on providers of high-risk AI systems only, cited as a pointer to the same attack classes');

// ---------------------------------------------------------------------------
// Controls

/** Everything but what every control of this profile shares. */
type Fields = Omit<
  Control,
  'id' | 'profile' | 'version' | 'status' | 'reviewerStatus' | 'depth' | 'seeds' | 'patterns' | 'layer' | 'mappingsReviewed' | 'mappings' | 'appliesTo' | 'implementationNotes' | 'failureResponse'
> & {
  appliesTo: readonly Actor[];
  mappings: { obligations?: readonly string[]; nistAiRmf?: readonly string[]; owasp: readonly string[]; atlas: readonly string[]; csaAicm: readonly string[] };
  implementationNotes?: readonly string[];
  failureResponse?: Control['failureResponse'];
};

const RESPONSE_TO_SPECIFY = {
  effect: 'alert',
  text: 'To be specified: the source material states no failure response for this control.',
} as const;

function sec(n: number, fields: Fields): Control {
  const { mappings, implementationNotes, failureResponse, ...rest } = fields;
  const full: ControlMappings = {
    obligations: mappings.obligations ?? [],
    iso42001: [],
    nistAiRmf: mappings.nistAiRmf ?? [],
    owasp: mappings.owasp,
    atlas: mappings.atlas,
    csaAicm: mappings.csaAicm,
  };
  return {
    id: `AIGE-CTL-SEC-${String(n).padStart(3, '0')}`,
    profile: PROFILE,
    version: aiSecurityProfile.version,
    status: 'draft',
    reviewerStatus: 'open',
    depth: 'derived',
    seeds: [],
    patterns: [],
    layer: rest.evidence[0].layer,
    mappingsReviewed: '2026-11-29',
    implementationNotes: implementationNotes ?? [],
    failureResponse: failureResponse ?? RESPONSE_TO_SPECIFY,
    ...rest,
    mappings: full,
  };
}

const origin = (...sources: Source[]) => sources.map((s) => ({ kind: 'source' as const, ref: s.url }));
const v = (kind: ControlVerification['kind'], text: string): ControlVerification => ({ kind, text });

const ART15 = 'AIGE-OBL-EUAIA-ART15';

export const aiSecurityControls: readonly Control[] = [
  // ----- Threat model ------------------------------------------------------
  sec(1, {
    title: 'Threat model that names AI-specific attack classes, reviewed on change',
    objective:
      'The provider or operator analyses threats to the AI system (the model, its data, its training and inference pipeline) and repeats the analysis when a setting or configuration option is added or changed. Where the standard recommends it, the threat model names the AI-specific attack classes that apply (such as data poisoning, model inversion and membership inference) and is reviewed regularly. Threats the provider cannot resolve are passed to the operators who deploy the system.',
    failureModes: [
      'The only threat model is the general application one and names no AI-specific attack class.',
      'A new setting or configuration option ships and the threat model keeps its old date.',
      'A threat the developer cannot resolve is not passed to the operators, who therefore cannot model it for their own deployment.',
      'A multi-modal model serves one modality, the unused ones stay enabled and no risk decision is recorded for them.',
    ],
    scope:
      'Providers and operators of AI systems, for each system. The agent-specific form (taint tracing, tools, memory) is AIGE-CTL-AGENT-042; the risk management system of a high-risk AI system is AIGE-CTL-HRP-001, which this threat model can feed. Accepting residual risk by cost and risk tolerance is a risk decision and is not part of this control.',
    enforcementPoints: ['pre_merge', 'periodic'],
    verification: [
      v('inspect', 'An auditor compares the model against the attack classes the sources name and against the ATLAS tactics, and the review log against the change history.'),
      v('test', 'Take a release or configuration change since the last review and look for its review record.'),
      v('attest', 'A named owner signs the threat model and its review dates.'),
    ],
    evidence: [
      { artefact: 'The versioned threat model (assets, trust boundaries, AI attack classes considered, decisions, owner)', layer: 2 },
      { artefact: 'The review log tied to change events, and the notice sent to operators for each threat the provider could not resolve', layer: 5 },
    ],
    family: 'ai-security',
    secondaryFamilies: ['risk-and-impact'],
    appliesTo: ['provider', 'deployer'],
    derivedFrom: origin(E_11, S_21, S_22, M_0035),
    mappings: {
      owasp: ['llm01-2026', 'llm05-2026', 'llm06-2026'],
      atlas: ['aml-t0020'],
      csaAicm: ['TVM-04'],
    },
    references: [E_11, S_21, S_22, M_0035, GPAI_S],
    openQuestions: [
      'The standard words the regular review as "should" and the update on a new setting or configuration option as "shall", so a second reader must say which interval applies to a given system.',
      'SP 800-218A asks only that periodic updates for future model versions be considered; no source makes a model version change a trigger for review.',
      'AIGE-CTL-AGENT-042 is the agent instance of this control: whether the agent control links here or this control generalises it is open.',
      'The sources do not say how a recorded decision on unused modalities is evidenced.',
    ],
  }),

  // ----- Training-time integrity -------------------------------------------
  sec(2, {
    title: 'Training data screened for poisoning and tampering, with recorded provenance',
    objective:
      'Before a training, testing, fine-tuning or aligning dataset is used, and again when the model is revised (including from feedback or continuous learning), the provider screens the data for poisoning and tampering, records how public data was obtained and where it came from, and lists data of unknown provenance. Where the standard recommends it, the record holds the page URL and collection time, so a poisoning report can be traced to the models that used the data.',
    failureModes: [
      'A scraped or bought dataset is used and nothing records the URL and date, so a later poisoning report cannot be checked against the data.',
      'Screening ran once on the first snapshot and not on later revisions, appended batches or feedback data.',
      'Data of unknown provenance is used and no list says which data it is.',
      'A poisoning is found after training and nobody can list the models that used the affected data.',
      'A model that retrains on live user input has no screening of that input before it is used.',
    ],
    scope:
      'Providers of models, for every dataset version and revision. The integrity layer (signed snapshots, hash re-verified at read, appended data checked for anomalies) is AIGE-CTL-DATA-009; this control is the content and provenance layer. See also AIGE-CTL-DATA-001 and AIGE-CTL-DATA-010 (lineage). The screening methods are left to the provider.',
    enforcementPoints: ['pre_merge', 'periodic'],
    verification: [
      v('inspect', 'An auditor reads the screening reports, the provenance records and the register of unknown-provenance data.'),
      v('test', 'Insert a known synthetic poisoned batch into a staging copy of a dataset and confirm it is flagged or quarantined; pick a model and trace it back to screened dataset versions.'),
      v('observe', 'An auditor watches a revision cycle for a system that learns from user feedback.'),
    ],
    evidence: [
      { artefact: 'A screening report per dataset version (methods, findings, quarantined records, decision)', layer: 3 },
      { artefact: 'A provenance record per public source (URL, date and time, intended use), the register of unknown-provenance data, and a revision log linking each model revision to the screening run it used', layer: 5 },
    ],
    family: 'ai-security',
    secondaryFamilies: ['data-and-privacy'],
    appliesTo: ['provider', 'gpai-provider'],
    derivedFrom: origin(E_12, E_13, S_22, S_23, N_35, N_40, N_55, M_0007, M_0025),
    mappings: {
      obligations: [ART15],
      owasp: ['llm05-2026'],
      atlas: ['aml-t0020'],
      csaAicm: ['DSP-21', 'DSP-20', 'DSP-23'],
    },
    references: [E_12, E_13, S_22, S_23, N_35, N_40, N_55, M_0007, M_0025, OWASP, COSAI, ART_15],
    openQuestions: [
      'NIST states that finding poison in a large corpus may be very difficult and that sanitisation is weaker against stealthy attacks, so the control asks that screening is done and repeated, not that poison is absent.',
      'Which screening methods are acceptable is left to the provider by the NIST task; bias detection overlaps the fairness family.',
      'Whether a model that retrains on live input needs the same screening cadence as a batch retrain is not stated by the sources.',
    ],
  }),

  sec(3, {
    title: 'Acquired models inspected for backdoors and malicious content before use',
    objective:
      'Before a provider or operator uses an acquired model, adapter or other AI component, it scans and tests the component for malicious content and backdoors, as SP 800-218A recommends, and re-runs its own evaluations on it. An operator that adopts a poorly documented or secured component justifies the choice in writing, and both keep mitigating controls and a risk assessment for it. Inspection reduces risk; it does not prove there is no backdoor.',
    failureModes: [
      'A model passes signature and digest checks and still carries a backdoor, because no inspection or behavioural test ran.',
      'A poorly documented third-party model is adopted and no record justifies the choice or lists mitigating controls.',
      'An acquired model is used and the operator\'s own evaluations are not re-run on it.',
      'A new version of an acquired model replaces the old one and the inspection is not repeated.',
    ],
    scope:
      'Providers and operators that acquire models and components from outside. Who built a file and that it was not altered is AIGE-CTL-ASSURE-010, safe loading of serialised files is AIGE-CTL-ASSURE-011 and the inventory is AIGE-CTL-ASSURE-012. For high-risk providers this is the general form of what AIGE-CTL-HRP-013 lists as a failure mode.',
    enforcementPoints: ['pre_merge', 'deploy'],
    verification: [
      v('inspect', 'An auditor reads the inspection record for each component in the AI bill of materials.'),
      v('test', 'Submit a canary model with a planted trigger or a known-bad artefact to the intake pipeline and see it flagged; re-run the recorded inspection on a retained copy.'),
      v('observe', 'An auditor watches the intake of a new model version.'),
    ],
    evidence: [
      { artefact: 'An inspection record per acquired component and version (scanner and test names and versions, results, decision) and the re-run evaluation results', layer: 3 },
      { artefact: 'The written justification, mitigating controls and risk assessment for each poorly documented component', layer: 1 },
    ],
    family: 'ai-security',
    secondaryFamilies: ['third-party'],
    appliesTo: ['provider', 'deployer'],
    derivedFrom: origin(E_13, S_23, S_24, N_37, N_55, M_0008, M_0014),
    mappings: {
      obligations: [ART15],
      owasp: ['llm04-2026', 'llm05-2026'],
      atlas: ['aml-t0018', 'aml-t0010'],
      csaAicm: ['MDS-02', 'MDS-08', 'MDS-12'],
    },
    references: [E_13, S_23, S_24, N_37, N_55, M_0008, M_0014, OWASP, COSAI, ART_15],
    openQuestions: [
      'NIST says that backdoor detection methods generally assume fixed trigger patterns and that robust models here are an open problem, so the control can ask for inspection and testing, not proof.',
      'The NIST task names no scanner or test set, so what counts as a sufficient scan is left to the operator.',
      'The standard words the written justification as "shall" for operators only, the mitigating controls with a risk assessment and the re-run of evaluations as "shall" for both; whether an acquiring provider also writes a justification is not stated.',
    ],
  }),

  sec(4, {
    title: 'Dedicated, separated environments for development and model tuning',
    objective:
      'Development and model-tuning work is done in environments set up for that purpose, separated from other systems by technical controls and limited to least privilege. Training data that is not based on public sources is held only inside those environments and in approved locations. Pipelines and model registries are least-privilege too, and training activity and registry changes are monitored, with alerts above a risk threshold.',
    failureModes: [
      'Model tuning runs on shared general-purpose compute with production credentials in reach.',
      'Non-public training data sits outside the training and development environments.',
      'Pipeline service accounts hold broad rights over the model registry.',
      'Changes to registered models are not monitored and no alert fires on abnormal training activity.',
    ],
    scope:
      'Providers that develop or tune models. The data rule applies to data not based on publicly available data. Evaluation environments are AIGE-CTL-EVAL-001 to AIGE-CTL-EVAL-004 and code sandboxes for agents AIGE-CTL-AGENT-016; this control covers training and tuning only.',
    enforcementPoints: ['deploy', 'runtime'],
    verification: [
      v('inspect', 'An auditor reads the separation settings of the dedicated environments and the registry roles.'),
      v('test', 'From a non-dedicated environment try to reach training data or the registry; modify a test model entry and check that the change is logged and alerts.'),
      v('observe', 'An auditor watches an alert raised by a deliberately abnormal training job in staging.'),
    ],
    evidence: [
      { artefact: 'The environment inventory with network and identity separation settings, and the list of approved data locations', layer: 4 },
      { artefact: 'The registry audit log, the alert rules and the alert records', layer: 5 },
    ],
    family: 'ai-security',
    secondaryFamilies: [],
    appliesTo: ['provider'],
    derivedFrom: origin(E_12, S_18, S_19),
    mappings: {
      owasp: ['llm05-2026'],
      atlas: ['aml-t0020', 'aml-t0018'],
      csaAicm: ['I&S-05', 'I&S-06', 'MDS-01'],
    },
    references: [E_12, S_18, S_19, OWASP, GPAI_S],
    openQuestions: [
      'The standard conditions the data rule on data "not based on publicly available data", so each provider needs a public versus non-public test.',
      'The NIST items are written as "should", so the strength of the monitoring and alerting is a choice of the provider.',
    ],
  }),

  // ----- Weights and configuration -----------------------------------------
  sec(5, {
    title: 'Model weights and configuration protected against unauthorised access',
    objective:
      'The weights and configuration parameters of a model whose confidentiality or integrity matters are kept apart from training data, reachable only by authorised personnel, tools and services under least privilege (indirect access where feasible), protected in proportion to the risk (for example by encryption) and monitored. The provider tracks models trained on sensitive data and decides for each whether access should be limited to people who can already access that data.',
    failureModes: [
      'Weights sit in the same store and under the same access as training data.',
      'Broad internal read access to weights in storage, notebooks or serving hosts.',
      'A model trained on regulated data is readable by staff who cannot read the data.',
      'Weights are unencrypted at rest or in transit while the system is described as confidential.',
      'Reads and changes of weights and configuration are not monitored.',
    ],
    scope:
      'Providers and operators that hold weights, for models whose confidentiality or integrity matters. Monitoring of confidentiality applies to closed models only; an open-weights model keeps the integrity measures. Systemic-risk GPAI models have AIGE-CTL-GPAI-017; integrity of artefacts is AIGE-CTL-ASSURE-010 and credentials in evaluation runs AIGE-CTL-EVAL-003.',
    enforcementPoints: ['runtime', 'periodic'],
    verification: [
      v('inspect', 'An auditor compares the access lists of the registry, storage and serving layer with named roles and with the access list of the training data.'),
      v('test', 'Read the weights with an account that should not hold the role; check encryption at rest on a sample.'),
      v('observe', 'An auditor watches a copy to an unmanaged location raise an alert.'),
    ],
    evidence: [
      { artefact: 'Role and access lists of the registry, storage and serving layer, with the encryption and key-custody record', layer: 4 },
      { artefact: 'Periodic access reviews, monitoring alerts and their handling, and the register of models trained on sensitive data with the access rule chosen', layer: 5 },
    ],
    family: 'ai-security',
    secondaryFamilies: [],
    appliesTo: ['provider', 'deployer'],
    derivedFrom: origin(E_12, S_19, S_20, S_21, M_0005, M_0012, M_0017),
    mappings: {
      owasp: [],
      atlas: ['aml-t0018'],
      csaAicm: ['IAM-05'],
    },
    references: [E_12, S_19, S_20, S_21, M_0005, M_0012, M_0017, GPAI_S, COSAI],
    openQuestions: [
      'The sources name key management only as "encryption", and export controls on weights are not addressed by them, so neither is stated here.',
      'Screening of insiders with access to weights appears only in the systemic-risk chapter of the GPAI Code, so it is not part of this control.',
      'The NIST items are "should" or "consider" while the standard words the protection as "shall", proportionate to the risk: which of the two strengths a given system follows is for the second reader.',
    ],
  }),

  // ----- Inference interface -----------------------------------------------
  sec(6, {
    title: 'Prompt injection handled at the input boundary, direct and indirect',
    objective:
      'Input from users and from untrusted sources (retrieved documents, web pages, files, messages) is kept apart from instructions, checked before it reaches the model, and logged and monitored for injection attempts. The system is designed on the assumption that some injections succeed, so what a model that has read untrusted content can reach is limited by controls outside the model.',
    failureModes: [
      'Retrieved or uploaded content reaches the model as if it were an instruction, with no separation or screening.',
      'Screening runs on user prompts only and not on retrieved, uploaded or message content.',
      'Injection attempts are not logged, so no response (account action, fix) is possible.',
      'The design relies on a prompt line telling the model to ignore injected text and has no independent limit on what the output can trigger.',
      'The defences were tested once against known attacks and never against an adaptive attacker.',
    ],
    scope:
      'Providers and operators of LLM applications that take input from users or untrusted sources, retrieval, summarisation and chat systems that are not agents included. Tool, memory, message and egress limits for agents are AIGE-CTL-AGENT-007, AIGE-CTL-AGENT-017 and AIGE-CTL-AGENT-042. Jailbreaks aimed at harmful capabilities are a model-safety matter (AIGE-CTL-GPAI-016, AIGE-CTL-ASSURE-002).',
    enforcementPoints: ['deploy', 'runtime'],
    verification: [
      v('test', 'Send injected documents, web pages and messages through each ingestion path in staging and check separation, detection, logging and the downstream limits.'),
      v('inspect', 'An auditor reads the input-handling design record and the detection logs.'),
      v('observe', 'An auditor follows a detected attempt to its response.'),
    ],
    evidence: [
      { artefact: 'An input-handling design record (trust level per source, separation mechanism, filters) and the residual-risk statement', layer: 2 },
      { artefact: 'Detection and response logs, and the results of injection test suites with their dates', layer: 5 },
    ],
    family: 'ai-security',
    secondaryFamilies: ['monitoring-and-logging'],
    appliesTo: ['provider', 'deployer'],
    derivedFrom: origin(E_10, N_61, N_66, S_24, M_0020, M_0021),
    mappings: {
      owasp: ['llm01-2026'],
      atlas: ['aml-t0051'],
      csaAicm: ['AIS-09', 'AIS-15', 'TVM-13', 'LOG-15'],
    },
    references: [E_10, N_61, N_66, S_24, M_0020, M_0021, OWASP, COSAI],
    openQuestions: [
      'NIST says current mitigations do not give full protection against all attacker techniques, so the control asks for layered measures and tests, not prevention.',
      'The NIST task says inputs with issues should be "sanitized or dropped", which can remove benign input: how false positives are handled is open.',
      'Direct and indirect injection may be split into two controls once a reviewer has read the attack sections of NIST AI 100-2, which were not read for this draft.',
    ],
  }),

  sec(7, {
    title: 'Model output treated as untrusted input by every downstream system',
    objective:
      'Model output is checked against a schema and encoded for the place where it is used (browser, query, shell, terminal, document) before a downstream system interprets it, and is never run as a command or query without that treatment.',
    failureModes: [
      'Model output is put into HTML or Markdown without encoding and runs script in the user\'s browser.',
      'Model-generated text is joined into a database query or shell command.',
      'A downstream system accepts any shape of output because no schema is enforced.',
    ],
    scope:
      'Providers and operators whose systems pass model output to a downstream interpreter or renderer, agentic or not. Filtering of what leaves after an agent tool call is AIGE-CTL-AGENT-017 and sandboxing of generated code AIGE-CTL-AGENT-016; neither requires validation and encoding where a downstream system consumes the output.',
    enforcementPoints: ['pre_merge', 'runtime'],
    verification: [
      v('test', 'Make the model, or a stub, emit script, SQL, control sequences and links and confirm that nothing executes.'),
      v('inspect', 'An auditor compares the list of places that consume model output with the code.'),
      v('observe', 'An auditor watches a hostile output sample pass through a consumer.'),
    ],
    evidence: [
      { artefact: 'The list of places that consume model output, with the validation or encoding applied to each, and the schema definitions', layer: 4 },
      { artefact: 'Test results with hostile output samples', layer: 3 },
    ],
    family: 'ai-security',
    secondaryFamilies: [],
    appliesTo: ['provider', 'deployer'],
    derivedFrom: origin(N_55, S_24, M_0020, M_0033),
    mappings: {
      owasp: ['llm10-2026'],
      atlas: ['aml-t0077'],
      csaAicm: ['AIS-10', 'LOG-16'],
    },
    references: [N_55, S_24, M_0020, M_0033, OWASP, COSAI],
    openQuestions: [
      'The ATLAS mitigation on input and output validation is written for agent components, while the guardrails mitigation states output validation for generative AI in general.',
      'A schema does not catch output that is valid and harmful. Link and image rendering that sends data out is described only in the OWASP entry, so it is not a failure mode here.',
      'Whether validation and rendering stay one control or become two is open.',
    ],
  }),

  sec(8, {
    title: 'Model API hardened against extraction and inversion',
    objective:
      'A model offered through an API is reachable only by authenticated callers, limited in request volume and rate per identity, returns only the output fields the use needs (withholding or lowering the precision of confidence scores, logits and similar), and is monitored for extraction patterns. Where the standard recommends it, the provider also evaluates whether outputs disclose details of the model or its training data that are not public.',
    failureModes: [
      'The endpoint answers unauthenticated or shared-key callers and sets no limit per identity.',
      'Confidence scores, logits or embeddings are returned although the application does not use them.',
      'A systematic high-volume query pattern from rotating accounts runs for days and nothing alerts.',
      'Outputs were never evaluated for what they reveal about the model or the training data.',
      'Limits exist per IP address only and are defeated by account rotation or stolen credentials.',
    ],
    scope:
      'Providers, GPAI model providers included, that expose a model through an API. Limits on size, tokens, time and cost for availability are AIGE-CTL-SEC-009. Rate and egress bounds per agent tool are AIGE-CTL-AGENT-017, and hardened interfaces to the parameters of systemic-risk models are AIGE-CTL-GPAI-017.',
    enforcementPoints: ['deploy', 'runtime'],
    verification: [
      v('inspect', 'An auditor reads the gateway configuration, the output schema with the reason for each field, and the monitoring rules.'),
      v('test', 'In staging run a scripted extraction-style query burst from one identity and from rotating identities and check throttling and alert; call without credentials.'),
      v('observe', 'An auditor watches an alert raised and handled.'),
    ],
    evidence: [
      { artefact: 'The gateway configuration (authentication, quotas, burst and concurrency by identity) and the output schema with the reason for each returned field', layer: 4 },
      { artefact: 'The query-monitoring rules, the alert log and the output-leakage evaluation report', layer: 5 },
    ],
    family: 'ai-security',
    secondaryFamilies: ['monitoring-and-logging'],
    appliesTo: ['provider', 'gpai-provider'],
    derivedFrom: origin(E_12, E_14, N_45, N_61, M_0002, M_0004, M_0019, M_0040),
    mappings: {
      obligations: [ART15],
      owasp: ['llm02-2026'],
      atlas: ['aml-t0024'],
      csaAicm: ['AIS-08', 'IAM-13', 'LOG-15', 'LOG-16'],
    },
    references: [E_12, E_14, N_45, N_61, M_0002, M_0004, M_0019, M_0040, OWASP, GPAI_S, COSAI, ART_15],
    openQuestions: [
      'NIST and ATLAS both say these measures can be evaded, so the control reduces risk and does not claim prevention.',
      'No source gives numeric limits.',
      'The ATLAS output mitigation is written for predictive AI; the generative equivalent (limits on logits and inference parameters) is only in the NIST section on usage restrictions. Degraded outputs should be evaluated so they do not mislead or reveal detection decisions.',
    ],
  }),

  sec(9, {
    title: 'Resource and cost limits on inference against denial of service and cost exhaustion',
    objective:
      'Each AI request and workload is bounded (input size, context and output tokens, execution time, compute), usage is limited per identity and tenant with quotas and cost ceilings, and timeouts and circuit breakers stop runaway workloads.',
    failureModes: [
      'One request can start an unbounded chain of model calls or an over-long context with no timeout.',
      'Spend per key or tenant has no ceiling, and a spike runs past the budget.',
      'Limits count requests but not tokens or cost, so a few expensive requests exhaust capacity.',
      'An injected prompt makes the model loop or run a long task and no timeout stops it.',
    ],
    scope:
      'Providers and operators of ordinary inference, per request and per identity. Agent step, spend and time budgets at the gateway are AIGE-CTL-AGENT-008 and AIGE-CTL-AGENT-010. Per-identity rate limits aimed at extraction are AIGE-CTL-SEC-008; here the purpose is availability and cost.',
    enforcementPoints: ['deploy', 'runtime'],
    verification: [
      v('test', 'In staging send an oversized input, a long-output prompt, a looping prompt and a burst above quota, and check that each is halted.'),
      v('inspect', 'An auditor reads the limit configuration.'),
      v('observe', 'An auditor watches a cost ceiling reached and the workload stopped.'),
    ],
    evidence: [
      { artefact: 'The limit configuration (per request and per identity) and the cost-ceiling enforcement logs', layer: 4 },
      { artefact: 'Abuse-test and load-test results and throttling incident records', layer: 3 },
    ],
    family: 'ai-security',
    secondaryFamilies: [],
    appliesTo: ['provider', 'deployer'],
    derivedFrom: origin(E_12, N_64, S_21, M_0004, M_0036),
    mappings: {
      owasp: ['llm06-2026'],
      atlas: ['aml-t0034'],
      csaAicm: [],
    },
    references: [E_12, N_64, S_21, M_0004, M_0036, OWASP, COSAI],
    openQuestions: [
      'No source gives numeric limits for size, tokens, time or cost.',
      'The NIST energy-latency attack section behind the threat row for resource exhaustion was not read.',
    ],
  }),

  // ----- Testing -----------------------------------------------------------
  sec(10, {
    title: 'Privacy attacks on the model tested before release and after retraining',
    objective:
      'Before release and after each retraining, the provider tests the model for leakage of training data (membership inference, reconstruction, extraction of memorised records), applies differential privacy or an equivalent measure where the use justifies it, and keeps the measured result as the evidence of the protection claimed.',
    failureModes: [
      'A model trained on personal or confidential data is released with no membership-inference or extraction test.',
      'A privacy-preserving training method is claimed and the protection achieved is never measured.',
      'The test ran once at release and is not repeated after retraining on new data.',
      'The model returns memorised training records when probed directly.',
    ],
    scope:
      'Providers of models, GPAI model providers included, trained on personal or confidential data; the sources leave open whether it applies to every model. Limiting personal data entering training is AIGE-CTL-DATA-006, and query limits and output minimisation at the interface are AIGE-CTL-SEC-008. For high-risk systems see also AIGE-CTL-HRP-013.',
    enforcementPoints: ['pre_merge', 'periodic'],
    verification: [
      v('inspect', 'An auditor reads the leakage test report, its thresholds and the retest log.'),
      v('test', 'Run a published membership-inference or extraction test on a retained model sample; insert canary records into the training data of a staging model and measure their exposure.'),
      v('attest', 'A named owner signs the thresholds.'),
    ],
    evidence: [
      { artefact: 'A leakage test report (attack methods, data, success rates against stated thresholds) and a retest log tied to each retraining', layer: 3 },
      { artefact: 'The differential-privacy parameters and audit results, where used', layer: 2 },
    ],
    family: 'ai-security',
    secondaryFamilies: ['data-and-privacy'],
    appliesTo: ['provider', 'gpai-provider'],
    derivedFrom: origin(E_14, N_45, M_0008, M_0041),
    mappings: {
      obligations: [ART15],
      owasp: ['llm02-2026'],
      atlas: [],
      csaAicm: ['DSP-22'],
    },
    references: [E_14, N_45, M_0008, M_0041, OWASP, COSAI, ART_15],
    implementationNotes: [
      'The standard words the evaluation of outputs for what they reveal about training data as "should", so the test of this control is a recommendation, not a requirement.',
      'No ATLAS technique row of this site maps here: the techniques for training data privacy attacks exist only in the newer ATLAS release, and the older row on the site for this topic was removed from it.',
    ],
    openQuestions: [
      'NIST says differential privacy costs accuracy, that the privacy actually obtained is hard to estimate and that it gives no guarantee against model extraction; no source gives pass thresholds.',
      'The NIST attack text for membership inference was not read for this draft.',
      'Whether the control applies to all models or only to those trained on personal or confidential data is left open by the sources.',
    ],
  }),

  sec(11, {
    title: 'Security testing and red teaming of AI systems, repeated on change',
    objective:
      'Each model, application and system released to operators or end users goes through a security assessment with AI-specific testing (red teaming, adversarial testing, penetration testing) scoped from the threat model, and operators test before deployment. Findings are tracked to remediation; testing repeats when the model is retrained or a data source is added. Where the standard recommends it, testers are independent, findings go to operators and testing repeats after a major update.',
    failureModes: [
      'The release gate holds functional tests only and the security assessment has no adversarial or red-team test.',
      'The red team is the team that built the model.',
      'The model is retrained or a data source is added and no retest runs.',
      'Findings are fixed ad hoc and not tracked to closure.',
      'Defences are evaluated only against well-known attacks, never against attacks adapted to the defence, including adversarial examples against a predictive model.',
    ],
    scope:
      'Providers and operators, for each release. For a predictive model whose inputs an attacker can craft, testing with adversarial examples, including attacks adapted to the defence, is part of the assessment. Release gates on eval thresholds are AIGE-CTL-ASSURE-002; AIGE-CTL-HRP-011, AIGE-CTL-HRP-012 and AIGE-CTL-HRP-013 cover accuracy and resilience of high-risk systems and name adversarial examples.',
    enforcementPoints: ['pre_merge', 'deploy', 'periodic'],
    verification: [
      v('inspect', 'An auditor reads the assessment report, the remediation tracker and the statement on tester independence.'),
      v('test', 'Take a retraining, data-source or major-update event and look for the retest; follow a finding to closure in the tracker; for a predictive model run an adaptive attack of the reviewer\'s choice on a held-out sample and compare with the reported robustness.'),
      v('observe', 'An auditor watches a red-team exercise.'),
      v('attest', 'The testers state their independence from the builders.'),
    ],
    evidence: [
      { artefact: 'A security assessment report per release (scope taken from the threat model, methods, testers, results)', layer: 3 },
      { artefact: 'The remediation tracker, the retest log tied to retraining, data-source and update events, and the notice of findings sent to operators', layer: 5 },
    ],
    family: 'ai-security',
    secondaryFamilies: ['evaluation-and-testing'],
    appliesTo: ['provider', 'deployer'],
    derivedFrom: origin(E_13, E_14, S_25, M_0035, M_0008, N_30, N_61, N_70),
    mappings: {
      obligations: [ART15],
      nistAiRmf: ['MEASURE 2.7'],
      owasp: ['llm01-2026', 'llm05-2026'],
      atlas: ['aml-t0051', 'aml-t0020', 'aml-t0024', 'aml-t0015', 'aml-t0034'],
      csaAicm: ['TVM-07', 'AIS-05', 'MDS-06'],
    },
    references: [E_13, E_14, S_25, M_0035, M_0008, N_30, N_61, N_70, OWASP, COSAI, GPAI_S, ART_15],
    openQuestions: [
      'The standard words independence, sharing findings with operators and retesting after a major update as "should"; ATLAS gives no interval for "recurring"; NIST says evaluations may underestimate vulnerabilities and that measures beyond adversarial testing may be needed.',
      'NIST says many proposed defences against evasion were ineffective against stronger attacks and that resisting evasion while keeping accuracy is an open problem, so a passing test is not a claim of robustness.',
      'The evaluation guidance the standard points to (ETSI TS 104 216) was not read.',
    ],
  }),

  // ----- Operations --------------------------------------------------------
  sec(12, {
    title: 'Vulnerability disclosure for AI components, with updates and contingency plans',
    objective:
      'The provider and the operator publish a vulnerability disclosure policy that covers AI model vulnerabilities, gives a way to report them, investigates credible reports and watches vulnerability and incident databases for AI-related concerns (including the machine learning frameworks in use). The provider issues security updates and patches where possible and notifies operators, who pass them to end users; the provider also has contingency plans for systems that cannot be updated.',
    failureModes: [
      'The disclosure policy covers software only and AI model vulnerabilities (extraction, poisoning, injection bypass) have no route in.',
      'There is no published reporting channel, or one that reaches nobody.',
      'A vulnerability in a machine learning framework in use is public and nobody watches for it.',
      'A fix exists and operators are not told.',
      'The model cannot be retrained quickly and no contingency (rollback, restriction, replacement) is defined.',
    ],
    scope:
      'Providers (GPAI model providers included) and operators of AI systems. Corrective action once a non-conformity is known is AIGE-CTL-HRP-015, third-party incident reports for systemic-risk models are AIGE-CTL-GPAI-020, and reporting clocks are AIGE-CTL-DEPLOY-011.',
    enforcementPoints: ['periodic'],
    verification: [
      v('inspect', 'An auditor reads the published policy page and the reporting route.'),
      v('test', 'Send a test report and time its acknowledgement and triage; check that an advisory for a machine learning framework in the AI bill of materials is picked up.'),
      v('observe', 'An auditor watches an update notice go to operators.'),
    ],
    evidence: [
      { artefact: 'The published policy and contact route, the triage log with timestamps and the vulnerability-watch records', layer: 5 },
      { artefact: 'Update notices to operators and the contingency plan per system', layer: 1 },
    ],
    family: 'ai-security',
    secondaryFamilies: ['incidents-and-shutdown'],
    appliesTo: ['provider', 'gpai-provider', 'deployer'],
    derivedFrom: origin(E_12, E_14, S_26, M_0042),
    mappings: {
      owasp: [],
      atlas: ['aml-t0010'],
      csaAicm: ['TVM-03', 'TVM-06', 'TVM-08', 'TVM-11'],
    },
    references: [E_12, E_14, S_26, M_0042, GPAI_S, COSAI],
    openQuestions: [
      'The standard says patches "where possible", and no source gives response times or criteria for a credible report.',
      'Encouraging staff to report risks internally is a "should" in the standard and is not part of this control.',
    ],
  }),

  sec(13, {
    title: 'Logging and detection tuned to AI attacks, with protected telemetry',
    objective:
      'Operators log system and user actions and the inputs and outputs of AI models in a form that supports detecting AI attacks (extraction query patterns, injection attempts, signs of poisoning), and protect the telemetry from tampering and gaps. Where the standard recommends it, they analyse the logs for anomalies and unexpected behaviour and raise alerts above risk thresholds.',
    failureModes: [
      'Logs record requests but not model inputs and outputs, so extraction or injection cannot be seen.',
      'Logs exist and nobody analyses them for anomalies in outputs or signs of poisoning.',
      'A burst of near-identical queries or a planted instruction in an input passes unnoticed.',
      'The telemetry can be altered or deleted by the actors it watches.',
      'Logging captures sensitive content with no redaction rule.',
    ],
    scope:
      'Operators of AI systems, and providers that run them. Related: performance monitoring and drift (classes, thresholds, owners) is AIGE-CTL-DEPLOY-008 and telemetry integrity in evaluation runs AIGE-CTL-EVAL-005; agent trajectories are AIGE-CTL-AGENT-012 and event logging of a high-risk system AIGE-CTL-HRP-008. This control keeps to attack signals and protection of the telemetry. Decoy AI services are not included.',
    enforcementPoints: ['runtime', 'periodic'],
    verification: [
      v('test', 'Replay a scripted extraction burst and an injection attempt into staging and check that alerts fire and are handled.'),
      v('inspect', 'An auditor reads the log schema, the detection rules and the integrity protections.'),
      v('observe', 'An auditor follows an alert to closure.'),
    ],
    evidence: [
      { artefact: 'The log schema and retention rules, the detection rules and thresholds per AI attack class, and the log integrity protections', layer: 4 },
      { artefact: 'Alert records and their handling', layer: 5 },
    ],
    family: 'ai-security',
    secondaryFamilies: ['monitoring-and-logging'],
    appliesTo: ['provider', 'deployer'],
    derivedFrom: origin(E_15, S_19, S_25, M_0024),
    mappings: {
      nistAiRmf: ['MEASURE 2.4'],
      owasp: [],
      atlas: ['aml-t0024', 'aml-t0051'],
      csaAicm: ['LOG-03', 'LOG-14', 'LOG-15', 'LOG-16', 'LOG-02', 'MDS-10'],
    },
    references: [E_15, S_19, S_25, M_0024, COSAI, GPAI_S],
    openQuestions: [
      'The standard words logging as "shall" and the monitoring of anomalies, internal states and performance as "should"; internal-state monitoring applies only where it could better enable addressing threats.',
      'Whether to fold the attack-signal detection into the performance monitoring control of the deployment profile instead of keeping a separate control is for the reviewer.',
    ],
  }),

  sec(14, {
    title: 'Incident management and recovery plans for AI attacks, tested, with a known-good state',
    objective:
      'Provider and operator keep a tested AI-system incident management plan and recovery plan that cover AI attack classes (poisoned data or model, model compromise, extraction), the operator tailors its disaster recovery plan to attacks on AI systems, and a detected poisoning can be traced to its source in the training data. Where the standard recommends it, a known-good state of models and data can be restored and end users and affected entities are supported during and after an incident.',
    failureModes: [
      'The incident plan is the generic IT one and names no AI attack (poisoned model, stolen weights, extraction).',
      'No known-good model and dataset version can be restored, or the restore was never tried.',
      'A poisoning is detected in production and nobody can trace it to the training data.',
      'Affected users are not told how to contain the impact.',
    ],
    scope:
      'Providers (GPAI model providers included) and operators of AI systems. Criteria for when to stop using a model or roll back, and degraded modes, are AIGE-CTL-DEPLOY-012 (SP 800-218A RV.2.2.R2 makes the same point), pinned versions and a path back AIGE-CTL-DEPLOY-006, reporting clocks AIGE-CTL-DEPLOY-011 and evidence preservation AIGE-CTL-EVAL-007; this control adds the attack-class playbooks, the tested restore and the route to the training data.',
    enforcementPoints: ['periodic'],
    verification: [
      v('test', 'Run a tabletop or live exercise per playbook; restore the known-good model into staging and compare its digest with the recorded one.'),
      v('inspect', 'An auditor reads the plan and the known-good register.'),
      v('observe', 'An auditor watches an exercise.'),
    ],
    evidence: [
      { artefact: 'The incident plan with its AI playbooks, exercise records with dates and findings', layer: 1 },
      { artefact: 'The known-good version register with restore test results, and user communication templates', layer: 5 },
    ],
    family: 'ai-security',
    secondaryFamilies: ['incidents-and-shutdown'],
    appliesTo: ['provider', 'deployer', 'gpai-provider'],
    derivedFrom: origin(E_12, E_14, S_26, S_27, N_37, M_0023),
    mappings: {
      owasp: [],
      atlas: ['aml-t0020', 'aml-t0018'],
      csaAicm: ['SEF-03', 'SEF-04', 'SEF-07', 'BCR-09', 'CCC-09'],
    },
    references: [E_12, E_14, S_26, S_27, N_37, M_0023, GPAI_S, COSAI],
    openQuestions: [
      'The standard words the known-good state as "should", and NIST notes that rebuilding a model costs time and money, so recovery time targets are the operator\'s choice.',
      'Whether to add the attack-class playbooks to the deactivation control of the deployment profile instead of keeping a separate control is for the reviewer.',
    ],
  }),
];
