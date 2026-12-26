// Only the Brazilian directory and the five Russian-market archive articles.
// Do not rewrite other locales, generic articles or the source-language URLs.
import { readFileSync } from 'node:fs';
const entries = JSON.parse(readFileSync(new URL('../../src/data/pt-br-sourcing-guides.json', import.meta.url), 'utf8'));
const root = '/pt-br/blogs/';
const guides = new Map(entries.map(guide => [root+guide.slug+'/', guide]));
const factory = 'A FITCLO fabrica roupas fitness em Guangzhou, na China. Oferece modelos para pronta entrega, personalização e produção sob medida.';
const date = '28 de julho de 2026';
const esc = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const readTime = g => Math.ceil([g.answer,...g.tips,...g.body.flat(),...g.rows.flat(),...g.faq.flat()].join(' ').split(/\s+/).length/180)+' min de leitura';
const listing = {
  title: 'Guias de compra e fabricação de moda fitness',
  headline: 'Guias de compra de moda fitness',
  description: 'Encontre guias para comprar moda fitness no atacado, comparar amostras, escolher tecidos e cotar peças em estoque ou com sua marca.'
};

function metadata(html, g) {
  return html.replace(/<title>[^<]*<\/title>/,'<title>'+esc(g.title)+' | FITCLO</title>')
    .replace(/(<meta (?:property|name)="(?:og:|twitter:)?(title|description)" content=")[^"]*"/g,
      (_,prefix,name)=>prefix+esc(name==='title'?g.headline:g.description)+'"')
    .replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (_,data) => {
      const nodes = JSON.parse(data);
      for (const node of nodes) {
        switch (node['@type']) {
          case 'Organization':
            node.description = factory;
            break;
          case 'Article':
            Object.assign(node,{headline:g.headline,description:g.description,articleSection:g.section,
              dateModified:'2026-12-26',inLanguage:'pt-BR',keywords:[...g.keywords,'mercado russo']});
            break;
          case 'BreadcrumbList':
            for(const step of node.itemListElement) {
              if(step.item==='https://www.fitcloo.com'+root) step.name=listing.headline;
            }
            node.itemListElement.at(-1).name=g.headline;
            break;
          case 'FAQPage':
            node.inLanguage='pt-BR';
            node.mainEntity=g.faq.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}));
            break;
        }
      }
      return '<script type="application/ld+json">'+JSON.stringify(nodes).replaceAll('<','\\u003c')+'</script>';
    });
}

// The shared filter updates its count in English. Keep the filter intact and
// localize the feedback only on the Brazilian archive, after the filter runs.
const searchStatus = `<script>
document.addEventListener('DOMContentLoaded', () => {
  const search = document.querySelector('#blog-search');
  const count = document.querySelector('#blog-search-count');
  if (!search || !count) return;
  count.setAttribute('role','status');
  search.addEventListener('input', () => {
    const n = document.querySelectorAll('[data-blog-card]:not([hidden])').length;
    count.textContent = !search.value.trim() ? 'Mostrando todos os artigos'
      : n === 1 ? '1 artigo encontrado' : n + ' artigos encontrados';
  });
});
</script>`;

