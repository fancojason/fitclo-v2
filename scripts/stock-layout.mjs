// Enhance the existing localized links after the legacy ES/DE templates and mirrors are resolved.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
const {footer, contact, home, icons} = JSON.parse(readFileSync(new URL('./stock-layout.json',import.meta.url),'utf8'));
const order = ['matching-sets','sports-bras','leggings','gym-shorts','tank-tops','training-pants','jumpsuits','sports-dresses','sports-skirts','jackets','t-shirts'];
const labels = {
  en:['Shop by category','View all products','Ready to ship','Browse in-stock styles'],
  es:['Compra por categoría','Ver productos','En stock','Ver modelos'],
  de:['Kategorien','Alle Produkte','Lagerware','Modelle ansehen'],
  nl:['Categorieën','Alle producten','Op voorraad','Bekijk modellen'],
  ru:['Категории','Все товары','В наличии','Смотреть модели'],
  'pt-br':['Categorias','Ver produtos','Pronta entrega','Ver modelos'],
};
function menu(header,language,paths) {
  if(!header.includes('w-[920px]'))return header;
  const original = header.match(/<div class="pointer-events-none absolute [^"]*w-\[920px\][^"]*">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<\/div>(?=\s*<\/div>\s*<a )/);
  if(!original)return header;
  const found = [...original[0].matchAll(/<div>\s*<a [^>]*class="group\/item[^>]*>[\s\S]*?<\/div>\s*<\/div>/g)];
  if(!found.length)return header;
  const categories = found.map((match,i)=>{
    const anchors = [...match[0].matchAll(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
    const [,href,main] = anchors.shift();
    const slug = href.includes('fabricante-de-tops-deportivos') ? 'tank-tops' : href.split('/').filter(Boolean).at(-1);
    const index = order.indexOf(slug);
    const name = main.replace(/<[^>]*>/g,'').trim();
    const image = index<0 ? '' : '<span><i class="r6-garment" style="--sx:'+(index%4)*100/3+'%;--sy:'+Math.floor(index/4)*50+'%" aria-hidden="true"></i></span>';
    const subs = anchors.map(([,url,label])=>'<a href="'+url+'">'+label+'</a>').join('');
    return {index: index<0?order.length+i:index, href, name, image, subs};
  }).sort((a,b)=>a.index-b.index);
  const prefix = language==='en'?'':'/'+language;
  const [byCategory,all,stock,browse] = labels[language];
  const categoryPath = paths.has(prefix+'/products/')?prefix+'/products/':'/products/';
  const stockPath = language==='en'?'/ready-to-ship/#ready-stock-catalog':prefix+'/ready-stock-activewear/'+(language==='es'?'#ready-stock-catalog':'');
  const groups = categories.map(({href,name,image,subs})=>'<div class="fc5-dept"><a href="'+href+'">'+image+'<b>'+name+'</b></a><div>'+subs+'</div></div>').join('');
  const showAll = '<a class="fc5-link" href="'+categoryPath+'">'+all+icons.arrow+'</a>';
  const panel = '<div class="fc5-menu"><div class="fc5-menutop"><span>'+byCategory+'</span>'+showAll+'</div><div class="fc5-depts">'+groups+
    '<a class="fc5-dept-end" href="'+stockPath+'"><div>'+stock+'</div><span>'+browse+icons.arrow+'</span></a></div></div>';
  if (groups.split('<a ').length !== original[0].split('<a ').length-1) return header;
  const items = categories.map(({href,name,image})=>'<a href="'+href+'">'+image+name+'</a>').join('');
  return header.replace(original[0],()=>panel).replace('class="group/products relative','class="fc5-trigger group/products relative')
    .replace(/(<details class="buyer-menu"[\s\S]*?<nav[^>]*>)<a [^>]+>([^<]+)<\/a>/,(_,start,title)=>
      start+'<details class="fc5-fold"><summary>'+title+icons.down+'</summary><div>'+items+showAll+'</div></details>');
}
// Content-addressed URLs keep new markup in sync with its styles and behaviour.
export function stockAssets(root) {
  const emit = ext => {
    const data = readFileSync(join(root, ext, 'stock.' + ext));
    const version = createHash('sha256').update(data).digest('hex').slice(0, 12);
    const path = ext + '/stock-' + version + '.' + ext;
    writeFileSync(join(root, path), data);
    return '/' + path;
  };
  return { css: emit('css'), js: emit('js') };
}
export function stockLayout(html,path,paths,assets) {
  const language=path.match(/^\/(es|de|nl|pt-br|ru)\//)?.[1] ?? 'en';
  const route=language==='en'?path:path.slice(language.length+1);
  const head='<link rel="preload" href="/fonts/urbanist.woff2" as="font" type="font/woff2" crossorigin>'+
    '<link rel="stylesheet" href="'+assets.css+'"><script src="'+assets.js+'" defer></script>';
  html=html.replace('</head>',head+'</head>').replace(/<header\b[\s\S]*?<\/header>/,h=>menu(h,language,paths));
  html=html.replace(/<footer\b[^>]*>/,tag=>tag.replace('<footer','<footer data-stock-footer')+footer[language]);
  if(route==='/inquiry/' && contact[language]) {
    const [ask,extras] = contact[language];
    html=html.replace(/(<form\b[^>]*id="inquiry-form"[^>]*>)/,m=>m+ask)
      .replace(/<textarea\b[^>]*id="message"[^>]*>[\s\S]*?<\/textarea>/,m=>m+extras)
      .replace(/<h2 class="text-\[27px\]/,'<h2 id="new-arrivals" class="text-[27px]')
      .replace('E.g. 200 ready-stock yoga sets','E.g. 20 ready-stock yoga sets').replace('P.ej. 200 conjuntos de yoga','P.ej. 20 conjuntos de yoga');
    if(!html.includes('id="new-arrivals"'))html=html.replace('class="fv-hint"','class="fv-hint" id="new-arrivals"');
  }
  // The Dutch stock page maintains its own wholesale copy, including the separate branding terms.
  if(home[language] && !(language==='nl' && route==='/ready-stock-activewear/') && ['/','/ready-stock-activewear/','/inquiry/'].includes(route)){
    const info=home[language];
    const description=route==='/ready-stock-activewear/'?info.stock:info.about;
    html=html.replace(/(<\/h1>\s*<p\b[^>]*>)[^<]*<\/p>/,(_,start)=>start+description+'</p>');
    if(route!=='/inquiry/')html=html.replace(/(<meta\b[^>]*(?:name="description"|property="og:description"|name="twitter:description")[^>]*content=")[^"]*/g,(_,start)=>start+(route==='/'?info.description:info.stockDescription));
  }
  return html;
}
