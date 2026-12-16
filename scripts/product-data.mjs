import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const origin = 'https://www.fitcloo.com';
const org = origin + '/#organization';
const catalogLabels = new Set([
  'Catalog order reference', 'Katalog-Bestellreferenz', 'Referencia de pedido del catálogo',
  'Catalogus bestelreferentie', 'Referência de pedido de catálogo', 'Ссылка для заказа по каталогу'
]);
const scripts = /(<script\b[^>]*type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/gi;

export function enrichProduct(html, url) {
  const pieces = [...html.matchAll(scripts)].map(m => JSON.parse(m[2]));
  const entities = pieces.flat();
  const product = entities.find(o => o?.['@type'] === 'Product');
  if (!product) return html;
  const manufacturer = entities.find(o => o?.['@type'] === 'Organization');
  if (!manufacturer || product.url !== url || !product.sku || !product.brand?.name) {
    throw Error('Incomplete product identity: '+url);
  }
  const oldId = manufacturer['@id'];
  if (!oldId?.startsWith(origin + '/') || !oldId.endsWith('#organization')) throw Error(url);
  manufacturer['@id'] = org;
  product.manufacturer = { '@id': org };
  product.brand['@id'] = origin + '/#brand';
  if (!/^fitclo$/i.test(product.brand.name)) product.brand.alternateName = product.brand.name;
  product.brand.name = 'Fitclo';
  product.mainEntityOfPage = { '@type': 'WebPage', '@id': url, url, inLanguage: html.match(/<html\b[^>]*lang="([^"]+)"/i)?.[1] };
  // Mirror the published order reference, including units and stock caveats. Never infer live availability.
  for (const [,name,value] of html.matchAll(/<dt\b[^>]*>([^<]+)<\/dt>\s*<dd\b[^>]*>([^<]+)<\/dd>/gi)) {
    if (!catalogLabels.has(name.trim())) continue;
    const props = [product.additionalProperty ?? []].flat();
    product.additionalProperty = [...props.filter(p=>p.propertyID !== 'catalog-order-reference'),
      { '@type':'PropertyValue', propertyID:'catalog-order-reference', name:name.trim(), value:value.trim() }];
  }
  let index = 0;
  return html.replace(scripts, (_,open,body,close) => open + JSON.stringify(pieces[index++],
    (key,val)=>key === '@id' && val === oldId ? org : val).replaceAll('<','\\u003c') + close);
}

export default function productData() {
  return {name:'fitclo-product-data',hooks:{'astro:build:done':({dir,logger})=>{
    const root = fileURLToPath(dir);
    let count = 0;
    for (const [,url] of readFileSync(join(root,'sitemap-0.xml'),'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)) {
      const path = new URL(url).pathname;
      if (!path.includes('/products/')) continue;
      const file = join(root,path.slice(1),'index.html');
      const original = readFileSync(file,'utf8');
      const enriched = enrichProduct(original,url);
      if (enriched !== original) {writeFileSync(file,enriched);count++;}
    }
    logger.info('Updated '+count+' product pages');
  }}};
}
