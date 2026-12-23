// controls-ai-security.spec.ts: the AI System Security Control Profile v0.1
// (src/data/controls/ai-security.ts), a profile derived from ETSI EN 304 223, NIST
// AI 100-2, NIST SP 800-218A and MITRE ATLAS, all voluntary standards or guidance.
// Pure Node over the data, plus a read of dist (the profile page) after the build.
// Registry-wide rules (references resolve, derivedFrom is a primary reference,
// mapped ids exist, the actor rule) live in tests/orp-core.spec.ts through
// controlProblems(); this file holds only what is specific to this profile.
import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { controlById, controlsIn } from '../src/data/controls';
import { aiSecurityProfile } from '../src/data/controls/ai-security';

const PROFILE = 'ai-security';
const rows = controlsIn(PROFILE);
// The only places an origin may point at. OWASP (CC BY-SA), CoSAI, the GPAI Code and the AI Act are corroboration, never an origin.
const ORIGIN_URL =
  /^(https:\/\/www\.etsi\.org\/deliver\/etsi_en\/304200_304299\/304223\/02\.01\.01_60\/en_304223v020101p\.pdf|https:\/\/nvlpubs\.nist\.gov\/nistpubs\/(ai\/NIST\.AI\.100-2e2025|SpecialPublications\/NIST\.SP\.800-218A)\.pdf|https:\/\/atlas\.mitre\.org\/mitigations\/AML\.M\d{4})(#page=\d+)?$/;

/** The prose a control publishes. References are left out on purpose: their titles carry editions and release numbers. */
const proseOf = (c: (typeof rows)[number]) =>
  JSON.stringify([c.title, c.objective, c.failureModes, c.scope, c.verification, c.evidence, c.implementationNotes, c.openQuestions]);

test.describe('AI security profile data', () => {
  test('every origin points at ETSI EN 304 223, NIST AI 100-2, NIST SP 800-218A or an ATLAS mitigation', () => {
    for (const row of rows) {
      expect(row.derivedFrom?.length, row.id).toBeGreaterThan(0);
      for (const origin of row.derivedFrom ?? []) expect(origin.ref, row.id).toMatch(ORIGIN_URL);
    }
  });

  test('no control states an application date: a draft control specification is not the place to settle them', () => {
    // A bare year or a month name in the prose would be a date. Regulation numbers
    // (2024/1689) are not; edition and release numbers live in the references.
    const date = /(?<![/:])\b20\d\d\b(?!\/)|\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/;
    for (const row of rows) expect(proseOf(row), row.id).not.toMatch(date);
  });

  test('no control reads as a legal duty or hardens a voluntary standard, and the profile claims no certification or endorsement', () => {
    // "shall" appears only inside quotation marks, naming how the standard words a provision.
    const duty =
      /\b(AI )?Act (requires|obliges|imposes)\b|\blegally (required|binding)\b|\blegal (duty|obligation)\b|\bmandatory\b|\bbinds?\b|\bmust comply\b/i;
    for (const row of rows) {
      const prose = proseOf(row);
      expect(prose, row.id).not.toMatch(duty);
      expect(prose.replace(/\\"(?:(?!\\").)*\\"/g, ''), row.id).not.toMatch(/\bshall\b/i);
    }
    expect(JSON.stringify([aiSecurityProfile, rows])).not.toMatch(/\bcertif(ied|ication)\b|\bcompliant\b|\bendorse/i);
  });

  test('every control a scope names exists', () => {
    const named = new Set<string>();
    for (const row of rows) {
      for (const m of JSON.stringify(row).matchAll(/AIGE-CTL-[A-Z]+-\d{3}/g)) named.add(m[0]);
    }
    for (const id of named) expect(controlById(id), id).toBeDefined();
  });
});

test('the profile page carries an anchor for every control and the primary-source label', () => {
  const html = readFileSync(join('dist', 'controls', `${PROFILE}.html`), 'utf8');
  for (const row of rows) expect(html, row.id).toContain(`id="${row.id.toLowerCase()}"`);
  expect(html).toContain('Derived from a primary source');
});
