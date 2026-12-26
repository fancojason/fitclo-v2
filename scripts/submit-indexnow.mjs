import { readFile, appendFile } from 'node:fs/promises';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { parseFragment } from 'parse5';
import { normalizeCloudflareEmail } from './normalize-cloudflare-email.mjs';
import { origin, checkPageURL, builtDigest, verifyLiveSitemap } from './search-sitemap.mjs';

import { metadata } from './search-metadata.mjs';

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
// Only parse changed main sections. Styles, handlers, data attributes and
// inquiry state can change without changing the product a buyer can find.
function content(main) {
  const items = [];
  function visit(node) {
    if (['script','style','template','svg'].includes(node.tagName)) return;
    if (node.nodeName === '#text') items.push(node.value);
    if (/^h[1-6]$/.test(node.tagName)) items.push(node.tagName);
    for (const {name, value} of node.attrs ?? []) {
      if (['src','alt','poster'].includes(name) && ['img','video'].includes(node.tagName)) items.push(value);
      if (node.tagName === 'a' && name === 'href' && !/^(#|mailto:|tel:|https?:\/\/(wa\.me|(?:api|web)\.whatsapp\.com)\/)/i.test(value)) {
        items.push(value.replace(/(\/inquiry\/)\?.*$/, '$1'));
      }
    }
    for (const child of node.childNodes ?? []) visit(child);
  }
  visit(parseFragment(main));
  return items.join(' ').replace(/\s+/g, ' ').trim();
}
const hasNoindex = (html) => [...html.split('</head>', 1)[0].matchAll(/<meta\b[^>]*>/gi)].some(([tag]) =>
  /\bname\s*=\s*['"](?:robots|googlebot|bingbot)['"]/i.test(tag) &&
  /\bcontent\s*=\s*['"][^'"]*\b(?:noindex|none)\b/i.test(tag));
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
  checkPageURL(url);
  if (!current.has(url)) { changes.push({ url, kind: 'removed' }); continue; }
  const html = await readFile(htmlPath(newDir, url), 'utf8');
  if (canonicalOf(html) !== url || hasNoindex(html)) {
    throw new Error(`Non-indexable sitemap entry: ${url}`);
  }
  if (!previous.has(url)) { changes.push({ url, kind: selection ? 'reviewed' : 'added' }); continue; }
  const oldHtml = await readFile(htmlPath(oldDir, url), 'utf8');
  const reason = [];
  const main = meaningful(html), oldMain = meaningful(oldHtml);
  if (main !== oldMain && content(main) !== content(oldMain)) reason.push('main');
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
const push = process.env.GITHUB_EVENT_NAME === 'push';
if (push && (process.env.GITHUB_REF !== 'refs/heads/main' || !process.env.GITHUB_OUTPUT)) {
  throw new Error('Push checks require the main release workflow');
}
const digest = push ? await builtDigest(newDir) : undefined;
const mapChanged = push && digest !== await builtDigest(oldDir);
if (!changes.length && !mapChanged) process.exit(0);
if (!push && !keyValid) { console.log('INDEXNOW_KEY not configured; notification skipped.'); process.exit(0); }
const noindexRemovals = new Set();
const verify = async ({url, kind}) => {
  const response = await fetch(url, { method: 'GET', redirect: 'manual', cache: 'no-store', signal: AbortSignal.timeout(20000) });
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
    if (!meaningful(built) || meaningful(normalizeCloudflareEmail(live)) !== meaningful(built)) {
      throw new Error(`Production content does not match this build: ${url}`);
    }
  }
};
// Retry only read-only checks, never a notification. No output on a stale release.
for (let attempt = 1; ; attempt++) {
  noindexRemovals.clear();
  try {
    if (push) await verifyLiveSitemap(digest);
    for (let index = 0; index < changes.length; index += 10) {
      const batch = await Promise.allSettled(changes.slice(index, index + 10).map(verify));
      const failed = batch.find(r => r.status === 'rejected');
      if (failed) throw failed.reason;
    }
    break;
  } catch (error) {
    if (!push || attempt >= 3) throw error;
    console.warn('Waiting for production: ' + error.message);
    await delay(15000);
  }
}
if (mapChanged) await appendFile(process.env.GITHUB_OUTPUT, `sitemap_digest=${digest}\n`);
const notifiedChanges = changes.filter(({url}) => !noindexRemovals.has(url));
if (notifiedChanges.length) {
  if (!keyValid) throw new Error('IndexNow submission requires INDEXNOW_KEY');
  const keyResponse = await fetch(keyLocation, { redirect: 'error', signal: AbortSignal.timeout(15000) });
  if (!keyResponse.ok || (await keyResponse.text()).trim() !== key) throw new Error(`Live IndexNow key verification failed: HTTP ${keyResponse.status}`);
}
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
