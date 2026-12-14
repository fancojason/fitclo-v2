import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const site = 'https://www.fitcloo.com';
const read = file => readFileSync('dist/'+file, 'utf8');
const paths = [...read('sitemap-0.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => {
  assert.ok(url.startsWith(site+'/'), url);
  return url.slice(site.length);
});
const outgoing = new Map(paths.map(path => [path, new Set()]));
assert.equal(outgoing.size, paths.length, 'Duplicate sitemap URLs');
const languages = new Map();
for (const path of paths) {
  const html = read(path.slice(1)+'index.html');
  const head = html.split('</head>')[0];
  const links = head.match(/<link\b[^>]*>/gi) ?? [];
  const href = tag => tag.match(/\bhref="([^"]+)"/)?.[1];
  assert.deepEqual(links.filter(t => t.includes('rel="canonical"')).map(href), [site+path], path);
  assert.doesNotMatch(head, /<meta\b(?=[^>]*name="(?:robots|googlebot|bingbot)")([^>]*noindex)/i, path);
  const group = new Map();
  for (const tag of links.filter(t => t.includes('hreflang='))) {
    const code = tag.match(/hreflang="([^"]+)"/)[1].toLowerCase();
    assert.ok(!group.has(code), path+' duplicate '+code);
    assert.ok(href(tag).startsWith(site+'/'), tag);
    group.set(code, href(tag).slice(site.length));
  }
  languages.set(path, group);
  const body = html.replace(/<(script|style|template)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
  for (const [, raw] of body.matchAll(/<a\b[^>]*?\shref="([^"]+)"/gi)) {
    if (!raw || !raw.startsWith('/') && !raw.startsWith(site+'/')) continue;
    const url = new URL(raw, site);
    if (url.origin !== site) continue;
    const target = url.pathname.replace(/\/?$/, '/');
    if (outgoing.has(target)) outgoing.get(path).add(target);
  }
}
for (const [path, group] of languages) {
  for (const target of group.values()) assert.deepEqual(languages.get(target), group, path+' -> '+target);
}
const depth = new Map([['/',0]]);
for (const [path, level] of depth) {
  for (const target of outgoing.get(path)) if (!depth.has(target)) depth.set(target, level+1);
}
const missing = paths.filter(p => !depth.has(p));
console.log({ pages: paths.length, reachable: depth.size, maxDepth: Math.max(...depth.values()), missing: missing.slice(0,10) });
assert.equal(missing.length, 0);
