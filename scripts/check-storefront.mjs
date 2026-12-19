// Run last, against the same static pages that will be deployed.
import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import { join } from 'node:path';
const site = 'https://www.fitcloo.com';
const read = file => readFileSync(join('dist',file),'utf8');
const paths = new Set([...read('sitemap-0.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname));
const ids = new Map(), assetPaths = new Map(), edges = [], failures = [];
const check = (condition,detail) => { if (!condition) failures.push(detail); };
const page = path => read(path+'index.html');
const codes = html => [...html.matchAll(/<article\b[^>]*\bdata-wa-product-code="([^"]+)"/g)].map(m=>m[1]);
const catalog = codes(page('/products/'));
const quote = page('/inquiry/').match(/<select\b[^>]*data-sku[^>]*>([\s\S]*?)<\/select>/)?.[1] || '';
const options = new Set([...quote.matchAll(/<option\b[^>]*value="([^"]+)"/g)].map(m=>m[1]));
assert.ok(catalog.length > 0);
assert.equal(catalog.length, new Set(catalog).size, 'Duplicate catalog codes');
assert.deepEqual(options, new Set(catalog), 'All catalog styles must be quotable');
for (const path of ['/products/','/ready-to-ship/']) {
  const html = page(path);
  for (const code of codes(html)) check(html.includes('href="/inquiry/#bulk='+encodeURIComponent(code)+'"'),path+' missing quote '+code);
}
for (const path of paths) {
  const html = page(path);
  ids.set(path, new Set([...html.matchAll(/\s(?:id|name)="([^"]+)"/g)].map(m=>m[1])));
  check(!/(?:Encajar|Ajustar|Pasvorm|Подходит|Passt)<span [^>]*brightness-110/i.test(html),path+' translated wordmark');
  if (/<nav class="hidden lg:flex/.test(html)) check(html.includes('class="buyer-menu"'),path+' no mobile menu');
  check((html.match(/<h1\b/g)||[]).length===1,path+' h1');
  for(const tag of html.match(/<(?:link|script|img|source)\b[^>]*>/g)||[]) {
    if (tag.startsWith('<link') && !/rel="(?:stylesheet|modulepreload|preload)"/.test(tag)) continue;
    const src = tag.match(/\s(?:src|href)="(\/[^"]+)"/)?.[1];
    const candidates = tag.match(/\ssrcset="([^"]+)"/)?.[1]?.split(',').map(v=>v.trim().split(/\s/)[0]) ?? [];
    for (const url of [src,...candidates]) {
      if (!url?.startsWith('/') || url.startsWith('//')) continue;
      const pathname = decodeURIComponent(new URL(url,site).pathname);
      if(!assetPaths.has(pathname)) assetPaths.set(pathname,existsSync(join('dist',pathname)));
      if(!assetPaths.get(pathname)) failures.push(path+' missing asset '+pathname);
    }
  }
  for (const [,href] of html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
    const url = new URL(href, site+path);
    if (url.origin!==site) continue;
    const target=url.pathname.replace(/\/?$/,'/');
    if(!paths.has(target)) {
      check(existsSync(join('dist',decodeURIComponent(url.pathname))), path+' missing link '+href);
      continue;
    }
    const hash=decodeURIComponent(url.hash.slice(1));
    if(hash==='bulk'||hash.startsWith('bulk=')) {
      check(target==='/inquiry/',path+' unsupported quote target '+target);
      if(hash!=='bulk') for(const key of hash.slice(5).split(',')) check(options.has(key),path+' missing option '+key);
    } else if (hash) edges.push([path,target,hash]);
  }
}
for (const [from,to,hash] of edges) check(ids.get(to)?.has(hash),from+' → '+to+'#'+hash);
console.log({pages:paths.size, catalog:catalog.length, assets:assetPaths.size, anchors:edges.length, errors:failures.length});
if (failures.length) {
  console.error([...new Set(failures.map(e=>e.slice(e.indexOf(' '))))].slice(0,30));
  console.error(failures.slice(0,10));
  process.exitCode=1;
}
