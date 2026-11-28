// controls-governance-programme.spec.ts: the Governance Programme Control Profile
// v0.1 (src/data/controls/governance-programme.ts), a profile derived from NIST AI
// RMF 1.0 and AI Act articles (consolidated text as at 27 July 2026); OMB M-25-21
// and two bank supervisory texts are additional references only. Pure Node over
// the data, plus a read of dist (the profile page) after the build. Registry-wide
// rules (references resolve, derivedFrom is a primary reference, mapped ids exist,
// the actor rule) live in tests/orp-core.spec.ts through controlProblems(); this
// file holds only what is specific to this profile.
import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { controlById, controlsIn } from '../src/data/controls';
import { governanceProgrammeProfile } from '../src/data/controls/governance-programme';

const PROFILE = 'governance-programme';
const rows = controlsIn(PROFILE);
// The only places an origin may point at: the consolidated AI Act text on EUR-Lex and NIST AI 100-1. OMB, SR 26-2, PRA SS1/23 and CETS 225 may only be references.
const ORIGIN_URL =
  /^(https:\/\/eur-lex\.europa\.eu\/eli\/reg\/2024\/1689\/2026-07-27\/eng#(art_\d+|anx_[IV]+)|https:\/\/nvlpubs\.nist\.gov\/nistpubs\/ai\/NIST\.AI\.100-1\.pdf)$/;

/** The prose a control publishes. References are left out on purpose: their titles carry dates of publication. */
const proseOf = (c: (typeof rows)[number]) =>
  JSON.stringify([c.title, c.objective, c.failureModes, c.scope, c.verification, c.evidence, c.implementationNotes, c.openQuestions]);

test.describe('governance programme profile data', () => {
  test('every origin is an AI Act article of the consolidated text or NIST AI RMF 1.0', () => {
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
});

test('the profile page carries an anchor for every control and the primary-source label', () => {
  const html = readFileSync(join('dist', 'controls', `${PROFILE}.html`), 'utf8');
  for (const row of rows) expect(html, row.id).toContain(`id="${row.id.toLowerCase()}"`);
  expect(html).toContain('Derived from a primary source');
});
