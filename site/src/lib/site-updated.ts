// site-updated.ts: the "Last updated" date of the whole site (footer,
// /about/updates): the newest of the last commit that touched what readers see
// and the newest entry of data/updates.ts. Dependency, test and workflow
// commits touch none of these paths, so they never move the date.
import { execFileSync } from 'node:child_process';
import { latestUpdate } from '../data/updates';

const CONTENT = ['../THESIS.md', '../bok', '../guides', '../research', 'src/data', 'src/pages', 'src/figures'];

let cached: string | undefined;

/** YYYY-MM-DD. Without git it is the newest entry's date. Never throws. */
export function siteUpdated(): string {
  if (cached) return cached;
  let commit = '';
  try {
    commit = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...CONTENT], {
      cwd: process.cwd(),
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    // git missing: the newest entry dates the site.
  }
  const entry = latestUpdate();
  cached = /^\d{4}-\d{2}-\d{2}$/.test(commit) && commit > entry ? commit : entry;
  return cached;
}
