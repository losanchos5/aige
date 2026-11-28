// controls-transparency-rights-and-fairness.spec.ts: the Transparency, Rights and
// Fairness Control Profile v0.1 (src/data/controls/transparency-rights-and-fairness.ts),
// a profile derived from AI Act articles (consolidated text as at 27 July 2026),
// GDPR articles and, for two fairness controls, NIST. Pure Node over the data,
// plus a read of dist (the profile page) after the build. Registry-wide rules
// (references resolve, derivedFrom is a primary reference, mapped ids exist, the
// actor rule) live in tests/orp-core.spec.ts through controlProblems(); this file
// holds only what is specific to this profile.
import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { controlById, controls, controlsIn } from '../src/data/controls';
import { transparencyRightsAndFairnessProfile } from '../src/data/controls/transparency-rights-and-fairness';

const PROFILE = 'transparency-rights-and-fairness';
const rows = controlsIn(PROFILE);
// The only places an origin may point at: an article of the consolidated AI Act, the GDPR, or NIST.
const AI_ACT = /^https:\/\/eur-lex\.europa\.eu\/eli\/reg\/2024\/1689\/2026-07-27\/eng#(art_\d+[a-z]?|anx_[IV]+)$/;
const GDPR = 'https://eur-lex.europa.eu/eli/reg/2016/679/oj';
const NIST = /^https:\/\/nvlpubs\.nist\.gov\/nistpubs\/ai\/NIST\.AI\.(100-1|600-1)\.pdf$/;

/** The prose a control publishes. References are left out on purpose: their titles carry dates of the texts. */
const proseOf = (c: (typeof rows)[number]) =>
  JSON.stringify([c.title, c.objective, c.failureModes, c.scope, c.verification, c.evidence, c.implementationNotes, c.openQuestions]);

test.describe('transparency, rights and fairness profile data', () => {
  test('an origin is an AI Act article, the GDPR, or NIST on a fairness control; never a voluntary or foreign instrument', () => {
    for (const row of rows) {
      for (const { ref } of row.derivedFrom ?? []) {
        const ok = AI_ACT.test(ref) || ref === GDPR || (NIST.test(ref) && row.family === 'fairness');
        expect(ok, `${row.id} ${ref}`).toBe(true);
      }
    }
  });

  test('no control states an application date: those dates are legally unsettled for several of these articles', () => {
    // A bare year or a month name in the prose would be a date. Regulation numbers
    // (2024/1689, 2016/679) and act numbers are not.
    const date = /(?<![/:])\b20\d\d\b(?!\/)|\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/;
    for (const row of rows) expect(proseOf(row), row.id).not.toMatch(date);
  });

  test('every control a scope names exists', () => {
    const named = new Set<string>();
    for (const row of rows) {
      for (const m of JSON.stringify(row).matchAll(/AIGE-CTL-[A-Z]+-\d{3}/g)) named.add(m[0]);
    }
    for (const id of named) expect(controlById(id), id).toBeDefined();
  });

  test('no control claims certification, compliance or endorsement', () => {
    expect(JSON.stringify([transparencyRightsAndFairnessProfile, rows])).not.toMatch(/\bcertif(ied|ication)\b|\bcompliant\b|\bendorse/i);
  });

  test('each of the three families the profile fills holds at least three controls in the whole registry', () => {
    for (const family of ['transparency', 'rights-and-redress', 'fairness']) {
      expect(controls.filter((c) => c.family === family).length, family).toBeGreaterThanOrEqual(3);
    }
  });
});

test('the profile page carries an anchor for every control and the primary-source label', () => {
  const html = readFileSync(join('dist', 'controls', `${PROFILE}.html`), 'utf8');
  for (const row of rows) expect(html, row.id).toContain(`id="${row.id.toLowerCase()}"`);
  expect(html).toContain('Derived from a primary source');
});
