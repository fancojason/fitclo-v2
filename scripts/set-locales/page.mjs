import { measures } from './copy.mjs';

export const sku = 'TZ9639-2';
export const route = '/products/tz9639-2/';
export const site = 'https://www.fitcloo.com';
export const esc = value => String(value).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export const json = value => JSON.stringify(value).replaceAll('<','\\u003c');
const dir='/images/products/'+sku+'/';
const shared='/images/products/shared/';
const zoom='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" width="22" height="22" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M6.5 10h7M10 6.5v7"/></svg>';
const chat='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true"><path d="M4.7 17A9 9 0 1 1 8 20L3 21Z"/><path d="M8 7q-2 1 1 6t7 3l1-2-3-1-1 1q-2-1-3-3l1-1-1-3Z" stroke-linejoin="round"/></svg>';

export function page(lang,t,guide,choices,images,chatBase){
 const es=lang==='es', path='/'+lang+route, url=site+path, catalog='/'+lang+'/products/', sets=catalog+'matching-sets/';
 const crumbs = [[t.nav[0],'/'+lang+'/'],[t.nav[1],catalog],[t.nav[2],sets],[sku,path]];
 const crumb = {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:crumbs.map(([name,u],i)=>({'@type':'ListItem',position:i+1,name,item:site+u}))};
 const faq = {'@context':'https://schema.org','@type':'FAQPage','@id':url+'#questions',mainEntity:t.faq.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))};
 const material=t.material+' · '+guide.material;
 const colors=choices.map((c,i)=>({key:c.key,label:c[lang],fill:c.fill,file:'color-'+(i+1)}));
 const sizes=guide.sizes, selected=guide.defaultColor, lead=colors[selected];
 const cta='/'+lang+'/inquiry/?style='+sku+'&color='+lead.key+'&from=set#inquiry-form';
 const wa=new URL(chatBase);
 wa.searchParams.set('text',es?'Hola FITCLO, ¿me confirman el precio y la disponibilidad de 20 conjuntos TZ9639-2?':'Hallo FITCLO, kunt u de prijs en voorraad van 20 sets TZ9639-2 bevestigen?');
 const shot=(key,alt,shade='',label=alt)=>{
   const [w,h,sm]=images[key];
   return {src:dir+key+'.webp',thumb:dir+key+'-sm.webp',w,h,sm,alt,shade,label};
 };
 const service=(src,thumb,w,h,i)=>({src:shared+src,thumb:shared+thumb,w,h,sm:160,alt:t.alt[i],label:t.gallery[i],shade:''});
 const rail=[shot('cover-hd',t.alt[0],lead.key,t.gallery[0]),
   ...guide.gallery.map(([n],i)=>shot('view-'+(i+1),t.alt[i+1],colors[n].key,t.gallery[i+1])),
   service('private-label-customization-options.png','customization-options-thumb.webp',800,800,5),
   service('ready-stock-warehouse.png','warehouse-thumb.webp',790,992,6)];
 const views=colors.map(c=>shot(c.file,t.name+' · '+c.label,c.key,c.label+' · '+t.front));
 const features=[...guide.details,...guide.extra].map((item,i)=>shot(item[3],t.features[i][2]));
 const street=shot('street',t.street);
 const product={'@context':'https://schema.org','@type':'Product','@id':url+'#product',url,sku,name:t.name,brand:{'@type':'Brand',name:'Fitclo'},category:t.nav[2],description:t.intro,
   image:[...rail.slice(0,5),...views,...features,street].map(img=>site+img.src),
   color:colors.map(c=>c.label),size:sizes,material,
   additionalProperty:[[t.min,t.minimum],[t.color,t.colorNote],[t.fabric,t.fabricText],[t.dispatch,t.timing]].map(([name,value])=>({'@type':'PropertyValue',name,value}))};
 const image=(item,mode='half')=>`<img src="${mode==='thumb'?item.thumb:item.src}"${mode==='thumb'?'':` srcset="${item.thumb} ${item.sm}w, ${item.src} ${item.w}w" sizes="${mode==='swatch'?'(max-width: 720px) 43vw, 225px':mode==='third'?'(max-width: 760px) 91vw, 395px':'(max-width: 890px) 91vw, 600px'}"`} data-full="${item.src}" alt="${esc(item.alt)}" width="${item.w}" height="${item.h}" ${mode==='hero'?'fetchpriority="high"':'loading="lazy"'}>`;
 const fig=(img,i)=>`<figure><button type="button" class="sd-photo" data-zoom aria-label="${t.view} · ${esc(img.alt)}">${image(img,i<3?'third':'half')}<b>${zoom}</b></button><figcaption><h3>${t.features[i][0]}</h3><p>${t.features[i][1]}</p></figcaption></figure>`;
 const title=(caption,heading,text='')=>`<div class="sd-title"><div><p class="sd-kicker">${caption}</p><h2>${heading}</h2></div>${text?`<p>${text}</p>`:''}</div>`;
 const quote=(label=t.quote,kind='')=>`<a class="sd-btn" data-go="${kind}" href="${esc(cta)}">${label} <span aria-hidden="true">↗</span></a>`;
 const whatsapp=`<a class="sd-btn sd-wa" data-sd-wa href="${esc(wa.href)}" target="_blank" rel="noopener noreferrer">${chat} WhatsApp</a>`;
 const example=guide.example.map((n,i)=>({key:colors[n].key,n:[10,6,4][i]}));
 const config={lang,sku,colors:colors.map(c=>[c.key,c.label]),sizes,example,lead:lead.key,wa:wa.href,cta,unit:t.unit,one:t.one,kinds:t.kinds};
 const headings=['details','sizes','colors','questions','brief'];
 const dot=c=>`<i style="background:${c.fill}"></i>`;
 const html=`<article class="sd" data-inquiry-view-code="${sku}" data-sd="${esc(json(config))}">
  <div class="sd-wrap">
   <nav class="sd-crumb" aria-label="${t.nav[2]}">${crumbs.slice(0,3).map(([name,u])=>`<a href="${u}">${name}</a><span>/</span>`).join('')}<strong>${sku}</strong></nav>
   <section class="sd-hero" id="product">
    <div class="sd-hd"><p class="sd-kicker"><i></i>${t.ready} <span>${sku}</span></p><h1>${t.name}</h1><p class="sd-mobile">${t.minimum} · S – XL</p></div>
    <div class="sd-gallery">
     <button class="sd-photo sd-stage" data-zoom aria-label="${t.view}">${image(rail[0],'hero')}<b>${zoom}</b></button>
     <div class="sd-rail">${rail.map((img,i)=>`<button data-photo="${i}" data-key="${img.shade}" data-caption="${esc(img.label)}" aria-pressed="${i===0}" aria-label="${esc(img.label)}">${image(img,'thumb')}</button>`).join('')}</div>
     <div class="sd-row"><span id="sd-caption" aria-live="polite">${rail[0].label}</span><button data-cover>${t.cover} ↺</button></div>
    </div>
    <div class="sd-facts">
     <p>${t.intro}</p>
     <div class="sd-row"><span>${t.color} <strong id="sd-choice" aria-live="polite">${lead.label}</strong></span><a href="#colors">${t.seeAll} ↓</a></div>
     <div class="sd-dots" role="group" aria-label="${t.color}">${colors.map((c,i)=>`<button data-key="${c.key}" data-swatch aria-label="${c.label}" title="${c.label}" aria-pressed="${i===selected}">${dot(c)}</button>`).join('')}</div>
     <div class="sd-row"><span>${t.size} <small>· ${t.optional}</small></span><a href="#sizes">${t.chart} ↓</a></div>
     <div class="sd-sizes" role="group" aria-label="${t.showSize}">${sizes.map(size=>`<button data-size="${size}" aria-pressed="false">${size}</button>`).join('')}</div>
     <dl><div><dt>${t.min}</dt><dd><strong>${t.minimum}</strong><br>${t.mix}</dd></div></dl>
     <div class="sd-actions">${quote()}${whatsapp}</div>
     <div class="sd-sub"><a href="#brief">${t.adjust} ↓</a><a href="#ordering">${t.brand} ↓</a></div>
     <dl>
     <div><dt>${t.fabric}</dt><dd>${t.material}<small>${guide.material}</small></dd></div>
     <div><dt>${es?'Muestra':'Proefset'}</dt><dd><a data-go="sample" href="${esc(cta)}">${t.sample} ↗</a> · ${t.sampleHint}</dd></div>
     <div><dt>${t.dispatch}</dt><dd>${t.timing}</dd></div></dl>
    </div>
   </section>
   <nav class="sd-jump" aria-label="${t.featureHead}">${headings.map((id,i)=>`<a href="#${id}">${t.sections[i]} ↓</a>`).join('')}</nav>
   <section id="details" class="sd-block">
    ${title(t.featureHead,t.featureTitle,t.fabricText+' · '+t.material+'.')}
    <div class="sd-grid">${features.map(fig).join('')}</div>
   </section>
   <section id="sizes" class="sd-block">
    ${title(t.centimeters,t.measurement,t.measureInfo)}
    <div class="sd-measures">${measures.map((table,i)=>`<table><caption>${t.pieces[i]}</caption><thead><tr><th scope="col">cm</th>${sizes.map(x=>`<th data-col="${x}" scope="col">${x}</th>`).join('')}</tr></thead><tbody>${table.map((row,j)=>`<tr><th scope="row">${t.labels[i][j]}</th>${row.map((n,k)=>`<td data-col="${sizes[k]}">${String(n).replace('.',',')}</td>`).join('')}</tr>`).join('')}</tbody></table>`).join('')}</div>
    <div class="sd-foot"><span>${t.sizeHint}</span><a data-go="sample" href="${esc(cta)}">${t.sample} ↗</a></div>
   </section>
  </div>
  <section class="sd-pale" id="colors"><div class="sd-wrap sd-block">
    ${title(t.color+' · '+sku,t.colorsTitle,t.colorNote)}
    <div class="sd-colors">${views.map((img,i)=>`<button data-reference data-key="${img.shade}" data-caption="${img.label}" aria-pressed="${i===selected}">${image(img,'swatch')}<span>${dot(colors[i])}${colors[i].label}</span></button>`).join('')}</div>
    <div class="sd-example"><div><h3>${t.example}</h3><p>${t.mixHelp}</p></div><div>${example.map(e=>{const c=colors.find(c=>c.key===e.key);return `<span>${dot(c)}<strong>${e.n}</strong> ${c.label}</span>`}).join('')}</div><a href="#brief" data-mix>${t.mixButton} ↘</a></div>
   </div></section>
  <div class="sd-wrap">
   <section id="ordering" class="sd-block">
    ${title(sku,t.orderTitle)}
    <div class="sd-routes">${t.routes.map((r,i)=>`<div><h3>${r}</h3><p>${t.options[i]}</p><a href="#brief" data-kind="${['stock','brand','oem'][i]}">${t.ask} ↘</a></div>`).join('')}</div>
   </section>
   <section id="questions" class="sd-block sd-faq">
    <div><p class="sd-kicker">${t.faqLabel}</p><h2>${t.faqTitle}</h2><p>${sku}</p><button class="sd-photo" data-zoom aria-label="${t.view}">${image(street)}<b>${zoom}</b></button></div>
    <div>${t.faq.map(([q,a],i)=>`<details${i===0?' open':''}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
   </section>
  </div>
  <section id="brief" class="sd-dark"><div class="sd-wrap sd-block">
    <div class="sd-summary"><p class="sd-kicker">${sku}</p><h2>${t.brief}</h2><p data-summary aria-live="polite"></p><p data-policy>${t.mix}</p></div>
    <div class="sd-form">
     <label>${t.purpose}<select id="sd-kind">${['stock','sample','brand','oem'].map((k,i)=>`<option value="${k}">${t.kinds[i]}</option>`).join('')}</select></label>
     <label>${t.color}<select id="sd-color">${colors.map(c=>`<option value="${c.key}"${c===lead?' selected':''}>${c.label}</option>`).join('')}<option value="mix">${t.example}</option></select></label>
     <label>${t.size}<select id="sd-size"><option value="">${t.noSize}</option>${sizes.map(s=>`<option>${s}</option>`).join('')}</select></label>
     <label>${t.amount}<input id="sd-qty" type="text" inputmode="numeric" maxlength="7" pattern="[1-9][0-9]{0,6}" value="20"></label>
     <fieldset><legend>${t.prices}</legend><p>${t.tiers}</p><div class="sd-breaks">${[30,50,100,200].map(n=>`<label><input type="checkbox" value="${n}"><span>${n}</span></label>`).join('')}<input id="sd-other" inputmode="numeric" maxlength="7" pattern="[1-9][0-9]{0,6}" placeholder="${t.other}" aria-label="${t.other}"></div></fieldset>
     <div class="sd-actions">${quote(t.review)}${whatsapp}</div>
    </div>
  </div></section>
  <section class="sd-wrap sd-block" id="compare">
   ${title(t.nav[2],t.compareTitle)}
   <div class="sd-compare">${[sku,'TZ9639-1'].map((k,i)=>`<a href="${i?catalog+'?q=TZ9639-1#catalog':'#product'}"><img src="${i?guide.otherImage:rail[0].thumb}" width="124" height="124" alt="${t.compare[i]}" loading="lazy"><div><small>${k}</small><h3>${t.compare[i]} ↗</h3></div></a>`).join('')}</div>
   <div class="sd-foot"><a href="/${lang}/ready-stock-activewear/">${t.stockLink} ↗</a><a href="${sets}#catalog">${t.browse} ↗</a></div>
  </section>
  <div class="sd-dock">${quote(t.mobileQuote)}${whatsapp}</div>
  <dialog id="sd-zoom" aria-label="${t.view}"><button aria-label="${t.close}">×</button><img alt=""></dialog>
 </article>`;
 return {html,product,crumb,faq,url,cta};
}
