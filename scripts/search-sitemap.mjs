// Keep the Google runner dependency-free. FITCLO currently publishes one child sitemap.
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const origin = 'https://www.fitcloo.com';
const indexFile = 'sitemap-index.xml';
const urlFile = 'sitemap-0.xml';
const clean = xml => xml.trim().replace(/\r\n?/g, '\n').replace(/>\s+</g, '><');
const locations = xml => Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), m => m[1]);

export function checkPageURL(url) {
  const u = new URL(url);
  if (url !== origin + u.pathname || !/^\/(?:[a-z0-9_-]+\/)*$/.test(u.pathname)) {
    throw new Error('Expected a canonical FITCLO page URL: ' + url);
  }
}

function checkIndex(xml) {
  const files = locations(xml);
  if (!/<sitemapindex\b/.test(xml) || !xml.endsWith('</sitemapindex>') ||
      files.length !== 1 || files[0] !== origin + '/' + urlFile) {
    throw new Error('Unexpected FITCLO sitemap index. Review the child sitemap list.');
  }
}

// Include hreflang links in the release check. Ignore a lastmod-only rebuild.
export function sitemapDigest(xml) {
  const root = clean(xml);
  const urls = locations(root);
  if (!/<urlset\b/.test(root) || !root.endsWith('</urlset>') || !urls.length ||
      urls.length !== new Set(urls).size || urls.length !== (root.match(/<url>/g) || []).length) {
    throw new Error('Empty, invalid or duplicate FITCLO sitemap entries');
  }
  urls.forEach(checkPageURL);
  const rows = Array.from(root.matchAll(/<url>(.*?)<\/url>/gs), m =>
    m[1].replace(/<lastmod>[^<]*<\/lastmod>/g,''));
  if (rows.length !== urls.length) throw new Error('Incomplete FITCLO urlset');
  return createHash('sha256').update(rows.sort().join('\n')).digest('hex');
}

export async function builtDigest(dir) {
  checkIndex(clean(await readFile(join(dir, indexFile), 'utf8')));
  return sitemapDigest(await readFile(join(dir, urlFile), 'utf8'));
}

export async function verifyLiveSitemap(expected) {
  async function xml(file) {
    const response = await fetch(origin + '/' + file, {
      redirect: 'error', signal: AbortSignal.timeout(20000), cache: 'no-store',
    });
    if (response.status !== 200) throw new Error(file + ' returned HTTP ' + response.status);
    return clean(await response.text());
  }
  checkIndex(await xml(indexFile));
  const live = sitemapDigest(await xml(urlFile));
  if (expected !== undefined && live !== expected) {
    throw new Error('Live sitemap URLs or language annotations differ from the verified release');
  }
}
