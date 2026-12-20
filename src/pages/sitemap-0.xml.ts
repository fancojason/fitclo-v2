import { intelligenceCategories } from '../data/intelligence';
import { fitGuides } from '../data/fitGuides';
import { productCategories } from '../data/productCategories';
import { marketLandingPaths } from '../data/marketLandingPages';
import { spanishMarketLandingPaths } from '../data/spanishMarketLandingPages';
import { spanishCategoryPages } from '../content/es/categories';
import { spanishProducts } from '../content/es/products';
import { spanishGuides } from '../content/es/guides';
import { coreLocales, corePageSlugs, corePath, type CoreLanguage } from '../content/core-locales';
import spanishMirrorPaths from '../data/spanishMirrorPaths.json';
import germanMirrorPaths from '../data/germanMirrorPaths.json';
import germanBlogPaths from '../data/de-MirrorPaths.json';
import dutchMirrorPaths from '../data/nl-MirrorPaths.json';
import portugueseMirrorPaths from '../data/pt-br-MirrorPaths.json';
import russianMirrorPaths from '../data/russianMirrorPaths.json';

const site = 'https://www.fitcloo.com';

import { programs } from '../data/buyerPrograms';
const staticPages = [
  ...programs.map(p=>'/sourcing/'+p.slug+'/'),
  ...spanishMirrorPaths.map((path) => `/es${path}`),
  ...germanMirrorPaths.map((path) => `/de${path}`),
  ...dutchMirrorPaths.map(path => `/nl${path}`),
  ...portugueseMirrorPaths.map(path => `/pt-br${path}`),
  ...germanBlogPaths.map((path) => `/de${path}`),
  ...russianMirrorPaths.map((path) => `/ru${path}`),
  ...Object.keys(coreLocales).flatMap((language) => corePageSlugs.map((page) => corePath(language as CoreLanguage, page))),
  '/wholesale-to/philippines/',
  '/es/fabricante-ropa-deportiva-espana/',
  ...spanishGuides.map((guide) => `/es/guias/${guide.slug}/`),
  ...spanishProducts.map((product) => `/es/products/${product.slug}/`),
  ...spanishCategoryPages.map((page) => `/es/${page.slug}/`),
  '/',
  '/about/',
  '/supplier-facts/',
  '/manufacturing-quality-evidence/',
  '/activewear-sourcing-questions/',
  '/activewear-intelligence/',
  '/activewear-sampling-product-development/',
  '/activewear-quality-control-inspection/',
  '/activewear-tech-pack-pattern-development/',
  '/blogs/',
  '/capabilities/',
  '/contact/',
  '/es/',
  '/es/guias/',
  '/es/contact/',
  '/es/oem-activewear-manufacturer/',
  '/es/private-label-activewear/',
  '/es/ready-stock-activewear/',
  '/custom-activewear-labels-packaging/',
  '/guides/',
  '/nl/guides/',
  '/pt-br/guides/',
  '/ru/guides/',
  '/ru/products/',
  '/inquiry/',
  '/private-label/',
  '/private-label-pilates-clothing/',
  '/wholesale-flare-yoga-pants/',
  '/printed-contrast-activewear-wholesale/',
  '/private-label-yoga-sets/',
  '/private-label-sports-bras/',
  '/premium-womens-activewear-manufacturer-china/',
  '/private-label-leggings/',
  '/products/',
  '/oem-activewear-manufacturer/',
  '/ready-to-ship/',
  '/ru/china-activewear-manufacturer-russia/',
  '/seamless-activewear-manufacturer/',
  '/tennis-wear-manufacturer/',
  '/gym-shorts-manufacturer/',
];

const guidePages = [
  '/guides/leggings/',
  '/guides/moq/',
  '/guides/pricing/',
  '/guides/sport-bras/',
  '/guides/yoga-sets/',
];

const blogModules = import.meta.glob('./blogs/*.astro', { eager: true });
const blogPages = Object.keys(blogModules)
  .map((path) => path.replace('./blogs/', '').replace(/\.astro$/, ''))
  .filter((slug) => slug !== 'index')
  .filter((slug) => !slug.includes('.'))
  .map((slug) => `/blogs/${slug}/`);

const intelligenceCategoryPages = intelligenceCategories.map(
  (category) => `/activewear-intelligence/${category.slug}/`,
);

const productCategoryPages = productCategories.map(
  (category) => `/products/${category.slug}/`,
);