function directory(html) {
  const updated = new Set();
  const page = metadata(html,listing)
    .replace('</body>',searchStatus+'</body>')
    .replaceAll('<option value="/" selected="">PT</option>','<option value="/blogs/" data-language="en">Inglês</option>')
    .replaceAll('<option value="/es/blogs/">ES</option>','<option value="/es/blogs/" data-language="es">Espanhol</option>')
    .replace(' Página inicial <span',' Início <span').replace(' Pronto para enviar <span',' Estoque <span')
    .replace(' Marca Própria <span',' Marca própria <span')
    .replace('<span>Obtenha uma cotação</span>','<span>Cotação</span>')
    .replace('<span>Obtenha um orçamento grátis</span>','<span>Pedir cotação</span>')
    .replace('Pesquise artigos por tópico, palavra-chave ou mercado...','Buscar por tema ou mercado')
    .replace(/(<h1\b[^>]*>)\s*B2B GROWTH [\s\S]*?<\/h1>/,'$1Guias de compra de <span class="text-[#C9A84C]">moda fitness</span></h1>')
    .replace(/Técnico (<a [^>]*href="\/pt-br\/guides\/"[^>]*>guias de fabricação<\/a>)[^<]+/,
      'Compare modelos em estoque, tecidos e opções de marca própria. Consulte também os $1 para planejar seu primeiro pedido.')
    .replace(/<div [^>]*\bdata-blog-card\b[^>]*>[\s\S]*?<a [^>]*\bhref="([^"]+)"[^>]*>/g,(card, href) => {
      const g = guides.get(href);
      if (!g) return card;
      updated.add(href);
      const terms = [g.section,g.title,g.headline,g.description,...g.keywords,'Rússia','MOQ',date,readTime(g)].join(' ').toLowerCase();
      const search = terms+' '+terms.normalize('NFD').replace(/\p{M}/gu,'');
      return card.replace(/data-blog-search="[^"]*"/,'data-blog-search="'+esc(search)+'"')
        .replace(/(<span [^>]*>)\s*[^<>]+\s*<\/span>/,'$1'+esc(g.section)+'</span>')
        .replace(/(<h2 [^>]*>)[^<]*<\/h2>/,'$1'+esc(g.headline)+'</h2>')
        .replace(/(<p [^>]*>)[^<]*<\/p>/,'$1'+esc(g.description)+'</p>')
        .replace('Julho 28, 2026',date).replace(/<span>\d+ min de leitura<\/span>/,'<span>'+readTime(g)+'</span>');
    });
  if (updated.size !== guides.size) throw Error('Missing Brazilian guide card');
  return page;
}

const market = '/ru/china-activewear-manufacturer-russia/';
const labels = new Map([
  ['/ru/','Início'], ['/ru/private-label-activewear/','Marca própria'],
  ['/ru/oem-activewear-manufacturer/','OEM/ODM'], ['/ru/ready-stock-activewear/','Estoque'],
  ['/ru/contact/','Cotação'], ['/ru/guides/','Guias de compra'], ['/ru/products/','Catálogo'],
  [market,'Informações para compradores na Rússia (em russo)']
]);

function menu(part,path) {
  const header=part.startsWith('<header');
  return part.replace('<header ','<header data-pt-guide-nav ')
    .replace(/(<a [^>]*href=")(\/ru\/[^"]*)("[^>]*>)([\s\S]*?)<\/a>/g,(all,start,url,end,body)=>{
      if (!labels.has(url)) return all; // retain the language switcher
      const dest=url===market ? url : url.replace('/ru/','/pt-br/');
      const label=body.includes('FIT<span') ? body : labels.get(url);
      return start+dest+(url===market?end.replace('>',' hreflang="ru">'):end)+label+'</a>';
    })
    .replace('<nav aria-label="Русский"','<nav aria-label="'+(header?'Navegação principal':'Navegação do rodapé')+'"')
    .replace('aria-label="Русский"','aria-label="Escolher idioma"').replace('class="sr-only">Русский','class="sr-only">Escolher idioma')
    .replace('value="/" data-language="en"','value="'+path.slice('/pt-br'.length)+'" data-language="en"')
    .replace('Fitclo oferece atividades esportivas em Guanchão e trabalha com equipamentos esportivos e esportivos.',factory)
    .replace('Свяжитесь с нами, чтобы уточнить наличие и условия заказа.','Consulte o estoque e as condições de compra.');
}

