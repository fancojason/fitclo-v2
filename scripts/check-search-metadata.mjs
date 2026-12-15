import { metadata } from './search-metadata.mjs';
import { readFileSync } from 'node:fs';
const read = file => readFileSync('dist/'+file, 'utf8');
const rows = [...read('sitemap-0.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(([,url]) =>
  [url, ...metadata(read(new URL(url).pathname.slice(1)+'index.html'))]);
for (const [index,label,limit] of [[1,'title',65],[2,'description',160]]) {
  const seen = new Map();
  for (const row of rows) {
    const value = row[index];
    if (!seen.has(value)) seen.set(value, []);
    seen.get(value).push(row[0]);
  }
  const duplicates = [...seen.values()].filter(group => group.length > 1);
  console.log(label, {total:rows.length, missing:seen.get('')?.length ?? 0,
    aboveReviewLength:rows.filter(r=>[...r[index]].length>limit).length, duplicates});
  if (!rows.length || seen.has('') || duplicates.length) process.exitCode = 1;
}
