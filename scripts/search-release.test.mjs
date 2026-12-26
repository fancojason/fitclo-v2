import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { checkPageURL, origin, sitemapDigest, verifyLiveSitemap } from './search-sitemap.mjs';

const index = `<sitemapindex><sitemap><loc>${origin}/sitemap-0.xml</loc></sitemap></sitemapindex>`;
const row = path => `<url><loc>${origin}${path}</loc></url>`;
const map = (...rows) => `<urlset>${rows.join('\n')}</urlset>`;
const first = row('/es/products/');
const second = row('/nl/products/');

test('compare real URLs and language links, ignoring row order and timestamp churn', () => {
  const digest = sitemapDigest(map(first,second));
  assert.equal(digest, sitemapDigest(map(second, first.replace('</url>', '<lastmod>2026-01-01</lastmod></url>'))));
  assert.notEqual(digest, sitemapDigest(map(first)));
  const alt = `<xhtml:link rel="alternate" hreflang="nl" href="${origin}/nl/products/"/>`;
  assert.notEqual(digest, sitemapDigest(map(first.replace('</url>', alt + '</url>'),second)));
  assert.throws(() => sitemapDigest(map(first,first)));
  assert.throws(() => sitemapDigest(map()));
  for (const u of ['https://example.org/', origin+'/es/?ref=test', origin+'/es/#a', origin+'/es/../', origin+'/sitemap-0.xml']) {
    assert.throws(() => checkPageURL(u));
  }
});

test('a successful response for the index alone does not prove the child sitemap is live', async t => {
  const digest = sitemapDigest(map(first,second));
  let currentIndex = index, child = map(first), status = 200;
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.equal(options.redirect, 'error');
    if (url === origin+'/sitemap-index.xml') return new Response(currentIndex);
    assert.equal(url, origin+'/sitemap-0.xml');
    return new Response(child,{status});
  });
  await assert.rejects(verifyLiveSitemap(digest), /differ/);
  child = map(first,second);
  await verifyLiveSitemap(digest);
  status = 503;
  await assert.rejects(verifyLiveSitemap(digest), /503/);
  status = 200;
  currentIndex = index.replace('sitemap-0', 'other');
  await assert.rejects(verifyLiveSitemap(digest), /index/);
});

test('compare buyer content, not event handlers, styles or a quote draft', t => {
  const dir = mkdtempSync(join(tmpdir(), 'fitclo-compare-'));
  t.after(() => rmSync(dir, { recursive:true, force:true }));
  const fixture = (body) => {
    const f = mkdtempSync(join(dir,'site-'));
    writeFileSync(join(f,'sitemap-0.xml'), map(row('/')));
    writeFileSync(join(f,'index.html'), `<head><link rel="canonical" href="${origin}/"></head><main>${body}</main>`);
    return f;
  };
  const original = fixture('<a href="/products/abc/" class="a">Set</a><a href="/inquiry/?qty=10">Quote</a>');
  const compare = body => {
    const result = spawnSync(process.execPath, ['scripts/submit-indexnow.mjs', original, fixture(body),'--dry-run'],
      {encoding:'utf8', env:{...process.env, REVIEWED_INDEXNOW_PATHS:'', INDEXNOW_KEY:''}});
    assert.equal(result.status,0,result.stderr);
    return result.stdout;
  };
  const edited = '<a href="/products/abc/" class="b" data-color="2">Set</a><a href="/inquiry/?qty=20">Quote</a><script>changed()</script><style>a{color:red}</style>';
  assert.match(compare(edited), /candidates: 0/);
  assert.match(compare(edited.replace('/products/', '/es/products/')), /updated main/);
  assert.match(compare(edited.replace('>Set<','>New set<')), /updated main/);
});
