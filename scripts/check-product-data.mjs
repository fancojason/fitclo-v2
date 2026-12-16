import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { enrichProduct } from './product-data.mjs';
const read = f => readFileSync('dist/'+f,'utf8');
const products = [];
const identity = 'https://www.fitcloo.com/#organization';
for (const [,url] of read('sitemap-0.xml').matchAll(/<loc>([^<]+)<\/loc>/g)) {
  if (!url.includes('/products/')) continue;
  const html = read(new URL(url).pathname.slice(1)+'index.html');
  const entities = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap(m=>JSON.parse(m[1]));
  const item = entities.find(o=>o['@type']==='Product');
  if (!item) continue;
  assert.equal(item.manufacturer['@id'], identity, url);
  assert.ok(entities.some(o=>o['@type']==='Organization' && o['@id']===identity),url);
  assert.equal(item.brand.name,'Fitclo');
  assert.equal(item.url,url);
  assert.equal(item.mainEntityOfPage.url,url);
  assert.ok(item.mainEntityOfPage.inLanguage);
  assert.ok(item.sku && item.image && item.name);
  const ref = [item.additionalProperty ?? []].flat().find(p=>p.propertyID==='catalog-order-reference');
  if (ref) assert.ok(html.includes('>'+ref.value+'</dd>'),url);
  assert.ok(enrichProduct(html,url)===html,'Repeated build changes '+url);
  products.push(item);
}
assert.ok(products.length);
console.log({pages:products.length, skus:new Set(products.map(p=>p.sku)).size, orderReferences:products.filter(p=>JSON.stringify(p.additionalProperty??[]).includes('catalog-order-reference')).length});
