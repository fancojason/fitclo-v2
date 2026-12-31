import { stockLayout, stockAssets } from './stock-layout.mjs';
import { buyerNavigation } from './buyer-navigation.mjs';
import { localizedInquiry, choices } from './localized-inquiry.mjs';
import { setLocales } from './set-locales/index.mjs';
import { finishBuyerPages } from './localized-inquiry/weekly.mjs';
import { brazilianGuides } from './localized-inquiry/pt-br-guides.mjs';
import { brazilianNavigation } from './localized-inquiry/pt-br-navigation.mjs';
import { russianSetCopy } from './localized-inquiry/ru-stock-sets.mjs';
import { alignMarketGuides } from './localized-inquiry/market-guide-links.mjs';
import { finishEnglishSets } from './localized-inquiry/en-matching-sets.mjs';
import { finishEnglishBras } from './localized-inquiry/en-sports-bras.mjs';
import { syncStockCatalogs } from './localized-inquiry/stock-catalogs.mjs';
import { readyStockCatalog } from '../src/data/readyStockCatalog.ts';
import { productCatalog } from '../src/data/productCatalog.ts';
import { productDetailLinks } from '../src/data/productDetailLinks.ts';
import { catalogActions, catalogCopy } from '../src/lib/catalog-actions.ts';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const site = 'https://www.fitcloo.com';
const names = { en: 'English', es: 'Español', de: 'Deutsch', ru: 'Русский', nl: 'Nederlands', 'pt-br': 'Português (Brasil)' };
const alternate = /<link\b[^>]*\bhreflang="[^"]+"[^>]*>/gi;
const locale = path => path.match(/^\/(es|de|nl|ru|pt-br)\//)?.[1] ?? 'en';

// Archived articles can have an author footer before the actual site footer.
// Match the split wordmark only. "Pasvorm" is also a valid Dutch product term.
function localizeFooter(html, path) {
  const lang = locale(path);
  if (lang !== 'es' && lang !== 'nl') return html;
  const mark = lang === 'es'
    ? 'Encajar<span class="text-[#C9A84C]">clo</span>'
    : 'Pasvorm<span class="text-[#C9A84C]">kl</span>';
  return html.replace(/<footer\b[^>]*>[\s\S]*?<\/footer>/gi, footer => {
    if (!footer.includes('bg-[#06060a]')) return footer;
    const fixed = footer.replace(mark, 'FIT<span class="text-[#C9A84C]">CLO</span>');
    if (lang !== 'es') return fixed;
    // Only translated layout notes that leaked into standalone text nodes.
    return fixed.replace(/(>\s*)(?:Borde degradado sutil|Sección de marca y boletín|Boletín mínimo|Cuadrícula de enlaces|Barra inferior)(?=\s*<)/g, '$1');
  });
}

const catalogByCode = new Map(productCatalog.map(product => [product.styleCode, product]));

// On tablets a wrapped language slot puts the left edge of the menu off
// screen. Keep it with the wordmark and let the nav wrap below. The other
// header has a desktop logo next to a longer, translated row of links.
const ruCoreMenu = `
@media(min-width:768px) and (max-width:1023px){
  header .language-menu-slot{margin-inline-start:auto;order:2}
  header nav.order-3{width:100%;order:3}
}
`;
const ruArticleMenu = `
@media(max-width:1023px){
  header>div:has(.language-menu-slot){padding-block:10px;row-gap:8px}
  header nav.order-3{column-gap:12px;row-gap:4px}
}
@media(max-width:767px){main>article:first-child{padding-block-start:24px}}
@media(max-width:374px){main>article:first-child{padding-block-start:40px}}
`;
const ruDesktopMenu = `
@media(min-width:1024px) and (max-width:1399px){
  header nav[class*="lg:flex"]{margin-inline-start:22px;column-gap:clamp(12px,calc(8vw - 72px),32px)}
  header>div:nth-child(2){padding-inline:22px}
  header nav[class*="lg:flex"]>a.quote-nav-button{padding-inline:14px}
}
`;

// The Russian mirror can translate EN to a second, selected RU, or keep
// a home shortcut even though the matching article has been published.
// Repair both header selects from the verified alternate group. Never
// derive a translated product or article URL by stripping the prefix.
function russianNavigation(page, path, group, paths, russianOriginal) {
  const mark = 'Подходит<span class="text-[#C9A84C]">Кло</span>';
  const logo = 'FIT<span class="text-[#C9A84C]">CLO</span>';
  const blog = path.startsWith('/ru/blogs/') && paths.has('/blogs/');
  const fallback = blog ? ' · Блог' : ' · Главная';
  const shortcuts = new Set();
  let css = '';
  const html = page.replace(/<(header|footer)\b[^>]*>[\s\S]*?<\/\1>/gi, (part, tag) => {
    const fixed = part.replace(mark, logo);
    // Some Russian originals live at unprefixed /blogs/ URLs. Their
    // English menu entry must not send buyers back to a Russian article.
    if (tag === 'footer' && russianOriginal && blog) {
      return fixed.replace('<a href="'+group.get('en')+'" lang="en" hreflang="en" ',
        '<a href="/blogs/" lang="en" ').replace(/(<a href="\/blogs\/" lang="en" [^>]*>English)<\/a>/,
          '$1<span lang="ru"> · Блог</span></a>');
    }
    if (tag !== 'header' || !fixed.includes('data-language-selector')) return fixed;
    if (fixed.includes('language-menu-slot')) {
      css = ruCoreMenu;
      if (russianOriginal || !group) css += ruArticleMenu;
    } else if (fixed.includes('lg:flex')) css = ruDesktopMenu;
    if (path === '/ru/') return fixed;
    return fixed.replace(/(<select\b[^>]*\bdata-language-selector\b[^>]*>)([\s\S]*?)<\/select>/g, (all, open, body) => {
      if (!body.includes('selected="">RU</option>') && !body.includes('value="/" data-language="en"')) return all;
      if (group && (group.get('ru') !== path || !group.get('en'))) throw Error('Check Russian alternates for '+path);
      const options = [];
      for (const lang of ['en','es','de','nl','pt-br','ru']) {
        const code = lang === 'pt-br' ? 'pt-BR' : lang;
        const current = lang === 'ru';
        const target = current ? path : lang === 'en' && russianOriginal ? null : group?.get(lang);
        const home = lang === 'en' ? '/' : '/'+lang+'/';
        // Keep the reader in the article archive when a translation is
        // missing. The standalone Russian landing page has only home links.
        const destination = target || (blog ? home+'blogs/' : home);
        if (!paths.has(destination)) throw Error('Missing Russian menu destination '+destination);
        if (!target) shortcuts.add(code);
        options.push('<option value="'+destination+'" data-language="'+code+'"'+
          (current ? ' selected' : '')+'>'+names[lang]+(target ? '' : fallback)+'</option>');
      }
      return open+options.join('')+'</select>';
    });
  });
  // The enhanced menu supplies language names itself. Scope these labels
  // to just this Russian page, leaving the shared menu asset unchanged.
  if (shortcuts.size) {
    const selectors = [...shortcuts].map(code =>
      'header .language-menu__item[data-language="'+code+'"] .language-menu__item-name::after');
    css += selectors.join(',')+'{content:"'+fallback+'"}';
  }
  return css ? html.replace('</head>', '<style data-ru-navigation>'+css+'</style></head>') : html;
}

// The archived German quote header has two language selectors. Use the same
// published alternates as the footer. de-quote.js adds the current SKU only
// when the buyer switches, before the shared change handler navigates.
function germanInquiryMenu(page, group) {
  const options = ['en','es','de','nl','pt-br','ru'].filter(lang => group.has(lang)).map(lang => {
    const target = group.get(lang);
    if (!target.endsWith('/inquiry/')) throw Error('Unexpected inquiry alternate '+target);
    const code = lang === 'pt-br' ? 'pt-BR' : lang;
    return '<option value="'+target+'" data-language="'+code+'"'+
      (lang === 'de' ? ' selected' : '')+'>'+names[lang]+'</option>';
  }).join('');
  return page.replace(/<header\b[^>]*>[\s\S]*?<\/header>/i, header =>
    header.replace(/(<select\b[^>]*\bdata-language-selector\b[^>]*>)[\s\S]*?<\/select>/g,
      (_, open) => open+options+'</select>'));
}

// Run after the localized catalog pass. Only offer models actually linked
// from German quote buttons, using the same units as the main quote form.
function germanInquiry(root) {
  const file = join(root,'de/inquiry/index.html');
  const page = readFileSync(file,'utf8');
  if (page.includes('id="de-quote-models"')) return;
  const catalog = readFileSync(join(root,'de/products/index.html'),'utf8');
  const models = new Map();
  for (const [,sku] of catalog.matchAll(/href="\/de\/inquiry\/\?style=([^"&#]+)#inquiry-form"/g)) {
    const code = decodeURIComponent(sku);
    const p = catalogByCode.get(code);
    if (!p) throw Error('Unknown German quote style '+code);
    models.set(code, /sets/i.test(p.moq) || p.category==='matching-sets' || code==='3335' ? 'Set' : 'Stück');
  }
  if (!models.size || !page.includes('</header>')) throw Error('Missing German quote markup');
  const data = JSON.stringify([...models]).replaceAll('<','\\u003c');
  const client = readFileSync(new URL('./localized-inquiry/de-quote.js',import.meta.url),'utf8');
  writeFileSync(file,page.replace('</header>', () => '</header>'+
    '<script type="application/json" id="de-quote-models">'+data+'</script>'+
    '<script data-de-quote>'+client+'</script>'));
}

// Only the Russian inquiry page needs this draft. Accept a detail referrer
// only if the Russian detail is actually published for that catalog item.
function russianInquiry(page, paths) {
  const details = [];
  for (const [code,product] of catalogByCode) {
    const detail = productDetailLinks[product.id];
    if (detail && paths.has('/ru'+detail)) details.push(['/ru'+detail,code]);
  }
  const data = JSON.stringify({codes:[...catalogByCode.keys()],details}).replaceAll('<','\\u003c');
  const client = readFileSync(new URL('./localized-inquiry/ru-quote.js',import.meta.url),'utf8');
  return page.replace('</header>', () => '</header>'+
    '<script type="application/json" id="ru-quote-models">'+data+'</script>'+
    '<script data-ru-quote>'+client+'</script>');
}

const actionStyles = readFileSync(new URL('../src/styles/catalog-actions.css', import.meta.url), 'utf8');

// ES and DE include archived markup. Other mirrors inherit the English card
// but remove its bulk form link. Restore one localized action row in both cases.
function localizeCatalog(html, path) {
  const lang = locale(path);
  if (lang === 'en' || !html.includes('class="catalog-product ')) return html;
  // Archived pages predate Astro's inline styles for the new action row.
  if (!html.includes('class="catalog-actions"')) {
    html = html.replace('</head>', () => '<style>' + actionStyles + '</style></head>');
  }
  if (path === '/' + lang + '/products/') {
    const trial = catalogCopy[lang].trial;
    html = html.replace(/(<h1\b[^>]*>[^<]+<\/h1>\s*(?:<a\b[^>]*>[^<]+<\/a>\s*)?<p\b[^>]*>)[^<]+<\/p>/, '$1' + trial + '</p>');
    const description = {
      nl: 'Zoek sportbeha’s, leggings en sets op artikelcode. Vraag Fitclo naar proeforders, private label en offertes voor meerdere modellen.',
      'pt-br': 'Busque tops, leggings e conjuntos por código. Consulte a Fitclo sobre pedidos de teste, marca própria e cotações para vários modelos.',
    }[lang];
    if (description) {
      html = html.replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*"/g, '$1' + description + '"');
    }
  }
  return html.replace(/<article\b([^>]*\bdata-wa-product-code="([a-zA-Z0-9+_. -]+)"[^>]*)>([\s\S]*?)<\/article>/g,
    (original, attrs, sku, body) => {
      if (!attrs.includes('class="catalog-product ') || body.includes('data-style-quote')) return original;
      const product = catalogByCode.get(sku);
      if (!product) throw Error('Missing catalog data for ' + sku + ' on ' + path);
      const actions = catalogActions(product, lang);
      const footer = /<div class="(?:catalog-actions|mt-auto bg-white px-3 pb-4 pt-2 text-center)"[^>]*>[\s\S]*?<\/div>\s*$/;
      if (!footer.test(body)) throw Error('Missing catalog actions for ' + sku + ' on ' + path);
      const row = '<div class="catalog-actions">' +
        (actions.note ? '<p>' + actions.note + '</p>' : '') +
        '<a class="catalog-chat-button" href="' + actions.chatHref.replaceAll('&', '&amp;') + '" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp · ' + sku + '">WhatsApp</a>' +
        '<a class="catalog-quote-button" data-style-quote href="' + actions.quoteHref + '" aria-label="' + actions.request + '">' + actions.label + '</a></div>';
      return '<article' + attrs + '>' + body.replace(footer, () => row) + '</article>';
    });
}

// Run after all mirrors exist. The English page owns the mapping, including translated slugs.
export function linkLocales(root) {
  const assets = stockAssets(root);
  const buyerForms = localizedInquiry(root, productCatalog);
  const read = file => readFileSync(join(root, file), 'utf8');
  const mappedPaths = () => new Set([...read('sitemap-0.xml').matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map(m => new URL(m[1])).filter(url => url.origin === site && url.pathname.endsWith('/')).map(url => url.pathname));
  const paths = mappedPaths();
  const groups = new Map();
  const russianOriginals = new Set();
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
    if (group.has('ru') && /<html\b[^>]*\blang="ru"/i.test(head)) russianOriginals.add(group.get('ru'));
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
    if (path === '/de/inquiry/') html = germanInquiryMenu(html, group);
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
    const localized = stockLayout(buyerNavigation(localizeCatalog(page, path), path, paths, groups), path, paths, assets);
    const guided = brazilianGuides(localizeFooter(buyerForms(localized, path), path), path);
    const navigated = path.startsWith('/ru/')
      ? russianNavigation(guided, path, groups.get(path), paths, russianOriginals.has(path))
      : brazilianNavigation(guided, path, groups.get(path), catalogByCode);
    const updated = path === '/ru/inquiry/' ? russianInquiry(navigated, paths) : russianSetCopy(navigated, path);
    if (updated !== page) writeFileSync(file, updated);
  }
  setLocales(root, productCatalog, choices);
  finishBuyerPages(root, mappedPaths());
  // Dutch and Brazilian guides finish their menus in earlier passes.
  for (const ru of russianOriginals) {
    const group = groups.get(ru);
    for (const path of group.values()) {
      const original = read(path+'index.html');
      const aligned = alignMarketGuides(original, path, group, paths);
      if (aligned !== original) writeFileSync(join(root, path,'index.html'), aligned);
    }
  }
  finishEnglishSets(root);
  finishEnglishBras(root, { ready: readyStockCatalog, links: productDetailLinks, paths: mappedPaths() });
  syncStockCatalogs(root, {catalog: productCatalog, ready: readyStockCatalog,
    links: productDetailLinks, paths: mappedPaths(), groups, localizeCatalog});
  germanInquiry(root);
  return changed;
}

export default function localeLinks() {
  return { name: 'fitclo-locale-links', hooks: {
    'astro:build:done': ({ dir, logger }) => logger.info('Linked '+linkLocales(fileURLToPath(dir))+' translated pages')
  }};
}