const productModules = import.meta.glob('./products/*.astro', { eager: true });
const productDetailPages = Object.keys(productModules)
  .map((path) => path.replace('./products/', '').replace(/\.astro$/, ''))
  .filter((slug) => slug !== 'index' && !slug.startsWith('['))
  .map((slug) => `/products/${slug}/`);

const lastModifiedByPath = new Map<string, string>([
  ['/blogs/white-label-vs-private-label-activewear/', '2026-10-15'],
  ['/oem-activewear-manufacturer/', '2026-10-15'],
  ['/tennis-wear-manufacturer/', '2026-10-15'],
  ['/private-label-sports-bras/', '2026-10-15'],
  ['/printed-contrast-activewear-wholesale/', '2026-10-15'],
  ['/wholesale-flare-yoga-pants/', '2026-10-15'],
  ['/private-label-pilates-clothing/', '2026-10-15'],
  ['/wholesale-to/philippines/', '2026-09-23'],
  ['/products/tz2570-4/', '2026-09-22'],
  ['/blogs/polka-dot-contrast-trim-activewear-wholesale/', '2026-09-22'],
  ['/es/fabricante-ropa-deportiva-espana/', '2026-09-13'],
  ...spanishGuides.map((guide): [string, string] => [`/es/guias/${guide.slug}/`, '2026-09-07']),
  ['/es/guias/problemas-calidad-ropa-deportiva-muestra-produccion/', '2026-10-17'],
  ...spanishProducts.map((product): [string, string] => [`/es/products/${product.slug}/`, '2026-09-07']),
  ...spanishCategoryPages.map((page): [string, string] => [`/es/${page.slug}/`, '2026-09-06']),
  ['/', '2026-12-17'],
  ['/blogs/activewear-manufacturing-cost-guide/', '2026-12-15'],
  ['/blogs/four-needle-six-thread-engineering/', '2026-12-15'],
  ['/blogs/nylon-66-vs-standard-nylon/', '2026-12-15'],
  ['/manufacturing-quality-evidence/', '2026-12-17'],
  ['/supplier-facts/', '2026-12-17'],
  ['/activewear-sourcing-questions/', '2026-12-16'],
  ['/blogs/fabrics/', '2026-12-15'],
  ['/blogs/sports-bra-padding-options-manufacturing-guide/', '2026-12-15'],
  ['/about/', '2026-07-10'],
  ['/activewear-intelligence/', '2026-12-18'],
  ['/blogs/', '2026-12-18'],
  ...fitGuides.map((guide): [string, string] => [guide.link, guide.publishedIso]),
  ['/blogs/private-label-pilates-clothing-manufacturer-guide/', '2026-10-07'],
  ['/blogs/flare-yoga-pants-wholesale-buyer-guide/', '2026-10-07'],
  ['/blogs/activewear-colorfastness-testing-guide/', '2026-12-15'],
  ['/blogs/zip-front-sports-bra-development-guide/', '2026-08-18'],
  ['/blogs/built-in-bra-tank-stay-put-leggings-development-guide/', '2026-08-18'],
  ['/capabilities/', '2026-12-17'],
  ['/contact/', '2026-07-10'],
  ['/es/', '2026-09-04'],
  ['/es/guias/', '2026-10-17'],
  ['/es/contact/', '2026-09-04'],
  ['/es/oem-activewear-manufacturer/', '2026-09-04'],
  ['/es/private-label-activewear/', '2026-09-04'],
  ['/es/ready-stock-activewear/', '2026-09-04'],
  ['/guides/', '2026-07-10'],
  ['/inquiry/', '2026-12-17'],
  ['/private-label/', '2026-10-15'],
  ['/premium-womens-activewear-manufacturer-china/', '2026-07-27'],
  ['/products/', '2026-12-16'],
  ['/products/capri-workout-set/', '2026-07-23'],
  ['/products/matching-sets/', '2026-12-10'],
  ['/products/racerback-tennis-skirt-set/', '2026-07-23'],
  ['/products/three-quarter-sleeve-capri-workout-set/', '2026-07-23'],
  ['/products/premium-3-piece-yoga-set/', '2026-07-28'],
  ['/products/tz4535-12/', '2026-09-01'],
  ['/products/3708/', '2026-09-01'],
  ['/products/0636/', '2026-09-03'],
  ['/products/womens-yoga-set/', '2026-07-16'],
  ['/products/wide-leg-workout-set/', '2026-07-17'],
  ['/ready-to-ship/', '2026-10-15'],
  ['/ru/china-activewear-manufacturer-russia/', '2026-07-28'],
  ['/blogs/russia-activewear-sourcing-from-china/', '2026-07-28'],
  ['/blogs/wholesale-yoga-sets-russia-fitness-brands/', '2026-07-28'],
  ['/blogs/ready-stock-activewear-russian-boutiques/', '2026-07-28'],
  ['/blogs/private-label-leggings-russia-online-stores/', '2026-07-28'],
  ['/blogs/sports-bras-gym-sets-russia-wholesale/', '2026-07-28'],
  ['/blogs/activewear-manufacturer-ecuador-import-planning/', '2026-07-15'],
  ['/blogs/activewear-manufacturer-honduras/', '2026-07-15'],
  ['/blogs/activewear-pockets-skorts-utility-design/', '2026-07-23'],
  ['/blogs/best-activewear-manufacturers-in-china-2026/', '2026-07-27'],
  ['/blogs/capri-leggings-workout-set-trend-2026/', '2026-07-17'],
  ['/blogs/china-activewear-manufacturer-faq/', '2026-07-24'],
  ['/blogs/custom-activewear-manufacturing-process/', '2026-07-14'],
  ['/blogs/dfyne-style-activewear-manufacturing/', '2026-07-14'],
  ['/blogs/latin-america-activewear-sourcing-guide/', '2026-07-15'],
  ['/blogs/leggings-pilling-sheer-roll-down-quality-checklist/', '2026-07-18'],
  ['/blogs/no-front-seam-leggings-camel-toe-free-activewear/', '2026-07-23'],
  ['/blogs/private-label-activewear-manufacturer-costa-rica/', '2026-07-15'],
  ['/blogs/private-label-activewear-nicaragua/', '2026-07-15'],
  ['/blogs/starting-activewear-brand-reddit-questions-2026/', '2026-07-18'],
  ['/blogs/supportive-sports-bras-large-bust-design-guide/', '2026-07-23'],
  ['/blogs/why-workout-clothes-smell-polyester-nylon-fabric-guide/', '2026-07-18'],
]);

