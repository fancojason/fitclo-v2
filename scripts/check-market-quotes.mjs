// Validate compiled landing pages after all localization passes.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { briefs } from '../src/lib/quote-briefs.mjs';

const page = path => readFileSync('dist'+path+'index.html','utf8');
const form = page('/inquiry/');
const paths = ['united-states','mexico','germany','spain'];
for (const b of briefs) assert.ok(form.includes('id="brief-'+b.key+'"'),b.key);
for (const slug of paths) {
  const html = page('/wholesale-to/'+slug+'/');
  assert.equal(html.split('href="/inquiry/#brief-'+slug+'"').length-1,2);
  assert.equal(html.split('href="/inquiry/#bulk=').length-1,6);
  assert.ok(page('/private-label/').includes('href="/wholesale-to/'+slug+'/"'));
}
for (const prefix of ['nl','pt-br','ru']) {
  assert.doesNotMatch(page('/'+prefix+'/inquiry/'), /Tell us what you need \*/);
  for(const slug of paths.slice(0,3)) {
    const html = page('/'+prefix+'/wholesale-to/'+slug+'/');
    assert.doesNotMatch(html,/#bulk=|#brief-|REQUEST A .*? QUOTE|Made in Guangzhou, China · Stock/);
    assert.ok(html.includes('href="/'+prefix+'/inquiry/#quote-form"'));
  }
}
for (const path of ['/es/wholesale-to/mexico/','/de/wholesale-to/germany/','/es/fabricante-ropa-deportiva-espana/']) {
  const html = page(path);
  assert.doesNotMatch(html,/calzoncillos|maßgeschneiderte Slips|Semmelbrösel/);
  const schemas = Array.from(html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs),m=>JSON.parse(m[1])).flat();
  const faq = schemas.find(n=>n['@type']==='FAQPage');
  assert.ok(faq?.mainEntity?.length,path);
  const visible = html.replace(/<script\b[^>]*>.*?<\/script>/gs,'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ');
  for (const x of faq.mainEntity) assert.ok(visible.includes(x.name) && visible.includes(x.acceptedAnswer.text),path+' '+x.name);
}
assert.ok(page('/blogs/activewear-colorfastness-testing-guide/').includes('href="/inquiry/#brief-color-test"'));
assert.ok(page('/private-label/').includes('href="/inquiry/#brief-branding"'));
console.log('Market quote links, language isolation and localized FAQ parity verified.');
