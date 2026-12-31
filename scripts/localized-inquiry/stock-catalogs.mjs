// The ES/DE catalogs were translated from an older HTML export. Refresh only
// their product grids, after the translated paths and late set pages exist.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { labels } from './catalog-names.mjs';

const site = 'https://www.fitcloo.com';
const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const plain = value => value.replace(/<[^>]*>/g,'').replace(/&(?:amp|#38);/g,'&')
  .replaceAll('&quot;','"').replace(/&#(?:39|x27);/g,"'").replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
const items = /<article\b[^>]*\bdata-wa-product-code="([^"]+)"[^>]*>[\s\S]*?<\/article>/g;
const grid = /(<div\b[^>]*\bdata-catalog-grid(?:="")?[^>]*>)\s*(<article\b[\s\S]*?<\/article>)\s*(<\/div>\s*<nav\b[^>]*data-catalog-pagination)/;
const heading = /(<h3\b[^>]*>)([\s\S]*?)(<\/h3>)/;
const detailAnchor = /<a\b[^>]*\bhref="(\/(?:(?:es|de)\/)?products\/[^/"]+\/)"[^>]*>/;
const check = (ok, reason) => { if (!ok) throw Error('Stock catalog: '+reason); };
const copy = {
  es: {title:'Catálogo de ropa deportiva al por mayor', detail:'Ver producto', english:'Ficha en inglés',
    copy:'Copiar referencia'},
  de: {title:'Sportbekleidung im Großhandel', detail:'Produkt ansehen', english:'Details auf Englisch',
    copy:'Modellnummer kopieren'},
};
function indexCards(section) {
  const result = new Map();
  for (const [card,code] of section.matchAll(items)) {
    check(!result.has(code), 'duplicate '+code);
    result.set(code,card);
  }
  return result;
}

// Never derive a product slug by normalizing a SKU. Use the approved ID map
// and the working language group or an explicit local link for a late build.
function resolveDetail(p, lang, existing, links, paths, groups) {
  const english = links[p.id];
  if (!english) return '';
  check(paths.has(english),'unpublished '+p.styleCode+' '+english);
  const local = groups.get(english)?.get(lang);
  if (local && paths.has(local)) return local;
  const late = existing?.match(detailAnchor)?.[1];
  if (late === '/'+lang+english && paths.has(late)) return late;
  return english;
}

function searchable(card, label, attr) {
  return card.replace(new RegExp('('+attr+'=")([^"]*)"'), (_,open,query) =>
    open+query+' '+esc(label.toLowerCase())+'"');
}

function linkMeta(row, lang) {
  const {url,name,p} = row;
  const en = url.startsWith('/products/');
  const t = copy[lang];
  const label = (en?t.english:t.detail)+' · '+name+' · '+p.styleCode;
  return 'href="'+esc(url)+'" hreflang="'+(en?'en':lang)+'" aria-label="'+esc(label)+'"';
}

