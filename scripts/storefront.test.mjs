import test from 'node:test';
import assert from 'node:assert/strict';
import { buyerNavigation } from './buyer-navigation.mjs';
import { mkdtempSync, writeFileSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { localizedFormAssetTargets, bindSpanishProductAssets } from './spanish-product-assets.mjs';

test('a translated catalog without an inquiry form follows the matching compiled JS and stylesheet', () => {
  const root = mkdtempSync(join(tmpdir(), 'fitclo-snapshot-'));
  try {
    for(const folder of ['es/products','products','_astro']) mkdirSync(join(root,folder),{recursive:true});
    const sample = '<link rel="stylesheet" href="/_astro/catalog.now.css"><script src="/_astro/hoisted.now.js"></script>';
    for (const filename of ['catalog.now.css','hoisted.now.js']) writeFileSync(join(root,'_astro',filename),'');
    writeFileSync(join(root,'products/index.html'),sample);
    const file = join(root,'es/products/index.html');
    writeFileSync(file,sample.replaceAll('.now.', '.old.')+'<h1>Catálogo</h1>');
    assert.equal(localizedFormAssetTargets(root).length,0);
    const stale = localizedFormAssetTargets(root,true);
    assert.equal(stale.length,1);
    bindSpanishProductAssets(root,stale);
    assert.equal(readFileSync(file,'utf8'),sample+'<h1>Catálogo</h1>');
    assert.equal(localizedFormAssetTargets(root,true).length,0);
  } finally {
    rmSync(root,{recursive:true,force:true});
  }
});

test('localized links use matching routes and preserve valid anchors, language links and bulk selections', () => {
  const paths=new Set(['/de/inquiry/','/blogs/','/de/blogs/']);
  const groups=new Map([['/blogs/',new Map([['de','/de/blogs/']])]]);
  const render=html=>buyerNavigation(html,'/de/blogs/',paths,groups);
  assert.match(render('<a href="#inquiry">'),/href="\/de\/inquiry\/"/);
  assert.match(render('<span id="inquiry"></span><a href="#inquiry">'),/href="#inquiry"/);
  assert.match(render('<a href="/blogs">'),/href="\/de\/blogs\/"/);
  for(const href of ['<a lang="en" href="/blogs/">','<a href="/inquiry/#bulk=B3086%2BK7013">','<a href="https://example.org/">']) assert.equal(render(href),href);
});