// Scope these rules to the six archive pages. Keep all three columns
// readable as a stack on narrow screens, including the questions.
const style = `<style>
[data-pt-guide] :is(h1,h2){text-wrap:balance;overflow-wrap:break-word}
[data-pt-guide] .fitclo-editorial-meta{flex-wrap:wrap}
[data-pt-guide] .fitclo-editorial-answer ul{list-style:disc}
[data-pt-guide] .fitclo-editorial-answer li::marker{color:#d5b56b}
[data-pt-guide] .fitclo-editorial-table-scroll{overflow-x:auto}
[data-pt-guide] .fitclo-editorial-commercial-links{flex-wrap:wrap}
[data-pt-guide] .fitclo-editorial-commercial-links a{min-height:34px;display:inline-flex;align-items:center}
[data-pt-guide] .fitclo-editorial-cta{min-height:44px}
footer{padding-bottom:90px}
header:has(.buyer-menu) nav[class*="lg:flex"]>a{white-space:nowrap}
@media(min-width:1024px) and (max-width:1199px){
 header:has(.buyer-menu) nav[class*="lg:flex"]{column-gap:14px}
 header:has(.buyer-menu)>div:nth-child(2){padding-inline:20px}
}
header[data-pt-guide-nav] nav a.quote-nav-button{color:#e6c475}
@media(min-width:1024px){html body header[data-pt-guide-nav] nav a.quote-nav-button{color:#14120e!important}}
@media(max-width:1023px){
 header[data-pt-guide-nav]>div{padding:8px 16px 12px;row-gap:8px}
 header[data-pt-guide-nav] nav{column-gap:10px;justify-content:space-between}
 html body header[data-pt-guide-nav] nav[class]>a[class][href]{font-size:13.5px!important;letter-spacing:0;white-space:nowrap}
}
@media(max-width:767px){
 [data-pt-guide] .fitclo-editorial-wrap{padding-top:110px}
 header[data-pt-guide-nav] nav>a:first-child{display:none}
}
@media(max-width:640px){
 [data-pt-guide] .fitclo-editorial-table-scroll :is(table,tbody,tr,td){display:block;min-width:0;width:100%}
 [data-pt-guide] .fitclo-editorial-table-scroll thead{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}
 [data-pt-guide] .fitclo-editorial-table-scroll tr{padding:13px 16px;border-bottom:1px solid #ffffff21}
 [data-pt-guide] .fitclo-editorial-table-scroll td{border:0;padding:3px 0;font-size:16px}
 [data-pt-guide] .fitclo-editorial-table-scroll td:first-child strong{color:#e1be70}
}
@media(max-width:365px){
 header[data-pt-guide-nav]>div{padding-inline:10px}
 html body header[data-pt-guide-nav] nav[class]>a[class][href]{font-size:12px!important}
}
</style>`;

