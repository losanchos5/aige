// controls-governance-programme.spec.ts: the Governance Programme Control Profile
// v0.1 (src/data/controls/governance-programme.ts), a profile derived from NIST AI
// RMF 1.0, AI Act articles (consolidated text as at 27 July 2026) and, where its
// candidate sheet marks them as the origin, OMB M-25-21 and two bank supervisory
// texts. Pure Node over the data, plus a read of dist (the profile page) after the
// build. Registry-wide rules (references resolve, derivedFrom is a primary
// reference, mapped ids exist, the actor rule) live in tests/orp-core.spec.ts
// through controlProblems(); this file holds only what is specific to this profile.
import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { controlById, controlsIn, controls } from '../src/data/controls';
import { governanceProgrammeProfile } from '../src/data/controls/governance-programme';

const PROFILE = 'governance-programme';
const rows = controlsIn(PROFILE);
// The only places an origin may point at: the consolidated AI Act text on EUR-Lex, NIST AI 100-1, and the OMB, Federal Reserve and PRA documents.
const ORIGIN_URL =
  /^(https:\/\/eur-lex\.europa\.eu\/eli\/reg\/2024\/1689\/2026-07-27\/eng#(art_\d+|anx_[IV]+)|https:\/\/nvlpubs\.nist\.gov\/nistpubs\/ai\/NIST\.AI\.100-1\.pdf|https:\/\/www\.whitehouse\.gov\/wp-content\/uploads\/2025\/02\/M-25-21-[\w-]+\.pdf|https:\/\/www\.federalreserve\.gov\/supervisionreg\/srletters\/SR2602a1\.pdf|https:\/\/www\.bankofengland\.co\.uk\/-\/media\/boe\/files\/prudential-regulation\/supervisory-statement\/2023\/ss123\.pdf)$/;

/** The prose a control publishes. References are left out on purpose: their titles carry dates of publication. */
const proseOf = (c: (typeof rows)[number]) =>
  JSON.stringify([c.title, c.objective, c.failureModes, c.scope, c.verification, c.evidence, c.implementationNotes, c.openQuestions]);

test.describe('governance programme profile data', () => {
  test('every origin points at the AI Act text, NIST AI RMF, or the OMB, Federal Reserve or PRA document', () => {
    for (const row of rows) {
      for (const origin of row.derivedFrom ?? []) expect(origin.ref, row.id).toMatch(ORIGIN_URL);
    }
  });

  test('no control states an application date: those dates are legally unsettled for several of these articles', () => {
    // A bare year or a month name in the prose would be a date. Regulation numbers
    // (2024/1689, 2026/1744) and standard editions (ISO/IEC 42001:2023) are not.
    const date = /(?<![/:])\b20\d\d\b(?!\/)|\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/;
    for (const row of rows) expect(proseOf(row), row.id).not.toMatch(date);
  });

  test('a control with no AI Act origin does not read as an AI Act duty', () => {
    const duty = /\b(AI )?Act (requires|obliges|imposes)\b|\blegally (required|binding)\b/i;
    for (const row of rows) {
      const fromAct = (row.derivedFrom ?? []).some((o) => o.ref.startsWith('https://eur-lex.europa.eu/'));
      if (!fromAct) expect(proseOf(row), row.id).not.toMatch(duty);
    }
  });

  test('every control a scope names exists', () => {
    const named = new Set<string>();
    for (const row of rows) {
      for (const m of JSON.stringify(row).matchAll(/AIGE-CTL-[A-Z]+-\d{3}/g)) named.add(m[0]);
    }
    for (const id of named) expect(controlById(id), id).toBeDefined();
  });

  test('no control claims certification, compliance or endorsement', () => {
    expect(JSON.stringify([governanceProgrammeProfile, rows])).not.toMatch(/\bcertif(ied|ication)\b|\bcompliant\b|\bendorse/i);
  });

  test('each of the five families the profile fills holds at least three controls in the whole registry', () => {
    for (const family of ['governance', 'inventory', 'risk-and-impact', 'third-party', 'literacy-and-use-policy']) {
      expect(controls.filter((c) => c.family === family).length, family).toBeGreaterThanOrEqual(3);
    }
  });
});

test('the profile page carries an anchor for every control and the primary-source label', () => {
  const html = readFileSync(join('dist', 'controls', `${PROFILE}.html`), 'utf8');
  for (const row of rows) expect(html, row.id).toContain(`id="${row.id.toLowerCase()}"`);
  expect(html).toContain('Derived from a primary source');
});
