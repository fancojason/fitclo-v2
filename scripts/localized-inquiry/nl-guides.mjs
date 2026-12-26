// These five archive entries cover the Russian market, but their Dutch mirrors
// inherited Russian labels, body text and destinations. Leave other locales alone.
import { readFileSync } from 'node:fs';

const entries = JSON.parse(readFileSync(new URL('../../src/data/nl-sourcing-guides.json', import.meta.url),'utf8'));
const guides = new Map(entries.map(g => ['/nl/blogs/'+g.slug+'/', g]));
const factory = 'FITCLO produceert sportkleding in Guangzhou. U kunt kiezen uit voorraadmodellen, private label en ontwikkeling op maat.';
const esc = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const minutes = g => Math.ceil([g.answer,...g.tips,...g.body.flat(),...g.rows.flat(),...g.faq.flat()].join(' ').split(/\s+/).length/180);
const date = '28 juli 2026';
const readTime = g => minutes(g)+' min leestijd';

function directory(html) {
  // The index also stores a separate, hidden search string in each card.
  return html.replace(/<div [^>]*\bdata-blog-card\b[^>]*>[\s\S]*?<a [^>]*\bhref="([^"]+)"[^>]*>/g,(card, href) => {
    const g = guides.get(href);
    if (!g) return card;
    const keywords = [g.section,g.title,g.headline,g.description,g.topic,date,readTime(g)].join(' ').toLowerCase();
    return card.replace(/data-blog-search="[^"]*"/,'data-blog-search="'+esc(keywords)+'"')
      .replace(/(<span [^>]*>)\s*[^<>]+\s*<\/span>/,'$1'+esc(g.section)+'</span>')
      .replace(/(<h2 [^>]*>)[^<]*<\/h2>/,'$1'+esc(g.headline)+'</h2>')
      .replace(/(<p [^>]*>)[^<]*<\/p>/,'$1'+esc(g.description)+'</p>')
      .replace('Juli 28, 2026',date).replace(/\d+ min gelezen/,readTime(g));
  });
}

function articleHead(head,g) {
  return head.replace(/<title>[^<]*<\/title>/,'<title>'+esc(g.title)+' | FITCLO</title>')
    .replace(/(<meta (?:property|name)="(?:og:|twitter:)?(title|description)" content=")[^"]*"/g,
      (_,prefix,name)=>prefix+esc(name==='title'?g.headline:g.description)+'"')
    .replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (_,data) => {
      const nodes = JSON.parse(data);
      for(const node of nodes) {
        switch(node['@type']) {
          case 'Organization': node.description = factory; break;
          case 'Article':
            Object.assign(node,{headline:g.headline,description:g.description,articleSection:g.section,
              dateModified:'2026-12-26',inLanguage:'nl',keywords:[g.topic,'Russische markt','sportkleding inkopen','groothandel','private label']});
            break;
          case 'BreadcrumbList':
            node.itemListElement[0].name='Home';
            node.itemListElement.at(-1).name=g.headline;
            break;
          case 'FAQPage':
            node.inLanguage='nl';
            node.mainEntity=g.faq.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}));
            break;
        }
      }
      return '<script type="application/ld+json">'+JSON.stringify(nodes).replaceAll('<','\\u003c')+'</script>';
    });
}

function menu(part,path) {
  const labels = new Map([
    ['/ru/',['/nl/','Home']],
    ['/ru/contact/',['/nl/contact/',part.startsWith('<header')?'Offerte':'Offerte aanvragen']],
    ['/ru/private-label-activewear/',['/nl/private-label-activewear/','Private label']],
    ['/ru/oem-activewear-manufacturer/',['/nl/oem-activewear-manufacturer/','OEM/ODM']],
    ['/ru/ready-stock-activewear/',['/nl/ready-stock-activewear/','Voorraad']],
    ['/ru/products/',['/nl/products/','Producten']],
    ['/ru/guides/',['/nl/guides/','Inkoopgids']],
    ['/ru/china-activewear-manufacturer-russia/',['/ru/china-activewear-manufacturer-russia/','Informatie voor Rusland (Russischtalig)']]
  ]);
  return part.replace('<header ','<header data-fc-guide-nav ').replace(/(<a [^>]*href=")(\/ru\/[^"]*)("[^>]*>)([\s\S]*?)<\/a>/g,(all,start,url,end,body)=>{
    if (!labels.has(url)) return all;
    const [dest,label]=labels.get(url);
    const wordmark=body.includes('Pasvorm<span');
    const linkEnd=dest.startsWith('/ru/')?end.replace('>',' hreflang="ru">'):end;
    return start+dest+linkEnd+(wordmark?'FIT<span class="text-[#C9A84C]">CLO</span>':label)+'</a>';
  }).replace('<nav aria-label="Русский"','<nav aria-label="Navigatie"')
    .replace('aria-label="Русский"','aria-label="Taal kiezen"').replace('class="sr-only">Русский','class="sr-only">Taal kiezen')
    .replace('value="/" data-language="en"','value="'+path.slice(3)+'" data-language="en"')
    .replace('Fitclo werkt met apparaten en apparaten.',factory)
    .replace('Свяжитесь с нами, чтобы уточнить наличие и условия заказа.','Neem contact op voor de actuele voorraad en bestelvoorwaarden.');
}

