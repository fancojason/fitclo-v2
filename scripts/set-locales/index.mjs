import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { page, route, sku, site, esc, json } from './page.mjs';
import { es, nl } from './copy.mjs';
import { stockStyles } from '../../src/data/stockStyleGuides.ts';
import imageIndex from '../../src/data/stockStyleImages.json' with {type:'json'};
const locales = { es, nl };
const paths = {en:route,es:'/es'+route,nl:'/nl'+route};
const names = {en:'English',es:'Español',nl:'Nederlands'};
const must = (text, re, file) => {
 const value=text.match(re)?.[0];
 if (!value) throw Error('Unexpected layout for '+file+' '+re);
 return value;
};
// Provide the complete reciprocal language group via the sitemap only. No changes to English HTML.
function localizedMap(xml) {
 const alt=Object.entries({...paths,'x-default':route}).map(([lang,path])=>
  `    <xhtml:link rel="alternate" hreflang="${lang}" href="${site+path}"/>`).join('\n');
 if (xml.includes('<loc>'+site+paths.es+'</loc>')||xml.includes('<loc>'+site+paths.nl+'</loc>'))
   throw Error('A localized page for '+sku+' is already published');
 const block=xml.split('<url>').slice(1).map(x=>x.split('</url>')[0]).find(x=>x.includes('<loc>'+site+route+'</loc>'));
 if(!block||block.includes('hreflang=')) throw Error('Check alternate links for '+sku);
 const ns=xml.includes('xmlns:xhtml=') ? xml : xml.replace('<urlset ','<urlset xmlns:xhtml="http://www.w3.org/1999/xhtml" ');
 return ns.replace('<url>'+block+'</url>','<url>'+block.trimEnd()+'\n'+alt+'\n  </url>\n'+
   [paths.es,paths.nl].map(path=>`  <url>\n    <loc>${site+path}</loc>\n${alt}\n  </url>`).join('\n'));
}
function relink(html,lang,t){
 const target=paths[lang];
 const name=lang==='es'?'Conjunto de 3 piezas con bolero':'Driedelige sportset met bolero';
 const updated=html.replace(/<a\b[^>]*\bhref="\/products\/tz9639-2\/"[^>]*>[^<]*/g,entry=>{
   const a=entry.slice(0,entry.indexOf('>')+1).replace(route,target).replace(' hreflang="en"','')
      .replace(/aria-label="[^"]*"/,'aria-label="'+t.ref+' '+sku+'"').replace('<a ','<a data-sd-link ');
   const text=entry.slice(entry.indexOf('>')+1);
   return a+(!text.trim()?text:text.includes('Ver producto')?'Ver producto':name);
 }).replaceAll(site+route,site+target);
 if(!updated.includes('data-sd-link')) throw Error('Missing '+sku+' in '+lang+' catalog');
 return updated;
}
export function setLocales(root,products,choices) {
 const guide=stockStyles[sku];
 const entry=products.find(p=>p.styleCode===sku);
 const other=products.find(p=>p.styleCode==='TZ9639-1');
 if (!entry || !other || entry.moq!=='20 sets'||guide.sizes.join(',')!=='S,M,L,XL'||guide.colors.length!==5||
     guide.material!=='78% Nylon / 22% Spandex (78% Polyamide / 22% Elastane)') throw Error('Recheck '+sku+' with the current collection');
 const file=path=>join(root,path,'index.html');
 const read=path=>readFileSync(file(path),'utf8');
 const write=(path,html)=>writeFileSync(file(path),html);
 const sitemap=join(root,'sitemap-0.xml');
 const map=localizedMap(readFileSync(sitemap,'utf8'));
 function asset(name) {
   const source=readFileSync(new URL('./'+name,import.meta.url));
   const ext=name.split('.').pop();
   const url='/'+ext+'/set-'+name.split('.')[0]+'-'+createHash('sha256').update(source).digest('hex').slice(0,12)+'.'+ext;
   writeFileSync(join(root,url),source);
   return url;
 }
 const css=asset('detail.css'), detail=asset('detail.js'), inquiry=asset('inquiry.js'), links=asset('links.js');
 const script=url=>`<script defer src="${url}"></script>`;
 const english=read(route), head=english.split('</head>')[0];
 const ld=/<script type="application\/ld\+json">([\s\S]+?)<\/script>/;
 const chatBase=must(english,/data-wa-url="https:\/\/[^"]+"/,route).split('"')[1].replaceAll('&amp;','&');
 const docs = new Map();
 for(const [lang,t] of Object.entries(locales)){
   const prefix='/'+lang, target=paths[lang], inquiryPath=prefix+'/inquiry/', base=prefix+'/products/', category=base+'matching-sets/', stock=prefix+'/ready-stock-activewear/';
   if(existsSync(file(target))) throw Error('Would replace existing page '+target);
   const chrome=read(category);
   const {html,product,crumb,faq,url,cta}=page(lang,t,{...guide,otherImage:other.image},choices,imageIndex[sku],chatBase);
   const baseNodes=JSON.parse(head.match(ld)[1]).filter(o=>['Organization','WebSite'].includes(o['@type']));
   const localizedHead=head.replace('<html lang="en">','<html lang="'+lang+'">')
      .replace(/<title>[^<]*<\/title>/,()=>'<title>'+esc(t.title)+'</title>')
      .replace(/(<meta (?:name|property)="(?:og:|twitter:)?(description|title)" content=")[^"]*"/g,(_,p,f)=>p+esc(t[f])+'"')
      .replace('content="en_US"','content="'+(lang==='es'?'es_ES':'nl_NL')+'"')
      .replace(/<link [^>]*hreflang="[^"]+"[^>]*>/g,'')
      .replaceAll(site+route,url)
      .replace(ld,()=>'<script type="application/ld+json">'+json([...baseNodes,product,crumb,faq])+'</script>');
   const header=must(chrome,/<body\b[^>]*>[\s\S]*?<\/header>/,category)
    .replaceAll(' Thuis ',' Home ').replaceAll('Polainas','Leggings').replaceAll('Klaar voor verzending','Uit voorraad')
    .replace(/(<select\b[^>]*\bdata-language-selector[^>]*>)[\s\S]*?<\/select>/g,(_,open)=>open+
      Object.entries(paths).map(([l,p])=>`<option value="${p}" data-language="${l}"${l===lang?' selected':''}>${names[l]}</option>`).join('')+'</select>');
   const langLinks=Object.keys(paths).filter(l=>l!==lang).map(l=>`<a href="${paths[l]}" lang="${l}" hreflang="${l}">${names[l]}</a>`).join('');
   const footer=must(chrome,/<footer\b[\s\S]*?<\/footer>/,category)
    .replace(/(?:Pasvorm|Encajar)<span class="text-\[#C9A84C\]">(?:kl|clo)<\/span>/g,'FIT<span class="text-[#C9A84C]">CLO</span>')
    .replace(/Borde degradado sutil|Sección de marca y boletín|Boletín mínimo|Cuadrícula de enlaces|Barra inferior/g,'')
    .replaceAll('Polainas','Leggings').replaceAll('Prijs Gids','Prijsgids')
    .replace('Een offerte voor je selectie','Een offerte voor uw selectie')
    .replace("China's vertrouwde fabrieksfabrikant van premium activewear. Levert 500+ merken wereldwijd sinds 2010.",'Fitclo maakt sportkleding in Guangzhou, China. Sinds 2010 leveren we aan meer dan 500 merken wereldwijd.')
    .replace('El fabricante confiable y directo de fábrica de ropa deportiva premium de China. Sirviendo a más de 500 marcas en todo el mundo desde 2010.','Fabricamos ropa deportiva en Guangzhou, China. Desde 2010 hemos trabajado con más de 500 marcas de todo el mundo.')
    .replace(/<div data-page-languages[\s\S]*?<\/div>/,()=>'<div data-page-languages class="sd-langs">'+langLinks+'</div>');
   const floats=must(english,/<div class="floating-controls">[\s\S]*?<\/body>/,route)
    .replace('Contact on WhatsApp','WhatsApp').replace('Get a Free Quote',t.mobileQuote)
    .replace(/(<span class="wa-tooltip[^>]*>)[^<]+/, '$1WhatsApp');
   const localNav=part=>part.replaceAll('href="/inquiry/"','href="'+inquiryPath+'"')
    .replaceAll('href="'+inquiryPath+'"','data-go="" href="'+esc(cta)+'"');
   docs.set(target,localizedHead+'<link rel="stylesheet" href="'+css+'">'+script(detail)+'</head>'+
    localNav(header)+'<main>'+html+'</main>'+localNav(footer)+localNav(floats)+'</html>');
   for(const path of [category,base,...(lang==='es'?[stock]:[])]){
     let page=relink(read(path),lang,t);
     if(lang==='es'&&path!==base) page=page.replace('</head>',script(links)+'</head>');
     docs.set(path,page);
   }
   if(lang==='nl'){
     const h=read(stock);
     const anchor=must(h,/Kies een model<\/h3><p[^>]*>[\s\S]*?<\/p>/,stock);
     docs.set(stock,h.replace(anchor,()=>anchor+`<a style="display:inline-block;margin-top:14px;color:#73551e;font-weight:650;text-decoration:underline;text-underline-offset:4px" href="${target}">${t.guide} ${sku} ↗</a>`));
   }
   docs.set(inquiryPath,read(inquiryPath).replace('</head>',script(inquiry)+'</head>'));
 }
 for(const [path,html] of docs){
   mkdirSync(join(root,path),{recursive:true});write(path,html);
 }
 writeFileSync(sitemap,map);
}