// Pages with substantive changes to the buying journey and sourcing guidance.
for (const path of [
  '/', '/es/', '/activewear-sourcing-questions/', '/inquiry/', '/products/', '/ready-to-ship/', '/products/sports-bras/',
  '/blogs/fabrics/', '/blogs/sports-bra-padding-options-manufacturing-guide/',
  '/products/wxyy489/', '/products/xtny7025/', '/products/b3086/', '/products/fwx2551/',
  '/products/b3086-k7013/', '/products/tzdkyy488/', '/products/5496/', '/products/ck6258/',
  '/products/ck6259/', '/products/5296/',
]) lastModifiedByPath.set(path, '2026-12-19');

for (const path of [
  '/wholesale-to/united-states/',
  '/wholesale-to/germany/',
  '/wholesale-to/mexico/',
  '/wholesale-to/spain/',
  '/es/fabricante-ropa-deportiva-espana/',
  '/private-label/',
  '/blogs/activewear-colorfastness-testing-guide/',
  '/inquiry/',
  '/es/wholesale-to/mexico/',
  '/de/wholesale-to/germany/',
  ...['nl','pt-br','ru'].flatMap(lang =>
    ['germany','united-states','mexico'].map(market=>'/'+lang+'/wholesale-to/'+market+'/')),
]) lastModifiedByPath.set(path, '2026-12-20');

const getLastModified = (path: string) => {
  if (path.startsWith('/sourcing/')) return '2026-12-17';
  return lastModifiedByPath.get(path);
};

const urls = Array.from(
  new Set([
    ...staticPages,
    ...guidePages,
    ...intelligenceCategoryPages,
    ...productCategoryPages,
    ...productDetailPages,
    ...blogPages,
    ...marketLandingPaths,
    ...spanishMarketLandingPaths,
  ]),
).sort();

const escapeXml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
  .map(
    (path) => {
      const lastModified = getLastModified(path);
      const lastModifiedXml = lastModified ? `\n    <lastmod>${lastModified}</lastmod>` : '';
      return `  <url>\n    <loc>${escapeXml(`${site}${path}`)}</loc>${lastModifiedXml}\n  </url>`;
    },
  )
  .join('\n')}\n</urlset>\n`;

export const GET = () =>
  new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
