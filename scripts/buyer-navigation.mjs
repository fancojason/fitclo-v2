// Runs on the final HTML because archived ES/DE pages bypass Astro components.
import { readFileSync } from 'node:fs';
const thumbnails = JSON.parse(readFileSync(new URL('../src/lib/product-thumbnails.json', import.meta.url), 'utf8'));

const menuLabels = {
  en: ['Menu','Products','Ready to ship','Private label','Manufacturing','Buyer guides','Request a quote'],
  es: ['Menú','Productos','En stock','Marca privada','Fabricación','Guías de compra','Solicitar presupuesto'],
  de: ['Menü','Produkte','Lagerware','Eigenmarke','Fertigung','Einkaufsratgeber','Angebot anfragen'],
  ru: ['Меню','Каталог','В наличии','Свой бренд','Производство','Руководства','Запросить цену'],
  nl: ['Menu','Producten','Direct leverbaar','Eigen merk','Productie','Inkoopgidsen','Offerte aanvragen'],
  'pt-br': ['Menu','Produtos','Pronta entrega','Marca própria','Fabricação','Guias de compra','Solicitar orçamento'],
};
const site = 'https://www.fitcloo.com';

export function buyerNavigation(html, path, paths, groups) {
  const language = path.match(/^\/(es|de|nl|pt-br|ru)\//)?.[1] ?? 'en';
  const prefix = language === 'en' ? '' : '/'+language;
  const quote = prefix+'/inquiry/';
  const current = url => groups.get(url)?.get(language) ?? url;
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]));
  if (prefix && path.includes('/products/')) {
    html = html.replace(/(<button\b[^>]*data-gallery-thumb[^>]*>\s*<img\b[^>]*)(>)/g, (tag, img) => {
      const src = img.match(/\ssrc="([^"]+)"/)?.[1];
      if (!src || !thumbnails[src] || img.includes('srcset=')) return tag;
      return img.replace(/\/\s*$/, '')+' srcset="'+thumbnails[src]+'" sizes="(min-width: 1024px) 80px, 16vw">';
    });
  }
  // Machine translation must not translate either half of the Fitclo wordmark.
  html = html.replace(/(?:Encajar|Ajustar|Pasvorm|Подходит|Passt)(<span [^>]*brightness-110[^>]*>)(?:clo|Кло|kl)<\/span>/gi,'Fit$1clo</span>');
  if (path === prefix+'/products/' && ['de','es'].includes(language)) {
    const es = language === 'es';
    html = html.replace('1000+ Estilos','Por modelo').replace('1000+ Stile','Nach Modell')
      .replace('Actualizado semanalmente','Consultar existencias').replace('Wöchentlich aktualisiert','Bestand anfragen')
      .replaceAll('product-catalog-showroom-hero-v2-mobile.webp','showroom-mobile.webp')
      .replaceAll('product-catalog-showroom-hero-v2.webp','showroom-wide.webp')
      .replace(/<h1\b([^>]*)>[^<]+<\/h1>/, '<h1$1>'+(es?'Catálogo de ropa deportiva al por mayor':'Sportbekleidung im Großhandel')+'</h1><a href="#catalog" class="jump-catalog">'+(es?'Buscar por modelo':'Modelle suchen')+' ↓</a>');
  }
  const hasForm = ids.has('inquiry-form');
  const toQuote = ids.has('product-inquiry') ? '#product-inquiry' : hasForm ? '#inquiry-form' : quote;
  const links = ['/products/', '/ready-to-ship/', '/private-label/', '/oem-activewear-manufacturer/', '/guides/', '/inquiry/'];
  const labels = menuLabels[language];
  const targets = links.map(current);
  if (/<nav class="hidden lg:flex/.test(html)) {
    const items = targets.map((url,i) => {
      if (!paths.has(url)) throw Error('Missing navigation URL '+url);
      return '<a href="'+url+'"'+(path===url?' aria-current="page"':'')+'>'+labels[i+1]+'</a>';
    }).join('');
    const menu = '<details class="buyer-menu"><summary aria-label="'+labels[0]+'"><span></span></summary><nav aria-label="'+labels[0]+'">'+items+'</nav></details>';
    html = html.replace('</header>',menu+'</header>');
  }

  html = html.replace(/<a\b[^>]*\bclass="quote-float"[^>]*>/g,
    '<a class="quote-float" href="'+toQuote+'">');
  html = html.replace(/<a\b[^>]*\shref="([^"]+)"[^>]*>/g,(tag,href) => {
    if (!href.startsWith('/') && !href.startsWith('#') && !href.startsWith(site+'/')) return tag;
    const move = value => tag.replace('href="'+href+'"','href="'+value+'"');
    if(prefix && href===quote+'#bulk') return move(quote+'#inquiry-form');
    if (href==='#inquiry' && !ids.has('inquiry')) return move(toQuote);
    if (/^\/(nl|pt-br|de|ru)\/#inquiry$/.test(href)) return move(quote);
    if (/^\/es\/fabricante-de-tops-deportivos\/(?:\?style=[a-z-]+)?#(womens|mens|racerback|catalog)$/.test(href))
      return move('/es/fabricante-de-tops-deportivos/#product-directions');
    if (/^\/products\/ny(6231\+ck6090|6189\+lbk6189)\/$/i.test(href)) return move(href.replace('+','-'));
    if (href.includes('#') || href.includes('?') || tag.includes('hreflang=') || tag.includes(' lang=')) return tag;
    const slug=href.replace(site,'').replace(/\/?$/, '/');
    if (!paths.has(slug)) return tag;
    // Only switch to verified counterparts; honor explicitly labeled English resources.
    const destination = prefix && !/^\/(de|es|ru|pt-br|nl)\//.test(slug) ? current(slug) : slug;
    return destination===href ? tag : move(destination);
  });
  // Copied catalogs do not run the Astro product card template.
  if (prefix && html.includes('data-wa-product-code')) {
    html = html.replace(/<article\b([^>]*\bdata-wa-product-code="([a-zA-Z0-9+_. -]+)"[^>]*)>([\s\S]*?)<\/article>/g,
      (original, attrs, sku, body) => {
        if (!/data-ready-card|catalog-product/.test(attrs) || body.includes('data-style-quote')) return original;
        const url = quote+'?style='+encodeURIComponent(sku)+'#inquiry-form';
        const link = '<a class="style-quote" data-style-quote href="'+url+'">'+labels[6]+'</a>';
        return '<article'+attrs+'>'+body+link+'</article>';
      });
  }
  if (path===quote && ['es','de'].includes(language)) {
    const es = language === 'es';
    const company = es ? 'Marca o empresa (opcional)' : 'Marke oder Unternehmen (optional)';
    const country = es ? 'País de destino (opcional)' : 'Zielland (optional)';
    html = html.replace(/(<label\b[^>]*for="company"[^>]*>)[^<]+/, '$1'+company)
      .replace(/<input\b[^>]*name="company"[^>]*>/, input=>input.replace(/\srequired(?:="[^"]*")?/, ''))
      .replace(/<input\b[^>]*name="country"[^>]*>/, '')
      .replace(/<fieldset\b/, '<label class="destination-label">'+country+'<input name="country" maxlength="100" autocomplete="country-name"></label><fieldset')
      .replace(/<\/h1>/, '</h1><a class="jump-catalog" href="#inquiry-form">'+labels[6]+'</a>');
  }
  if (path===quote) {
    html=html.replace(/<img\b[^>]*src="\/images\/intelligence\/cover-fabric-guide.webp"[^>]*>/g,'');
  }
  return html.replace('</head>', '<link rel="stylesheet" href="/css/buyer-navigation.css?v=2"><script defer src="/js/buyer-navigation.js"></script></head>');
}
