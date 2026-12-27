// The legacy newsletter has neither a form nor a receiver. Offer a single
// editable inquiry instead, and leave already-working footers untouched.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { dutchGuides } from './nl-guides.mjs';
import { weeklyFooter } from './weekly-footer.mjs';

function emit(root,ext,stem='weekly') {
  const bytes=readFileSync(new URL('./'+stem+'.'+ext,import.meta.url));
  const file=ext+'/'+stem+'-'+createHash('sha256').update(bytes).digest('hex').slice(0,12)+'.'+ext;
  writeFileSync(join(root,file),bytes);
  return '/'+file;
}
function footerLinks(f,lang) {
  if (!f.includes('bg-[#06060a]') || !f.includes('type="email"')) return f;
  const es=lang==='es';
  const weekly=es?'Pedir novedades':'Nieuwe modellen aanvragen';
  const hint=es?'Modelos de esta semana y precios al por mayor.':'Inclusief de groothandelsprijzen van deze week.';
  const cta=`<div class="fc-weekly"><a data-fitclo-weekly href="/${lang}/inquiry/?request=weekly#new-arrivals">
    <span>${weekly}</span><svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16m-6-6 6 6-6 6"/></svg>
    </a><p>${hint}</p></div>`;
  const next=f.replace(/<div class="max-w-xs relative group">\s*<input\b[^>]*type="email"[^>]*>\s*<button\b[^>]*>[\s\S]*?<\/button>\s*<\/div>/,()=>cta);
  if(next===f) return f;
  // Only the two unconfigured # targets. Never rewrite a verified account.
  return next.replace('<footer ','<footer data-fc-links ')
    .replace("China's vertrouwde fabrieksfabrikant van premium activewear. Levert 500+ merken wereldwijd sinds 2010.",'FITCLO maakt sportkleding in Guangzhou, China. Sinds 2010 leveren we aan meer dan 500 merken wereldwijd.')
    .replace(/<a\b[^>]*\shref="#"[^>]*>\s*LinkedIn\s*<\/a>/i,'<a class="fc-shortcut" href="/'+lang+'/ready-stock-activewear/">'+(es?'En stock':'Voorraad')+'</a>')
    .replace(/<a\b[^>]*\shref="#"[^>]*>\s*Instagram\s*<\/a>/i,'<a class="fc-shortcut" href="/'+lang+'/contact/">'+(es?'Contacto':'Contact')+'</a>');
}

function quotePage(html,lang,client) {
  if(lang==='nl'){
    const helper=`<div class="fv-hint" data-nl-arrivals>
      Nog geen model gekozen?<br><button type="button" class="fv-quote-select" data-arrivals="Stuur mij de nieuwe modellen van deze week en de groothandelsprijzen. Welke kleuren en maten zijn beschikbaar en wanneer kunt u verzenden?">Vraag de nieuwe modellen van deze week aan ↗</button></div>`;
    html=html.replace(/(<small data-lq-unknown[^>]*>[^<]*<\/small>\s*<\/div>)/,'$1'+helper)
      .replace(/<h2 ([^>]+)>Stuur een bericht<\/h2>/,'<h2 id="new-arrivals" $1>Stuur een bericht</h2>');
  }
  if(!html.includes('id="new-arrivals"')||!html.includes(lang==='es'?'data-weekly=':'data-arrivals=')) throw Error('Check weekly inquiry markup for '+lang);
  return html.replace('</head>','<script defer src="'+client+'"></script></head>');
}

// Run after setLocales, which supplies the localized SKU detail pages.
export function finishBuyerPages(root,paths) {
  const css=emit(root,'css'),js=emit(root,'js');
  const assets={css,layout:emit(root,'css','weekly-footer'),client:emit(root,'js','weekly-footer')};
  for (const path of paths) {
    const lang=path.match(/^\/(es|nl)\//)?.[1];
    const file=join(root,path,'index.html');
    const original=readFileSync(file,'utf8');
    if(!lang) {
      const next=weeklyFooter(original,path,paths,assets);
      if(next!==original) writeFileSync(file,next);
      continue;
    }
    let html=dutchGuides(original,path).replace(/<footer\b[^>]*>[\s\S]*?<\/footer>/gi,f=>footerLinks(f,lang));
    if(path==='/'+lang+'/inquiry/') html=quotePage(html,lang,js);
    if(html===original) continue;
    if(html.includes('data-fc-links')||html.includes('data-fitclo-nl-guide'))
      html=html.replace('</head>','<link rel="stylesheet" href="'+css+'"></head>');
    writeFileSync(file,html);
  }
}
