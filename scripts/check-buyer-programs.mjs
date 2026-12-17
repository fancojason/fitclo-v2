import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { parse } from 'parse5';
const read=path=>readFileSync('dist/'+path,'utf8');
const sitemap=read('sitemap-0.xml');
const urls=[...sitemap.matchAll(/<loc>(https:\/\/www.fitcloo.com\/sourcing\/[^<]+)<\/loc>/g)].map(m=>m[1]);
assert.equal(urls.length,3);
function nodes(n,tag){return [...(n.tagName===tag?[n]:[]),...(n.childNodes??[]).flatMap(c=>nodes(c,tag))]}
const attr=(n,key)=>n.attrs.find(a=>a.name===key)?.value;
const text=n=>n.value??(n.childNodes??[]).map(text).join('');
for(const url of urls){
 const path=new URL(url).pathname;
 const html=read(path.slice(1)+'index.html'), doc=parse(html);
 const faq=nodes(doc,'script').filter(n=>attr(n,'type')==='application/ld+json').flatMap(n=>JSON.parse(text(n))).find(x=>x['@type']==='FAQPage');
 const transfer=path.includes('switch-activewear-manufacturer');
 assert.equal(faq.mainEntity.length,transfer?16:12);
 const brief=[...nodes(doc,'select'),...nodes(doc,'input')].filter(n=>attr(n,'data-transfer'));
 assert.equal(brief.length,transfer?5:0);
 for(const field of brief)assert.equal(attr(field,'form'),'inquiry-form');
 const requests=nodes(doc,'input').filter(n=>attr(n,'data-request')!==undefined);
 assert.equal(requests.length,3);
 for(const request of requests){
  assert.equal(attr(request,'form'),'inquiry-form');
  assert.equal(attr(request,'checked'),undefined);
  assert.ok(text(nodes(doc,'fieldset').find(n=>attr(n,'id')==='quote-checklist')).includes(attr(request,'value')));
 }
 assert.equal(nodes(doc,'link').find(n=>attr(n,'rel')==='canonical').attrs.find(a=>a.name==='href').value,url);
 const article=nodes(doc,'article')[0];
 for(const q of faq.mainEntity){
  assert.ok(html.includes('id="'+q['@id'].split('#')[1]+'"'));
  assert.ok(text(article).includes(q.name),q.name);
  assert.ok(text(article).includes(q.acceptedAnswer.text),q.name);
 }
 for(const link of nodes(article,'a')){
  const href=attr(link,'href');
  if(href.startsWith('/'))assert.ok(sitemap.includes('https://www.fitcloo.com'+href.split('#')[0]+'</loc>'),href)
 }
 const form=nodes(doc,'form').find(n=>attr(n,'id')==='inquiry-form');
 assert.ok(attr(form,'data-program'));
 assert.equal(nodes(form,'input').filter(n=>attr(n,'data-brief')).length,2);
 for(const hub of ['index.html','supplier-facts/index.html','activewear-sourcing-questions/index.html','llms.txt'])assert.ok(read(hub).includes(path),path);
 console.log(path,'OK');
}
