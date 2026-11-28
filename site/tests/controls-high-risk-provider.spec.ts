// controls-high-risk-provider.spec.ts: the High-Risk AI Provider Control Profile
// v0.1 (src/data/controls/high-risk-provider.ts), a profile derived from AI Act
// articles read in the official consolidated text as at 27 July 2026 (EUR-Lex).
// Pure Node over the data, plus a read of dist (the profile page) after the
// build. Registry-wide rules (references resolve, derivedFrom is a primary
// reference, mapped ids exist, the actor rule) live in tests/orp-core.spec.ts
// through controlProblems(); this file holds only what is specific to this profile.
import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { controlById, controlsIn } from '../src/data/controls';
import { highRiskProviderProfile } from '../src/data/controls/high-risk-provider';

const PROFILE = 'high-risk-provider';
const rows = controlsIn(PROFILE);
// The consolidated text as at 27 July 2026 on EUR-Lex: the only place an origin may point at.
const ORIGIN_HOST = /^https:\/\/eur-lex\.europa\.eu\/eli\/reg\/2024\/1689\/2026-07-27\/eng#(art_\d+|anx_[IV]+)$/;

/** The prose a control publishes. References are left out on purpose: their titles carry the date of the consolidated text. */
const proseOf = (c: (typeof rows)[number]) =>
  JSON.stringify([c.title, c.objective, c.failureModes, c.scope, c.verification, c.evidence, c.implementationNotes, c.openQuestions]);

test.describe('high-risk provider profile data', () => {
  test('every origin points at an article or annex of the consolidated AI Act text', () => {
    for (const row of rows) {
      for (const origin of row.derivedFrom ?? []) expect(origin.ref, row.id).toMatch(ORIGIN_HOST);
    }
  });

  test('no control states an application date: those dates are legally unsettled for several of these articles', () => {
    // A bare year or a month name in the prose would be a date. Regulation numbers
    // (2024/1689, 2026/1744, No 765/2008) and standard editions (ISO/IEC 42001:2023) are not.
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
    expect(JSON.stringify([highRiskProviderProfile, rows])).not.toMatch(/\bcertif(ied|ication)\b|\bcompliant\b|\bendorse/i);
  });
});

test('the profile page carries an anchor for every control and the primary-source label', () => {
  const html = readFileSync(join('dist', 'controls', `${PROFILE}.html`), 'utf8');
  for (const row of rows) expect(html, row.id).toContain(`id="${row.id.toLowerCase()}"`);
  expect(html).toContain('Derived from a primary source');
});
