// Read-only production verification. No IndexNow credentials are given to this step.
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { metadata } from './search-metadata.mjs';

const dir = process.argv[2];
const origin = 'https://www.fitcloo.com';
const paths = xml => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
const built = paths(await readFile(join(dir,'sitemap-0.xml'),'utf8'));
const readLive = async url => {
  const response = await fetch(url,{redirect:'manual',signal:AbortSignal.timeout(15000)});
  if (response.status !== 200) throw Error('HTTP '+response.status);
  if (/\b(noindex|none)\b/i.test(response.headers.get('x-robots-tag') || '')) throw Error('X-Robots-Tag');
  return response.text();
};
const live = new Set(paths(await readLive(origin+'/sitemap-0.xml')));
if (!built.length || built.length !== live.size || built.some(u => !live.has(u))) throw Error('Live sitemap differs from build');
const failures = [];
const check = async url => {
  const target = new URL(url);
  if (target.origin !== origin || !/^\/[a-z0-9/_-]*\/?$/.test(target.pathname) || url !== origin+target.pathname) throw Error('Unexpected sitemap URL');
  const expected = await readFile(join(dir,target.pathname.slice(1),'index.html'),'utf8');
  for (let attempt=0; attempt<2; attempt++) {
    try {
      const html = await readLive(url);
      const head = html.split('</head>',1)[0];
      const link = head.match(/<link\b[^>]*\brel="canonical"[^>]*>/i)?.[0];
      if (link?.match(/\bhref="([^"]+)"/)?.[1] !== url) throw Error('canonical');
      if (/<meta\b(?=[^>]*name="(?:robots|googlebot|bingbot)")(?=[^>]*content="[^"]*\b(?:noindex|none)\b)[^>]*>/i.test(head)) throw Error('noindex');
      if (metadata(html).join('\n') !== metadata(expected).join('\n')) throw Error('metadata');
      if (!html.includes('/css/buyer-navigation.css') || !html.includes('/js/buyer-navigation.js')) throw Error('missing release assets');
      return;
    } catch (e) {
      if (attempt) failures.push({url,reason:e.message});
      else await delay(1200);
    }
  }
};
for(let i=0;i<built.length;i+=5) {
  await Promise.all(built.slice(i,i+5).map(check));
  if (failures.length>=20) throw Error('Stopped after repeated failures '+JSON.stringify(failures.slice(0,5)));
  if (i%100===95) console.log('Checked '+(i+5)+' pages');
  await delay(250);
}
console.log(JSON.stringify({checked:built.length,failed:failures.length,failures}));
if (failures.length) process.exitCode=1;
