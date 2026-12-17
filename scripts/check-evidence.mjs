import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const read = p => readFileSync('dist/'+p,'utf8');
const slug = 'manufacturing-quality-evidence/';
const html = read(slug+'index.html');
const sitemap = read('sitemap-0.xml');
const page = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap(m=>JSON.parse(m[1])).find(n=>n['@type']==='WebPage');
const visible=html.split('<article class="evidence"').at(-1).split('</article>')[0];
assert.ok(sitemap.includes(page.url));
assert.equal(page.video.length,2);
for(const video of page.video){
  const src=new URL(video.contentUrl).pathname;
  assert.ok(visible.includes(src));
  assert.ok(existsSync('dist'+new URL(video.thumbnailUrl).pathname));
  const bytes=readFileSync('dist'+src);
  const i=bytes.indexOf('mvhd')+4;
  assert.equal(bytes[i],0);
  assert.equal(video.duration,'PT'+bytes.readUInt32BE(i+16)/bytes.readUInt32BE(i+12)+'S');
}
for(const q of page.hasPart) assert.ok(visible.includes(q.name)&&visible.includes(q.acceptedAnswer.text));
for(const [,link] of visible.matchAll(/href="(\/[^"]+)"/g)){
  if(link.startsWith('/downloads/')) assert.ok(existsSync('dist'+link));
  else assert.ok(sitemap.includes('https://www.fitcloo.com'+link.split('#')[0]+'</loc>'),link);
}
const rows=read('downloads/fitclo-lot-review.csv').trim().split(/\r?\n/);
assert.equal(rows.length,31);
for(const row of rows) assert.equal(row.split(',').length,17);
for(const f of ['index.html','llms.txt','supplier-facts/index.html','capabilities/index.html'])assert.ok(read(f).includes('/'+slug));
console.log('Verified media duration, worksheet, visible answers and source links.');
