// controls-gpai-and-frontier-models.spec.ts: the GPAI and Frontier Models Control
// Profile v0.1 (src/data/controls/gpai-and-frontier-models.ts), a profile derived
// from primary sources (the Commission's Code of Practice and AI Act Arts. 53 and
// 55). Pure Node over the data, plus a read of dist (the profile page) after the
// build. Registry-wide rules (controlProblems(): references resolve, derivedFrom is
// a primary reference, the actor rule for Art. 53 and 55 mappings) live in
// tests/orp-core.spec.ts; this file holds only what is specific to this profile.
import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { controlById, controlsIn, profileBySlug } from '../src/data/controls';

const PROFILE = 'gpai-and-frontier-models';
const rows = controlsIn(PROFILE);
// The Commission's Code PDFs and the consolidated AI Act text of the Publications Office: the only hosts an origin may point at.
const ORIGIN_HOST = /^https:\/\/(ec\.europa\.eu\/newsroom\/|eur-lex\.europa\.eu\/eli\/reg\/2024\/1689\/)/;

const chaptersOf = (c: (typeof rows)[number]) => new Set((c.mappings.gpaiCode ?? []).map((id) => id[0]));

test.describe('gpai and frontier models profile data', () => {
  test('every control restates only the Commission texts: origins are the Code or the Act, never a lab framework', () => {
    expect(rows.length).toBeGreaterThan(0);
    for (const row of rows) {
      for (const origin of row.derivedFrom ?? []) expect(origin.ref, row.id).toMatch(ORIGIN_HOST);
    }
  });

  test('a Safety and Security control says it applies to models with systemic risk only', () => {
    // The Code's Safety and Security chapter binds providers of models with systemic risk only; a scope that
    // omitted this would read as a duty on every model provider.
    const safety = rows.filter((c) => chaptersOf(c).has('S'));
    expect(safety.length).toBeGreaterThan(0);
    for (const row of safety) expect(row.scope, row.id).toMatch(/systemic risk/i);
  });

  test('cross-references to other profiles name controls that exist', () => {
    const named = new Set<string>();
    for (const row of rows) {
      for (const m of JSON.stringify(row).matchAll(/AIGE-CTL-[A-Z]+-\d{3}/g)) named.add(m[0]);
    }
    for (const id of named) expect(controlById(id), id).toBeDefined();
  });
});

test('the profile and its controls claim no standing: no "certified", "compliant" or "endorse"', () => {
  const text = JSON.stringify([profileBySlug(PROFILE), rows]);
  expect(text).not.toMatch(/\bcertif(ied|ication)\b|\bcompliant\b|\bendorse/i);
});

test('the profile page carries an anchor for every control and the primary-source label', () => {
  const html = readFileSync(join('dist', 'controls', `${PROFILE}.html`), 'utf8');
  for (const row of rows) expect(html, row.id).toContain(`id="${row.id.toLowerCase()}"`);
  expect(html).toContain('Derived from a primary source');
});