function renderMain(original,g,chat) {
  const links = [...original.matchAll(/<ul class="fitclo-editorial-related">([\s\S]*?)<\/ul>/g)][0]?.[1] || '';
  const hrefs = [...links.matchAll(/href="([^"]+)"/g)].map(m=>m[1]);
  if (hrefs.length!==g.related.length) throw Error('Review related links for '+g.slug);
  const article = original.match(/<article class="fitclo-editorial-article [^"]+">/)?.[0];
  if (!article) throw Error('Review article layout for '+g.slug);
  return `<main data-fitclo-nl-guide>${article}<div class="fitclo-editorial-wrap">
    <span class="fitclo-editorial-tag">Inkoopgids · ${g.section==='Inkoop'?'Rusland':esc(g.section)}</span>
    <h1>${esc(g.headline)}</h1>
    <div class="fitclo-editorial-meta"><span class="fitclo-editorial-calendar" aria-hidden="true"></span>
      <time datetime="2026-07-28">${date}</time><span>•</span><span>${readTime(g)}</span><span>•</span><span>FITCLO</span></div>
    <div class="fitclo-editorial-answer" data-aeo="answer"><p>${esc(g.answer)}</p>
      <ul>${g.tips.map(item=>'<li>'+esc(item)+'</li>').join('')}</ul></div>
    <div class="fitclo-editorial-body">${g.body.map(([title,copy])=>'<h2>'+esc(title)+'</h2><p>'+esc(copy)+'</p>').join('')}</div>
    <section class="fitclo-editorial-section"><h2>${esc(g.table)}</h2>
      <div class="fitclo-editorial-table-scroll" role="region" tabindex="0" aria-label="${esc(g.table)}"><table>
      <thead><tr><th scope="col">Onderdeel</th><th scope="col">Controle</th><th scope="col">Vraag</th></tr></thead>
      <tbody>${g.rows.map(([key,check,question])=>'<tr><td><strong>'+esc(key)+'</strong></td><td>'+esc(check)+'</td><td>'+esc(question)+'</td></tr>').join('')}</tbody>
      </table></div></section>
    <div class="fitclo-editorial-callout fitclo-editorial-cta-box"><strong>Een offerte voor ${esc(g.topic)}?</strong>
      <span>Stuur de modelcode, aantallen per maat en kleur en de bestemming. Vraag desgewenst apart naar een sample of uw eigen label.</span>
      <a class="fitclo-editorial-cta" href="/nl/inquiry/">Offerte aanvragen</a>
      <nav class="fitclo-editorial-commercial-links" aria-label="Inkoopopties">
        <a href="/nl/ready-stock-activewear/">Uit voorraad</a><a href="/nl/products/">Producten</a>
        <a href="/nl/private-label-activewear/">Private label</a><a href="/nl/capabilities/">Productiemogelijkheden</a>
        <a href="${chat}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
      </nav></div>
    <section class="fitclo-editorial-section"><h2>Veelgestelde vragen</h2>
      <div class="fitclo-editorial-faq-list">${g.faq.map(([q,a])=>'<div class="fitclo-editorial-faq-item"><div class="fitclo-editorial-faq-q">'+esc(q)+'</div><div class="fitclo-editorial-faq-a">'+esc(a)+'</div></div>').join('')}</div>
    </section>
    <section class="fitclo-editorial-section"><h2>Verder lezen</h2>
      <ul class="fitclo-editorial-related">${hrefs.map((href,i)=>'<li><a href="'+esc(href)+'"'+(href.startsWith('/ru/')?' hreflang="ru"':'')+'>'+esc(g.related[i])+'</a></li>').join('')}</ul>
    </section></div></article></main>`;
}

export function dutchGuides(page,path) {
  if (path==='/nl/blogs/') return directory(page);
  const g = guides.get(path);
  if (!g) return page;
  // Keep the configured business number and the existing event listeners.
  const url = new URL(page.match(/data-wa-url="([^"]+)"/)[1].replaceAll('&amp;','&'));
  url.searchParams.set('text','Hallo FITCLO, ik heb een vraag over '+g.topic+'. Welke modellen zijn beschikbaar en wat zijn de groothandelsprijzen en minimumaantallen?');
  const chat=esc(url.href);
  const html=page.replace(/<head>[\s\S]*?<\/head>/,head=>articleHead(head,g))
    .replace(/<header\b[\s\S]*?<\/header>|<footer\b[\s\S]*?<\/footer>/g,part=>menu(part,path))
    .replace(/<main>[\s\S]*?<\/main>/,main=>renderMain(main,g,chat))
    .replace(/((?:data-wa-url|href)=")https:\/\/api\.whatsapp\.com\/send\?[^"]*"/g,(_,prefix)=>prefix+chat+'"')
    .replaceAll('WhatsAppen','WhatsApp').replaceAll('Запросить цену','Offerte aanvragen');
  if (/[\u0400-\u04ff]/.test(html.replaceAll('Русский','')) || !html.includes('data-fitclo-nl-guide')) {
    throw Error('Check the language of '+path);
  }
  return html;
}
