import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Run after the localized copies are complete. Limit changes to this English category.
const route = '/products/sports-bras/';
const site = 'https://www.fitcloo.com';
const title = 'Sports Bra Manufacturer | Wholesale from 20 Pieces | FITCLO';
const description = 'Compare scoop-neck and square-neck sports bras from FITCLO in Guangzhou. Try one sample or order 20 unbranded pieces per style. Private label and OEM available.';
const shortlist = [
  ['FWX2551', 'Scoop neck', 'Slim halter strap, open back', 'Peacock blue scoop-neck halter sports bra'],
  ['XTNY7025', 'Square neck', 'Slim straps, straight back', 'Ivory square-neck sports bra with slim straps'],
  ['2015', 'Square neck', 'Slim straps, wide underband', 'Lavender square-neck sports bra with a wide underband'],
];
const buyerQuestions = [
  ['Can I order a single sports bra sample?',
   'Yes. Choose your style and request one sample. Tell us the color, size, shipping country and postal code. We’ll confirm availability, the sample price and shipping for that style. If you want a logo, select that option on the sample form.'],
  ['Can I mix colors and sizes to reach 20 pieces?',
   'Yes. For unbranded stock, you can mix available colors and sizes within one style. For example, 12 pieces in one color and 8 in another meet the minimum for that style. Each additional style has its own 20-piece minimum.'],
  ['Does the 20-piece minimum apply to private label sports bras?',
   'The 20-piece minimum is for unbranded stock. For logos, care labels or custom packaging, send your chosen style and artwork. We quote the minimum, cost and lead time separately for each method.'],
];
const icon = (diagonal = false) => diagonal ? '<span aria-hidden="true">↗</span>' : '<span aria-hidden="true">↓</span>';
const safe = s => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

function resolveStyles({ ready, links, paths }) {
  return shortlist.map(([sku, name, feature, alt]) => {
    const items = ready.filter(p => p.styleCode === sku);
    const p = items[0];
    const detail = p && links[p.id];
    // Only show a sample link for a single garment in the published stock program.
    if (items.length !== 1 || p.category !== 'sports-bras' || p.moq !== '20 pcs'
      || !p.sampleAvailable || !detail || !paths.has(detail) || !p.image.startsWith('/images/')) {
      throw new Error('Check stock, unit, photo and detail link for sports bra ' + sku);
    }
    return { sku, name, feature, alt, detail, image: p.image };
  });
}

function intro(image, chat) {
  return `<section id="bra-intro" aria-labelledby="bra-title">
    ${image}
    <div class="bra-wrap">
      <p class="bra-label">Wholesale sports bras · Guangzhou, China</p>
      <h1 id="bra-title">Sports Bra Manufacturer<br> for <span>Activewear Brands</span></h1>
      <p class="bra-min">Unbranded stock starts at <strong>20 pieces per style</strong>. Mix colors and sizes within a style, subject to availability.</p>
      <div class="bra-actions">
        <a href="#necklines">Compare necklines ${icon()}</a>
        ${chat} class="bra-chat">Ask on WhatsApp ${icon(true)}</a>
      </div>
      <p class="bra-note">Try one sample first. Private label and OEM are quoted separately.</p>
    </div>
  </section>`;
}

function addFAQs(html) {
  const pattern = /<details class="group py-6">[\s\S]*?<\/details>/;
  const first = html.match(pattern)?.[0];
  if (!first?.includes('Can you develop a sports bra from a reference image?')) throw Error('Review English bra FAQ');
  const additions = buyerQuestions.map(([question, answer]) =>
    first.replace(/(<summary [^>]+>)[^<]+/, (_, tag) => tag + safe(question))
      .replace(/(<p [^>]+>)[^<]+/, (_, tag) => tag + safe(answer))
  );
  return html.replace(first, () => additions.join('') + first);
}

