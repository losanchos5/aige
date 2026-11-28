// controls-high-risk-provider.spec.ts: the High-Risk AI Provider Control Profile
// v0.1 (src/data/controls/high-risk-provider.ts), a profile derived from AI Act
// articles read in the Commission's AI Act Service Desk text. Pure Node over the
// data, plus a read of dist (the profile page) after the build. Registry-wide
// rules (references resolve, derivedFrom is a primary reference, mapped ids
// exist, the actor rule) live in tests/orp-core.spec.ts through
// controlProblems(); this file holds only what is specific to this profile.
import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { controlById, controlsIn } from '../src/data/controls';
import { highRiskProviderProfile } from '../src/data/controls/high-risk-provider';

const PROFILE = 'high-risk-provider';
const rows = controlsIn(PROFILE);
// The Commission's AI Act Service Desk: the only host an origin may point at.
const ORIGIN_HOST = /^https:\/\/ai-act-service-desk\.ec\.europa\.eu\/en\/ai-act\//;

/** The prose a control publishes, without its reference dates (which carry the reading date on purpose). */
const proseOf = (c: (typeof rows)[number]) =>
  JSON.stringify([c.title, c.objective, c.failureModes, c.scope, c.verification, c.evidence, c.implementationNotes, c.openQuestions]);

test.describe('high-risk provider profile data', () => {
  test('every control restates the Act only: origin is an AI Act text, the actor is the provider', () => {
    for (const row of rows) {
      expect(row.depth, row.id).toBe('derived');
      expect(row.derivedFrom?.length, row.id).toBeGreaterThan(0);
      for (const origin of row.derivedFrom ?? []) {
        expect(origin.kind, row.id).toBe('source');
        expect(origin.ref, row.id).toMatch(ORIGIN_HOST);
      }
      // The deployer and the GPAI model provider have their own profiles.
      expect(row.appliesTo, row.id).toEqual(['provider']);
    }
  });

  test('no control states an application date: those dates are legally unsettled for several of these articles', () => {
    // A year other than the Regulation numbers (2024/1689, 2026/1744) or a month name in the prose would be a date.
    const date = /\b20\d\d\b(?!\/)|\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/;
    for (const row of rows) expect(proseOf(row), row.id).not.toMatch(date);
    expect(JSON.stringify([highRiskProviderProfile.summary, highRiskProviderProfile.scope, highRiskProviderProfile.changelog.map((c) => c.note)])).not.toMatch(date);
  });

  test('the two overlaps name the control they overlap, and every named control exists', () => {
    // Testing (HRP-004) overlaps ASSURE-001 and ASSURE-003; serious incident reporting (HRP-024) overlaps DEPLOY-011.
    const scopeOf = (id: string) => controlById(id)?.scope ?? '';
    expect(scopeOf('AIGE-CTL-HRP-004')).toContain('AIGE-CTL-ASSURE-001');
    expect(scopeOf('AIGE-CTL-HRP-004')).toContain('AIGE-CTL-ASSURE-003');
    expect(scopeOf('AIGE-CTL-HRP-024')).toContain('AIGE-CTL-DEPLOY-011');
    const named = new Set<string>();
    for (const row of rows) {
      for (const m of JSON.stringify(row).matchAll(/AIGE-CTL-[A-Z]+-\d{3}/g)) named.add(m[0]);
    }
    for (const id of named) expect(controlById(id), id).toBeDefined();
  });

  test('the profile is an honest draft with no reviewer and claims no standing', () => {
    expect(highRiskProviderProfile.status).toBe('draft');
    expect(highRiskProviderProfile.reviewerStatus).toBe('open');
    expect(highRiskProviderProfile.reviewers).toEqual([]);
    const text = JSON.stringify([highRiskProviderProfile, rows]);
    expect(text).not.toMatch(/\bcertif(ied|ication)\b|\bcompliant\b|\bendorse/i);
  });
});

test('the profile page carries an anchor for every control and the primary-source label', () => {
  const html = readFileSync(join('dist', 'controls', `${PROFILE}.html`), 'utf8');
  for (const row of rows) expect(html, row.id).toContain(`id="${row.id.toLowerCase()}"`);
  expect(html).toContain('Derived from a primary source');
});
