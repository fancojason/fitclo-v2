import { readFileSync, existsSync } from 'node:fs';
import { parse } from 'parse5';
import assert from 'node:assert/strict';
const read = f => readFileSync('dist/'+f,'utf8');
const path = '/activewear-sourcing-questions/';
const doc = parse(read(path.slice(1)+'index.html'));
function all(node,tag) {
  return [...(node.tagName===tag?[node]:[]), ...(node.childNodes??[]).flatMap(n=>all(n,tag))];
}
const attr=(el,k)=>el.attrs.find(a=>a.name===k)?.value;
const text=n=>n.value??(n.childNodes??[]).map(text).join('');
const schema=all(doc,'script').filter(s=>attr(s,'type')==='application/ld+json').flatMap(s=>JSON.parse(text(s))).find(s=>s['@type']==='FAQPage');
const styles=new Set(), sitemap=read('sitemap-0.xml');
assert.equal(schema.mainEntity.length,18);
for (const q of schema.mainEntity) {
  const hash=new URL(q['@id']).hash;
  const section=all(doc,'section').find(s=>attr(s,'id')===hash.slice(1));
  assert.ok(text(section).includes(q.name) && text(section).includes(q.acceptedAnswer.text),hash);
  const hrefs=all(section,'a').map(a=>attr(a,'href'));
  const msg=new URL(hrefs.find(x=>x.startsWith('https://api.whatsapp.com'))).searchParams.get('text');
  for (const a of hrefs.filter(a=>a.startsWith('/'))) {
    const [path,hash]=a.split('#');
    assert.ok(sitemap.includes('https://www.fitcloo.com'+path+'</loc>'),a);
    if(hash?.startsWith('bulk=')) assert.ok(read('inquiry/index.html').includes('id="bulk"'));
    else if(hash) assert.ok(read(path.slice(1)+'index.html').includes('id="'+hash+'"'),a);
  }
  for(const item of q.mentions){
    const url=new URL(item['@id']);
    assert.ok(hrefs.includes(url.pathname));
    const html=read(url.pathname.slice(1)+'index.html');
    const product=[...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap(m=>JSON.parse(m[1])).find(x=>x['@id']===item['@id']);
    assert.ok(product?.sku && msg.includes(product.sku),url.pathname);
    if (html.includes('Catalog order reference')) assert.ok(html.includes(path+hash),product.sku);
    styles.add(product.sku);
  }
  for (const img of all(section,'img')) assert.ok(existsSync('dist'+attr(img,'src')));
}
assert.equal(styles.size,36);
console.log('18 answers, 36 products, inquiry links and catalog images verified.');