// Reuse the current Astro product card for newly introduced inventory. Keep
// its image, subcategory and click tracking. Reuse the normal quote actions.
function newCard(source, row, lang, path, localizeCatalog) {
  const {p,name} = row;
  const t = copy[lang];
  const card = source
    .replace(/<a\b[^>]*href="\/products\/[^"]+"[^>]*><\/a>/g,'')
    .replace(heading, (_,start,body,end)=>start+esc(name)+end)
    .replace(/(<img\b[^>]*\balt=")[^"]*"/,(_,start)=>start+esc(name+' · '+p.styleCode)+'"')
    .replace(/title="Click to copy"/, 'title="'+t.copy+'"')
    .replace(/aria-label="Copy product style code [^"]*"/,()=> 'aria-label="'+t.copy+' '+esc(p.styleCode)+'"')
    .replace(/data-wa-product-name="[^"]*"/,()=> 'data-wa-product-name="'+esc(name)+'"');
  return localizeCatalog(card,path);
}

function catalogCard(row, old, enCard, lang, path, localizeCatalog) {
  const {p,url,name} = row;
  const code = p.styleCode;
  const current = old && old.includes('data-catalog-category="'+p.category+'"') &&
    old.includes('src="'+p.image+'"') && plain(old.match(/data-wa-product-name="([^"]*)"/)?.[1]??'')===p.name;
  let card = current ? old : newCard(enCard,row,lang,path,localizeCatalog);
  check(card.includes('data-copy-style-code="'+code+'"') && card.includes('data-style-quote') &&
    card.includes('href="/'+lang+'/inquiry/?style='+encodeURIComponent(code)+'#inquiry-form"'),path+' actions '+code);
  card = searchable(card,name,'data-catalog-search');
  const linked = card.match(detailAnchor)?.[1];
  if (linked) {
    check(url===linked,path+' inconsistent destination '+code+' '+linked+' vs '+url);
    return card;
  }
  if (!url) return card;
  const attr = linkMeta(row,lang);
  return card.replace(/(<img\b[^>]*>)/,img=>img+'<a class="absolute inset-0" '+attr+'></a>')
    .replace(heading,(_,h,body,end)=>h+'<a class="fc-detail" '+attr+'>'+esc(name)+'</a>'+end);
}

function readyCard(row, card) {
  const {p,url,name} = row;
  if (card.includes('data-sd-link')) return card; // L03 links read live color and size selections.
  const updated = searchable(card,name,'data-search');
  if (!url) return updated.replace(heading,(_,h,body,end)=>
    h+'<button type="button" data-fc5-open>'+esc(name)+'</button>'+end);
  const attr = linkMeta(row,'es');
  const more = url.startsWith('/products/') ? 'Ver producto (EN)' : 'Ver producto';
  const quick = '<a class="fc5-link" '+attr+'>'+more+' →</a>';
  const next = updated.replace(heading,(_,h,body,end)=>h+'<a class="fc-detail" '+attr+'>'+esc(name)+'</a>'+end)
    .replace(/(<template class="fc5-note">)([\s\S]*?)(<\/template>)/,(_,start,body,end)=>
      start+body.replace(/<a class="fc5-link"[^>]*>[\s\S]*?<\/a>/,'')+quick+end);
  check(next.includes(quick),'quick view '+p.styleCode);
  return next;
}

// ItemList entries follow visible ordering. A product without a published
// detail keeps its identifier and image, never a fabricated URL or Offer.
function describe(html, rows, lang, rootList=false) {
  let updated=false;
  const result = html.replace(/(<script\b[^>]*type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g,
    (script,start,raw,end) => {
      const data=JSON.parse(raw);
      const page=(Array.isArray(data)?data:[data]).find(v=>v['@type']==='CollectionPage');
      if (!page) return script;
      check(!updated, 'duplicate CollectionPage');
      updated=true;
      if (rootList) {
        page.name=copy[lang].title;
        page.description=lang==='es'?'Busca por categoría o referencia. Consulta colores, tallas y precios por modelo.':
          'Nach Kategorie oder Modellnummer suchen und Farben, Größen und Preise je Modell anfragen.';
      }
      const before=new Map((page.mainEntity?.itemListElement??[]).map(v=>[v.item?.identifier,v.item]));
      page.mainEntity={'@type':'ItemList',numberOfItems:rows.length,itemListElement:rows.map(({p,name,url},i)=>{
        const item={...before.get(p.styleCode),'@type':'Thing',name,identifier:p.styleCode,image:new URL(p.image,site).href};
        // A corrected name can also invalidate the archived ItemList description.
        const description = labels.get(p.styleCode)?.description?.[lang];
        if (description && item.description) item.description = description;
        if (url) item.url=site+url;
        else delete item.url;
        return {'@type':'ListItem',position:i+1,item};
      })};
      return start+JSON.stringify(data).replaceAll('<','\\u003c')+end;
    });
  check(updated, 'CollectionPage missing for '+rows[0]?.p.category);
  return result;
}

// Only these catalog pages opt into the marker. It stays visible when the
// translated title wraps. The photo still opens the existing stock quick view.
const css = `<style data-stock-links>
[data-catalog-ready=true] .catalog-product:not([hidden]){content-visibility:visible;contain-intrinsic-size:none}
.catalog-product h3.catalog-product-name{display:block;max-height:none;min-height:0;overflow:visible;white-space:normal;text-wrap:balance;overflow-wrap:anywhere;line-height:1.35;-webkit-line-clamp:unset}
[data-catalog-grid]:not(.catalog-list-view) .catalog-product>div:has(>button[data-copy-style-code]){margin-top:auto}
[data-catalog-grid]:not(.catalog-list-view) .catalog-product>.catalog-actions{margin-top:0}
.fc-detail{min-width:0;overflow-wrap:anywhere}
.fc-detail:hover,.fc-detail:focus-visible{text-decoration:underline;text-underline-offset:3px}
.fc-detail[hreflang=en]::after{content:"EN ↗";display:inline-block;white-space:nowrap;margin-inline-start:6px;font:650 11px/1.3 Urbanist,Arial,sans-serif;letter-spacing:.02em;color:#765914}
.fc5-product .fc-detail[hreflang=en]::after{color:#e2c179}
html:root body main #ready-stock-catalog .fc5-product .fc5-caption h3{height:auto!important;max-height:none!important;overflow:visible!important}
html:root body main #ready-stock-catalog .fc5-product .fc5-caption h3 :is(.fc-detail,button){white-space:normal!important;overflow:visible!important;display:block!important}
</style>`;

// These ES pages use a purchasing guide instead of a legacy category grid.
// Keep its editorial content; expose the exact subset in the existing grid.
function tankLinks(html) {
  return html.replace(/<a\b[^>]*data-catalog-style-category="tank-tops"[^>]*>/g, tag=>{
    const style=tag.match(/\bdata-catalog-style="([^"]+)"/)?.[1];
    if (!['womens','mens'].includes(style)) return tag;
    return tag.replace(/href="[^"]*"/,'href="/es/products/?category=tank-tops&amp;style='+style+'#catalog"');
  });
}

export function syncStockCatalogs(root, {catalog, ready, links, paths, groups, localizeCatalog}) {
  const read = path => readFileSync(join(root,path,'index.html'),'utf8');
  const save = (path,html) => {
    check(/^\/(es|de)\//.test(path) && paths.has(path),'unexpected output '+path);
    writeFileSync(join(root,path,'index.html'),html);
  };
  const source=indexCards(read('/products/').match(grid)?.[2]??'');
  const stock=new Set(ready.map(p=>p.styleCode));
  check(source.size===catalog.length && stock.size===ready.length,'source count');
  const categories=new Set(catalog.map(p=>p.category));
  for (const lang of ['es','de']) {
    const base='/'+lang+'/products/';
    const old=indexCards(read(base).match(grid)?.[2]??'');
    const all=new Map();
    for (const p of catalog) {
      const code=p.styleCode;
      check(!all.has(code) && source.has(code),'catalog key '+code);
      const archived=old.get(code);
      // Keep original non-stock programs separate. Newly added inventory has
      // to be explicitly eligible in the same stock source as Ready to Ship.
      if (!archived && !stock.has(code)) continue;
      const localized=archived && plain(archived.match(heading)?.[2]??'').replace(/ \(EN\)$/,'');
      const name=labels.get(code)?.[lang] || localized || p.name;
      const url=resolveDetail(p,lang,archived,links,paths,groups);
      all.set(code,{p,name,url});
    }
    const rows=[...all.values()];
    for (const category of ['',...categories]) {
      const english='/products/'+(category?category+'/':'');
      const path=category?groups.get(english)?.get(lang):base;
      if (!path) continue;
      let html=read(path);
      if (path==='/es/fabricante-de-tops-deportivos/' && !html.includes('data-catalog-grid')) {
        const guide=/<section id="product-directions"[\s\S]*?<\/section>/;
        check(guide.test(html),'missing Spanish tops section');
        save(path,html.replace(guide,section=>section.replace(/<\/div>\s*<\/section>$/,
          '<a href="/es/products/?category=tank-tops#catalog" style="display:inline-block;margin-top:24px;font-size:17px;color:#e2c179;font-weight:600">Ver todas las camisetas sin mangas →</a></div></section>')));
        continue;
      }
      const match=html.match(grid);
      check(match,'unexpected archived grid '+path);
      const previous=indexCards(match[2]);
      const entries=category?rows.filter(row=>row.p.category===category):rows;
      const ids=new Set(entries.map(row=>row.p.styleCode));
      for (const code of previous.keys()) {
        // A recategorized SKU must still be present in the parent catalog.
        check(ids.has(code) || (category && all.has(code) && all.get(code).p.category!==category),
          path+' review removed style '+code);
      }
      const output=entries.map(row=>{
        const code=row.p.styleCode;
        return catalogCard(row,previous.get(code),source.get(code),lang,path,localizeCatalog);
      });
      html=html.replace(grid,(_,open,body,end)=>open+output.join(' ')+end).replace('</head>',css+'</head>');
      // The legacy filter restores this attribute after every search. Use
      // the translated heading already on the page rather than its EN key.
      if (category) {
        const title=html.match(/<h2\b[^>]*data-catalog-heading[^>]*>([^<]+)<\/h2>/)?.[1];
        if (title) html=html.replace(/data-catalog-category-label="[^"]*"/,
          ()=>'data-catalog-category-label="'+esc(plain(title))+'"');
      }
      if (lang==='es') html=tankLinks(html);
      save(path,describe(html,entries,lang,!category));
    }

    if (lang!=='es') continue;
    const path='/es/ready-stock-activewear/';
    const entries=[];
    const page=read(path);
    const before=indexCards(page);
    check(before.size===stock.size, 'ready stock count');
    const updated=page.replace(items,(card,code)=>{
      const row=all.get(code);
      check(row && stock.has(code),'not a stock item '+code);
      entries.push(row);
      return readyCard(row,card);
    });
    save(path,describe(updated.replace('</head>',css+'</head>'),entries,lang));

    // Only a plain quote CTA on a published same-language stock detail page.
    // Dedicated forms, weekly requests, variant / sample links and third-party
    // destinations carry their own intent and are never replaced.
    for (const {p,url} of entries) {
      if (!url.startsWith(base) || !paths.has(url)) continue;
      const html=read(url);
      if (html.includes('data-sd-') || html.includes('data-product-inquiry-form')) continue;
      const quote='/es/inquiry/?style='+encodeURIComponent(p.styleCode)+'#inquiry-form';
      const next=html.replace(/<a\b[^>]*\bhref="\/es\/inquiry\/"[^>]*>/g, tag=>
        tag.replace('href="/es/inquiry/"','href="'+quote+'"'));
      if (next!==html) save(url,next);
    }
  }
}
