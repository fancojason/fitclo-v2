import { buyerNavigation } from './buyer-navigation.mjs';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const site = 'https://www.fitcloo.com';
const names = { en: 'English', es: 'Español', de: 'Deutsch', ru: 'Русский', nl: 'Nederlands', 'pt-br': 'Português (Brasil)' };
const alternate = /<link\b[^>]*\bhreflang="[^"]+"[^>]*>/gi;
const locale = path => path.match(/^\/(es|de|nl|ru|pt-br)\//)?.[1] ?? 'en';

// Run after all mirrors exist. The English page owns the mapping, including translated slugs.
export function linkLocales(root) {
  const read = file => readFileSync(join(root, file), 'utf8');
  const paths = new Set([...read('sitemap-0.xml').matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map(m => new URL(m[1])).filter(url => url.origin === site && url.pathname.endsWith('/')).map(url => url.pathname));
  const groups = new Map();
  for (const path of paths) {
    if (locale(path) !== 'en') continue;
    const head = read(path+'index.html').split('</head>')[0];
    const group = new Map([['en', path]]);
    for (const tag of head.match(alternate) ?? []) {
      const lang = tag.match(/hreflang="([^"]+)"/i)[1].toLowerCase();
      const href = tag.match(/href="([^"]+)"/i)?.[1];
      if (!href?.startsWith(site+'/')) continue;
      const target = href.slice(site.length);
      if (lang !== 'en' && lang === locale(target) && paths.has(target)) group.set(lang, target);
    }
    if (group.size < 2) continue;
    for (const target of group.values()) {
      if (groups.has(target)) throw Error('Ambiguous translation: '+target);
      groups.set(target, group);
    }
  }
  // The Spanish editorial archive is distinct from the buyer guides at /es/guias/.
  // Static Spanish pages include translated addresses even outside alternate groups.
  for (const path of paths) {
    if (!path.startsWith('/es/')) continue;
    const file = join(root, path, 'index.html');
    const source = readFileSync(file, 'utf8');
    const fixed = source.replace(/\bventas@fitcloo\.com\b/gi, 'sales@fitcloo.com');
    if (source !== fixed) writeFileSync(file, fixed);
  }
  // Keep the archive self-canonical without claiming the same English counterpart.
  if (paths.has('/es/guides/') && !groups.has('/es/guides/')) {
    const file = join(root, 'es/guides/index.html');
    const html = readFileSync(file, 'utf8');
    writeFileSync(file, html.replace(alternate, ''));
  }
  let changed = 0;
  for (const [path, group] of groups) {
    const lang = locale(path);
    const original = read(path+'index.html');
    const tags = [...group, ['x-default', group.get('en')]].map(([code, url]) =>
      `<link rel="alternate" hreflang="${code === 'pt-br' ? 'pt-BR' : code}" href="${site}${url}">`).join('');
    let html = original.replace(/<head\b[^>]*>[\s\S]*?<\/head>/i, head =>
      head.replace(alternate, '').replace('</head>', tags+'</head>'));
    if (path === '/de/blogs/') {
      html = html.replace(/(<a\s[^>]*?\bhref=")(\/blogs\/[-\w]+\/?)(?=")/g, (match, start, href) => {
        const target = groups.get(href.replace(/\/?$/, '/'))?.get('de');
        return target ? start+target : match;
      });
    }
    if (!html.includes('data-page-languages')) {
      const links = [...group].filter(([code]) => code !== lang).map(([code, url]) =>
        `<a href="${url}" lang="${code}" hreflang="${code}" style="text-decoration:underline;text-underline-offset:3px">${names[code]}</a>`).join('');
      html = html.replace('</footer>', () => `<div data-page-languages style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px 18px;padding:16px;color:#ccc;font-size:14px">${links}</div></footer>`);
    }
    if (html !== original) {
      writeFileSync(join(root, path,'index.html'), html);
      changed++;
    }
  }
  for (const path of paths) {
    const file = join(root, path, 'index.html');
    const page = readFileSync(file, 'utf8');
    const updated = buyerNavigation(page, path, paths, groups);
    if (updated !== page) writeFileSync(file, updated);
  }
  return changed;
}

export default function localeLinks() {
  return { name: 'fitclo-locale-links', hooks: {
    'astro:build:done': ({ dir, logger }) => logger.info('Linked '+linkLocales(fileURLToPath(dir))+' translated pages')
  }};
}