function article(original,g,chat) {
  const related=original.match(/<ul class="fitclo-editorial-related">([\s\S]*?)<\/ul>/)?.[1] || '';
  const hrefs=[...related.matchAll(/href="([^"]+)"/g)].map(m=>m[1]);
  const opening=original.match(/<article class="fitclo-editorial-article [^"]+">/)?.[0];
  if (!opening || hrefs.length!==g.related.length) throw Error('Review the article layout and links for '+g.slug);
  return `<main data-pt-guide>${opening}<div class="fitclo-editorial-wrap">
    <span class="fitclo-editorial-tag">Mercado russo · ${esc(g.section)}</span>
    <h1>${esc(g.headline)}</h1>
    <div class="fitclo-editorial-meta"><span class="fitclo-editorial-calendar" aria-hidden="true"></span>
      <time datetime="2026-07-28">${date}</time><span>•</span><span>${readTime(g)}</span><span>•</span><span>FITCLO</span></div>
    <div class="fitclo-editorial-answer" data-aeo="answer"><p>${esc(g.answer)}</p>
      <ul>${g.tips.map(item=>'<li>'+esc(item)+'</li>').join('')}</ul></div>
    <div class="fitclo-editorial-body">${g.body.map(([title,copy])=>'<h2>'+esc(title)+'</h2><p>'+esc(copy)+'</p>').join('')}</div>
    <section class="fitclo-editorial-section"><h2>${esc(g.table)}</h2>
      <div class="fitclo-editorial-table-scroll" role="region" tabindex="0" aria-label="${esc(g.table)}"><table>
      <thead><tr><th scope="col">Item</th><th scope="col">O que conferir</th><th scope="col">Pergunta</th></tr></thead>
      <tbody>${g.rows.map(([key,check,question])=>'<tr><td><strong>'+esc(key)+'</strong></td><td>'+esc(check)+'</td><td>'+esc(question)+'</td></tr>').join('')}</tbody>
      </table></div></section>
    <div class="fitclo-editorial-callout fitclo-editorial-cta-box"><strong>Quer uma cotação para sua loja?</strong>
      <span>Envie o código do modelo, as quantidades por cor e tamanho e o destino. Se quiser uma amostra ou personalização, indique isso na mensagem.</span>
      <a class="fitclo-editorial-cta" href="/pt-br/inquiry/">Pedir cotação</a>
      <nav class="fitclo-editorial-commercial-links" aria-label="Opções de compra">
        <a href="/pt-br/ready-stock-activewear/">Pronta entrega</a><a href="/pt-br/products/">Catálogo</a>
        <a href="/pt-br/private-label-activewear/">Marca própria</a><a href="/pt-br/capabilities/">Fabricação</a>
        <a href="${chat}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
      </nav></div>
    <section class="fitclo-editorial-section"><h2>Perguntas frequentes</h2>
      <div class="fitclo-editorial-faq-list">${g.faq.map(([q,a])=>'<div class="fitclo-editorial-faq-item"><div class="fitclo-editorial-faq-q">'+esc(q)+'</div><div class="fitclo-editorial-faq-a">'+esc(a)+'</div></div>').join('')}</div>
    </section>
    <section class="fitclo-editorial-section"><h2>Leituras relacionadas</h2>
      <ul class="fitclo-editorial-related">${hrefs.map((href,i)=>'<li><a href="'+esc(href)+'"'+(href===market?' hreflang="ru"':'')+'>'+esc(g.related[i])+'</a></li>').join('')}</ul>
    </section></div></article></main>`;
}

export function brazilianGuides(page,path) {
  const g=guides.get(path);
  if (!g && path!==root) return page;
  const html=page.replace('</head>',style+'</head>')
    .replaceAll('Ajustar<span class="text-[#C9A84C]">clo</span>', 'FIT<span class="text-[#C9A84C]">CLO</span>')
    .replaceAll('data-language="nl">Holanda','data-language="nl">Neerlandês');
  if (!g) return directory(html);
  const url = new URL(html.match(/data-wa-url="([^"]+)"/)[1].replaceAll('&amp;','&'));
  url.searchParams.set('text','Olá, FITCLO! Tenho interesse em '+g.topic+'. Quais modelos estão disponíveis? Podem informar os preços no atacado e o pedido mínimo por modelo?');
  const chat=esc(url.href);
  const result=metadata(html,g)
    .replace(/<header\b[\s\S]*?<\/header>|<footer\b[\s\S]*?<\/footer>/g,part=>menu(part,path))
    .replace(/<main>[\s\S]*?<\/main>/,main=>article(main,g,chat))
    .replace(/((?:data-wa-url|href)=")https:\/\/api\.whatsapp\.com\/send\?[^"]*"/g,(_,prefix)=>prefix+chat+'"')
    .replaceAll('Запросить цену','Pedir cotação');
  if (/[\u0400-\u04ff]/.test(result.replaceAll('Русский','')) || result.includes('/ru/contact/') ||
      !result.includes('data-pt-guide>') || !result.includes('href="/pt-br/contact/"')) {
    throw Error('Check the language and contact links of '+path);
  }
  return result;
}
