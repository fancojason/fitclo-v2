import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { normalizeCloudflareEmail } from './normalize-cloudflare-email.mjs';

import { metadata } from './search-metadata.mjs';

const origin = 'https://www.fitcloo.com';
const keyLocation = `${origin}/indexnow-key.txt`;
const [oldDir, newDir] = process.argv.slice(2);
if (!oldDir || !newDir) throw new Error('Usage: node submit-indexnow.mjs OLD_DIST NEW_DIST');
const key = process.env.INDEXNOW_KEY;
const keyValid = typeof key === 'string' && /^[A-Za-z0-9-]{8,128}$/.test(key);
const maxChanges = Number(process.env.INDEXNOW_MAX_CHANGES ?? 50);
if (!Number.isInteger(maxChanges) || maxChanges < 1 || maxChanges > 500) throw new Error('Invalid IndexNow change limit');

const urls = async (dir) => {
  const xml = await readFile(join(dir, 'sitemap-0.xml'), 'utf8');
  return new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1].replaceAll('&amp;', '&')));
};
const htmlPath = (dir, url) => join(dir, new URL(url).pathname.slice(1), 'index.html');
const meaningful = (html) => {
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? '';
  return main.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/\s+/g, ' ').trim();
};
const hasNoindex = (html) => [...html.matchAll(/<meta\b[^>]*>/gi)].some(([tag]) =>
  /\bname="robots"/i.test(tag) && /\bcontent="[^"]*noindex/i.test(tag));
const current = await urls(newDir);
const selection = process.env.REVIEWED_INDEXNOW_PATHS?.trim();
if (selection && (process.env.GITHUB_EVENT_NAME !== 'workflow_dispatch' || process.env.GITHUB_REF !== 'refs/heads/main')) {
  throw new Error('Reviewed lists are accepted only on manual main-branch runs.');
}
const previous = selection ? new Set() : await urls(oldDir);
const changes = [];
const canonicalOf = (html) => {
  const tag = html.match(/<link\b[^>]*\brel="canonical"[^>]*>/i)?.[0];
  return tag?.match(/\bhref="([^"]+)"/i)?.[1];
};
const candidates = selection ? new Set(selection.split(/\s+/).map(path => {
  const url = origin + path;
  if (!/^\/[a-z0-9/_-]*$/.test(path) || !current.has(url)) throw new Error('Expected a canonical sitemap path');
  return url;
})) : new Set([...current, ...previous]);
if (selection && candidates.size > 50) throw new Error('Manual review is limited to 50 paths');
for (const url of candidates) {
  if (!url.startsWith(`${origin}/`) && url !== `${origin}/`) throw new Error('Non-canonical sitemap host');
  if (!current.has(url)) { changes.push({ url, kind: 'removed' }); continue; }
  const html = await readFile(htmlPath(newDir, url), 'utf8');
  if (canonicalOf(html) !== url || hasNoindex(html)) {
    throw new Error(`Non-indexable sitemap entry: ${url}`);
  }
  if (!previous.has(url)) { changes.push({ url, kind: selection ? 'reviewed' : 'added' }); continue; }
  const oldHtml = await readFile(htmlPath(oldDir, url), 'utf8');
  const reason = [];
  if (meaningful(html) !== meaningful(oldHtml)) reason.push('main');
  const previousMetadata = metadata(oldHtml);
  metadata(html).forEach((value, i) => {
    if (value !== previousMetadata[i]) reason.push(i === 0 ? 'title' : 'description');
  });
  if (reason.length) changes.push({ url, kind: 'updated', reason });
}
console.log(`IndexNow candidates: ${changes.length} (${changes.filter(x => x.kind === 'added').length} added, ${changes.filter(x => x.kind === 'updated').length} updated, ${changes.filter(x => x.kind === 'removed').length} removed, ${changes.filter(x => x.kind === 'reviewed').length} reviewed).`);
if (changes.length > maxChanges || process.argv.includes('--dry-run')) {
  for (const {url, kind, reason} of changes) console.log(kind, reason?.join('+') ?? '-', url);
}
if (process.argv.includes('--dry-run')) process.exit(0);
if (changes.length > maxChanges) throw new Error(`More than ${maxChanges} changed pages; review manually before notification.`);
if (!changes.length) process.exit(0);
if (!keyValid) { console.log('INDEXNOW_KEY not configured; notification skipped.'); process.exit(0); }
const keyResponse = await fetch(keyLocation, { redirect: 'error' });
if (!keyResponse.ok || (await keyResponse.text()).trim() !== key) throw new Error(`Live IndexNow key verification failed: HTTP ${keyResponse.status}`);
const noindexRemovals = new Set();
const verify = async ({url, kind}) => {
  const response = await fetch(url, { method: 'GET', redirect: 'manual' });
  if (kind === 'removed' && response.status === 200 && hasNoindex(await response.text())) {
    noindexRemovals.add(url);
    return;
  }
  if (kind === 'removed' ? ![404,410].includes(response.status) : response.status !== 200) {
    throw new Error(`Live URL state differs from build: ${url} HTTP ${response.status}`);
  }
  if (kind !== 'removed') {
    const built = await readFile(htmlPath(newDir, url), 'utf8');
    const live = await response.text();
    const robotsHeader = response.headers.get('x-robots-tag') ?? '';
    if (canonicalOf(live) !== url || hasNoindex(live) || /\b(?:noindex|none)\b/i.test(robotsHeader)) {
      throw new Error(`Live page is not indexable under its canonical URL: ${url}`);
    }
    const expected = metadata(built);
    if (metadata(live).some((value, i) => value !== expected[i])) {
      throw new Error(`Production metadata does not match this build: ${url}`);
    }
    if (meaningful(normalizeCloudflareEmail(live)) !== meaningful(built)) {
      throw new Error(`Production content does not match this build: ${url}`);
    }
  }
};
for (let index = 0; index < changes.length; index += 10) {
  await Promise.all(changes.slice(index, index + 10).map(verify));
}
const notifiedChanges = changes.filter(({url}) => !noindexRemovals.has(url));
for (let index = 0; index < notifiedChanges.length; index += 50) {
  const batch = notifiedChanges.slice(index, index + 50);
  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: 'www.fitcloo.com', key, keyLocation, urlList: batch.map(x => x.url) }),
  });
  console.log(`IndexNow response: HTTP ${response.status}; URLs: ${batch.map(x => `${x.kind} ${x.url}`).join(', ')}`);
  if (![200, 202].includes(response.status)) throw new Error('IndexNow notification was not accepted.');
}
if (noindexRemovals.size) console.log(`Skipped ${noindexRemovals.size} noindex pages removed from the sitemap.`);