function metadata(html, styles) {
  return html.replace(/<title>[^<]+<\/title>/, '<title>' + title + '</title>')
    .replace(/(<meta (?:property|name)="(?:og:title|twitter:title)" content=")[^"]+"/g, '$1' + title + '"')
    .replace(/(<meta (?:property|name)="(?:description|og:description|twitter:description)" content=")[^"]+"/g, '$1' + description + '"')
    .replace(/(<script\b[^>]*type="application\/ld\+json"[^>]*>)([^]*?)(<\/script>)/g, (whole, start, raw, end) => {
      if (!raw.includes('"CollectionPage"')) return whole;
      const graph = JSON.parse(raw);
      const category = graph.find(row => row['@type'] === 'CollectionPage' && row.url === site + route);
      const faq = graph.find(row => row['@type'] === 'FAQPage');
      if (!category || !faq) throw Error('Check category and FAQ schema on sports bras');
      category.name = 'Sports Bra Manufacturer for Activewear Brands';
      category.description = description;
      category.hasPart = {
        '@type': 'WebPageElement', '@id': site + route + '#necklines', name: 'Choose by neckline',
        mainEntity: {
          '@type': 'ItemList', name: 'Sports bra samples by neckline',
          itemListElement: styles.map(({ sku, detail, name, feature }, i) => ({
            '@type': 'ListItem', position: i + 1, url: site + detail, name: name + ' sports bra ' + sku + ' · ' + feature,
          })),
        },
      };
      faq.mainEntity.unshift(...buyerQuestions.map(([name, text]) => ({
        '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text },
      })));
      return start + JSON.stringify(graph).replaceAll('<', '\\u003c') + end;
    });
}

// CatalogBrowser scrolls to the grid on every popstate, including Back from
// #catalog to #necklines. Restore only this page's same-query anchor navigation.
const selectionBehavior = `<script>
  window.addEventListener('hashchange', function (event) {
    const from = new URL(event.oldURL), to = new URL(event.newURL);
    if (from.search !== to.search || from.pathname !== to.pathname) return;
    if (to.hash === '#necklines' || (to.hash === '#catalog' && from.hash === '#necklines')) {
      const target = document.getElementById(to.hash.slice(1));
      if (target) target.scrollIntoView({ block: 'start', behavior: 'instant' });
    } else if (!to.hash && from.hash === '#necklines') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  });

  // The catalog already yields to its own actions. Give the sample grid the same space.
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      document.documentElement.classList.toggle('bra-picks-visible', entry.isIntersecting);
    }).observe(document.querySelector('#necklines .bra-grid'));
  }
</script>`;

export function englishBraPage(html, catalog) {
  if (!html.includes('<html lang="en"') || !html.includes('<link rel="canonical" href="' + site + route + '">')
    || html.includes('id="bra-intro"')) return html;
  const hero = html.match(/<main>\s*(<section [^]*?<\/section>)/)?.[1];
  const image = hero?.match(/<img [^>]*sports-bras-hero\.png"[^>]*>/)?.[0];
  const chat = hero?.match(/<a href="https:\/\/api\.whatsapp\.com\/[^"]+" target="_blank" rel="noreferrer"/)?.[0];
  const example = html.match(/<aside data-en-buyer-example="true"[^>]*>[^]*?<\/aside>/)?.[0];
  if (!image || !chat || !hero.includes('Sports Bra Manufacturer for Activewear Brands')
    || !example?.includes('Which sports bra should you sample first?')) throw Error('Check English sports bra template');

  const styles = resolveStyles(catalog);
  const css = readFileSync(new URL('./en-sports-bras.css', import.meta.url), 'utf8');
  const page = html.replace(hero, () => intro(image, chat))
    .replace(example, () => selection(styles, example) + selectionBehavior)
    .replace('</head>', () => '<style data-sports-bra-selection>' + css + '</style></head>')
    .replace('Browse sports bra styles and discuss ready-stock availability, private-label branding or OEM development. Confirm support, fabric, sizes and sampling for your chosen design.',
      'Use the style code to request a wholesale quote or ask about available colors and sizes.')
    .replace('The styles above are product references. For an existing style, confirm current colours, sizes and availability. For a custom bra, share the intended activity, support brief, fabric, size range and branding requirements so the sample can be reviewed against them.',
      'Choose an existing style, add your branding or develop a new design. For custom work, tell us the activity, intended support, fabric and size range.')
    .replace('Start with a listed bra and ask which colour, size and branding options are currently feasible.',
      'Choose a style and send your preferred colors and sizes. We’ll check stock before quoting. Unbranded orders start at 20 pieces per style.')
    .replace('Plan logo placement, labels and packaging around a chosen construction and an approved sample.',
      'Add a logo, care label or branded bag to an existing style. We quote the minimum, cost and lead time for each method separately.')
    .replace('Bring a tech pack or reference brief and review underband, straps, cups, fit and movement before bulk production.',
      'Send a sketch or tech pack for a new cut or fabric. The usual minimum is 150–250 pieces per style per color, depending on fabric and construction.');
  return metadata(addFAQs(page), styles);
}

export function finishEnglishBras(root, catalog) {
  const file = join(root, route, 'index.html');
  if (!existsSync(file)) return;
  const html = readFileSync(file, 'utf8');
  const next = englishBraPage(html, catalog);
  if (html !== next) writeFileSync(file, next);
}

function sampleCard({ sku, name, feature, alt, detail, image }) {
  return `<article class="bra-pick" aria-labelledby="bra-${sku}">
    <a href="${safe(detail)}" class="bra-picture" aria-label="View ${sku} ${name.toLowerCase()} sports bra details">
      <img src="${safe(image)}" width="400" height="400" alt="${alt}, style ${sku}" decoding="async" loading="lazy">
    </a>
    <div class="bra-caption">
      <h3 id="bra-${sku}"><a href="${safe(detail)}">${name} <span class="bra-id">${sku}</span></a></h3>
      <p>${feature}</p>
      <div class="bra-links">
        <a href="/inquiry/?sample=1#bulk=${encodeURIComponent(sku)}" aria-label="Request 1 sample of sports bra ${sku}">Request 1 sample</a>
        <a href="${safe(detail)}" aria-label="Details for sports bra ${sku}">Details ${icon(true)}</a>
      </div>
    </div>
  </article>`;
}

function selection(styles, original) {
  // The previous comparison has its own three SKUs. Keep those links together and label the quote.
  const guide = original.slice(original.indexOf('<div class="mt-6 grid'), original.lastIndexOf('</div>'))
    .replace('Compare three styles in one quote', 'Quote WXYY489, FWX2551 and B3086 together')
    .replace('Compare the same quantity and size mix for each style.', 'Use the same quantity and size mix for each style to compare wholesale prices.');
  if (!guide.includes('/inquiry/#bulk=WXYY489,FWX2551,B3086')) throw Error('Check sports bra comparison links');
  return `<section id="necklines" data-en-buyer-example="true" aria-labelledby="bra-compare">
    <div class="bra-wrap">
      <div class="bra-grid">
        <div class="bra-lead">
          <p class="bra-label">Sample selection</p>
          <h2 id="bra-compare">Choose by neckline</h2>
          <p>Compare scoop-neck and square-neck sports bras. Try one piece to check coverage and support as you move.</p>
          <p>We’ll confirm the sample price and shipping for your chosen style.</p>
          <a href="#catalog">All sports bras ${icon()}</a>
        </div>
        ${styles.map(sampleCard).join('')}
      </div>
      <details class="bra-fit">
        <summary>More fit checks and wholesale comparisons <span aria-hidden="true">+</span></summary>
        <h3>Which sports bra should you sample first?</h3>
        <p>FWX2551 pairs a curved front with a slim halter strap. For a square neckline, compare the straight back on XTNY7025 with the wide underband on 2015. Check strap tension and band movement on a fitted sample before deciding how much support a style provides.</p>
        ${guide}
      </details>
    </div>
  </section>`;
}
