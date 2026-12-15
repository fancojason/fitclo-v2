import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => readFileSync('dist/'+path,'utf8');
const html = read('supplier-facts/index.html');
const txt = read('llms.txt');
const sitemap = read('sitemap-0.xml');
const data = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap(m=>JSON.parse(m[1]));
const org = data.find(o=>o['@type']==='Organization');
const page = data.find(o=>o['@type']==='WebPage');
const services = page.mainEntity.itemListElement;
assert.equal(services.length,3);
const visible = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');
for (const {item} of services) {
  assert.equal(item.provider['@id'],org['@id']);
  assert.ok(visible.includes(item.description),item.name);
  for(const line of item.description.split(/(?<=\.) /)) assert.ok(txt.includes(line),line);
  assert.ok(sitemap.includes('>'+item.url+'<'));
  assert.ok(html.includes('id="'+item['@id'].split('#')[1]+'"'));
}
for(const [,url] of txt.matchAll(/\]\((https:\/\/www.fitcloo.com\/[^)]+)\)/g)) {
  assert.ok(sitemap.includes('>'+url.split('#')[0]+'<'),url);
}
for(const dir of ['', 'blogs/fabrics/', 'blogs/activewear-colorfastness-testing-guide/', 'blogs/sports-bra-padding-options-manufacturing-guide/']) {
  assert.ok(read(dir+'index.html').includes('href="/supplier-facts/'),dir);
}
console.log('Supplier references, visible terms, JSON-LD and internal links verified.');
const spanishFaq = read('es/index.html').split('id="wholesale-faq"')[1].split('</section>')[0];
assert.ok(spanishFaq.includes('pedidos mínimos') && spanishFaq.includes('El MOQ habitual'));
assert.ok(spanishFaq.includes('La producción suele tardar'));
assert.doesNotMatch(spanishFaq, /Selected ready-stock|Bulk production usually|order minimums/);
