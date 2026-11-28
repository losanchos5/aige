// controls-gpai-and-frontier-models.spec.ts: the GPAI and Frontier Models Control
// Profile v0.1 (src/data/controls/gpai-and-frontier-models.ts), a profile derived
// from primary sources (the Commission's Code of Practice and AI Act Arts. 53 and
// 55). Pure Node over the data, plus a read of dist (the profile page) after the
// build. Registry-wide rules (references resolve, derivedFrom is a primary
// reference, the actor rule for Art. 53 and 55 mappings) live in
// tests/orp-core.spec.ts through controlProblems(); this file holds only what is
// specific to this profile.
import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { controlById, controlProblems, controlsIn } from '../src/data/controls';
import { gpaiAndFrontierModelsProfile } from '../src/data/controls/gpai-and-frontier-models';

const PROFILE = 'gpai-and-frontier-models';
const rows = controlsIn(PROFILE);
// The Commission's Code PDFs and the Commission's AI Act Service Desk: the only hosts an origin may point at.
const ORIGIN_HOST = /^https:\/\/(ec\.europa\.eu\/newsroom\/|ai-act-service-desk\.ec\.europa\.eu\/)/;

const chapterOf = (id: string) => id[0];
const chaptersOf = (c: (typeof rows)[number]) => new Set((c.mappings.gpaiCode ?? []).map(chapterOf));

test.describe('gpai and frontier models profile data', () => {
  test('the registry validates with the profile in it', () => {
    expect(rows.length).toBeGreaterThan(0);
    expect(controlProblems()).toEqual([]);
  });

  test('ids keep their published order: transparency, then copyright, then safety and security', () => {
    // Ids are permanent once published; a reorder would move a control to another id.
    const byIndex = rows.map((c) => [...chaptersOf(c)].join(''));
    const firstCopyright = byIndex.indexOf('C');
    const firstSafety = byIndex.indexOf('S');
    expect(firstCopyright).toBeGreaterThan(0);
    expect(firstSafety).toBeGreaterThan(firstCopyright);
    byIndex.forEach((chapter, i) => {
      const expected = i < firstCopyright ? 'T' : i < firstSafety ? 'C' : 'S';
      expect(chapter, rows[i].id).toBe(expected);
    });
  });

  test('every control restates only the Commission texts: origins are the Code or the Act, never a lab framework', () => {
    for (const row of rows) {
      expect(row.depth, row.id).toBe('derived');
      expect(row.derivedFrom?.length, row.id).toBeGreaterThan(0);
      for (const origin of row.derivedFrom ?? []) {
        expect(origin.kind, row.id).toBe('source');
        expect(origin.ref, row.id).toMatch(ORIGIN_HOST);
      }
      expect(row.appliesTo, row.id).toContain('gpai-provider');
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

  test('the profile is an honest draft with no reviewer and claims no standing', () => {
    expect(gpaiAndFrontierModelsProfile.status).toBe('draft');
    expect(gpaiAndFrontierModelsProfile.reviewerStatus).toBe('open');
    expect(gpaiAndFrontierModelsProfile.reviewers).toEqual([]);
    const text = JSON.stringify([gpaiAndFrontierModelsProfile, rows]);
    expect(text).not.toMatch(/\bcertif(ied|ication)\b|\bcompliant\b|\bendorse/i);
  });
});

test('the profile page carries an anchor for every control and the primary-source label', () => {
  const html = readFileSync(join('dist', 'controls', `${PROFILE}.html`), 'utf8');
  for (const row of rows) expect(html, row.id).toContain(`id="${row.id.toLowerCase()}"`);
  expect(html).toContain('Derived from a primary source');
});
