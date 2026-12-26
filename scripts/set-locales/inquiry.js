// Runs only after the site's localized inquiry component. Its own data contract and attribution remain intact.
(() => {
 const form=document.querySelector('form[data-lq-form]'), sku='TZ9639-2';
 if(!form) return;
 const find=s=>form.querySelector(s);
 const fit=find('[data-lq-fit]'), code=find('#lq-code'), qty=find('#lq-primary');
 if(!fit||fit.dataset.lqFit!==sku) return;
 const lang=document.documentElement.lang, es=lang==='es', query=new URLSearchParams(location.search);
 const model=()=>code.value.trim().toUpperCase()===sku;
 const colors=[...fit.querySelectorAll('[data-lq-swatch]')];
 const sizes=[...fit.querySelectorAll('[data-lq-size]')];
 const key=k=>colors.find(i=>i.dataset.lqSwatch===k);
 const product=document.createElement('a');
 product.href='/'+lang+'/products/tz9639-2/';
 product.textContent=es?'Ver fotos y medidas de TZ9639-2 ↗':'Foto’s en maattabel van TZ9639-2 ↗';
 product.style.cssText='display:inline-block;margin-top:12px;color:#e2c073;text-decoration:underline;text-underline-offset:4px';
 fit.append(product);
 function photoRoute(){
   const first=colors.find(c=>c.checked);
   product.href='/'+lang+'/products/tz9639-2/'+(first?'?color='+first.dataset.lqSwatch:'');
 }
 form.addEventListener('change',photoRoute);
 photoRoute();
 if(!model() || query.get('from')!=='set')return;
 const route=()=>form.elements.namedItem('inquiry_type').value;
 const intent=query.get('intent')||'stock';
 if(!['stock','sample','brand','oem'].includes(intent))return;
 const valid=n=>Number.isSafeInteger(n)&&n>=1&&n<=9999999;
 let pending;
 try {
   const k='fitclo:local-set';
   pending=JSON.parse(sessionStorage.getItem(k));
   sessionStorage.removeItem(k);
 } catch {}
 const ok=pending&&pending.sku===sku&&pending.kind===intent&&pending.key===query.get('color')&&key(pending.key)&&
    pending.lang===lang&&Date.now()-pending.at>=0&&Date.now()-pending.at<300000;
 if(intent==='brand'||intent==='oem'){
    const control=es?find('input[name=inquiry_type][value="Custom / private label / OEM"]'):find('select[name=inquiry_type]');
    if(es)control.checked=true;else control.value=intent==='oem'?'OEM/ODM':'Private label';
    control.dispatchEvent(new Event('change',{bubbles:true}));
 }
 const originalRoute=route();
 const policy=find('[data-lq-policy]');
 const stockPolicy=policy.textContent;
 let sample=intent==='sample', mix=ok&&pending.mix===true&&intent==='stock', tier=ok&&Array.isArray(pending.tiers)?[...new Set(pending.tiers.filter(valid))].slice(0,5):[];
 let customization=es&&(intent==='brand'||intent==='oem');
 const parts=[['navy-sky',10],['black-grey',6],['brown-pink',4]];
 if(mix)for(const c of colors)c.checked=parts.some(([k])=>c===key(k));
 if(ok)for(const input of sizes)input.checked=input.value===pending.size;
 if(sample)qty.value='1';else if(mix)qty.value='20';else if(ok&&valid(pending.n))qty.value=String(pending.n);
 const box=document.createElement('div'),summary=document.createElement('p'),remove=document.createElement('button');
 box.style.cssText='margin:12px 0 5px;padding:12px 16px;border-left:2px solid #d9b65e;background:#202122;border-radius:4px;line-height:1.5;color:#eef1f3;font-size:16px';
 summary.style.cssText='white-space:pre-line;margin:0;color:inherit';
 remove.type='button';remove.textContent=es?'Quitar estas opciones':'Deze opties verwijderen';
 remove.style.cssText='color:#e4c078;margin-top:6px;text-decoration:underline;text-underline-offset:4px';
 box.append(summary,remove);fit.before(box);
 const clear=()=>{mix=false;sample=false;customization=false;tier=[]};
 function details(){
   if(!model()||originalRoute!==route())return [];
   const lines=[];
   if(sample&&qty.value==='1')lines.push(es?'Muestra de 1 conjunto completo sin marca. Cotizar el envío por separado.':'Eén complete proefset zonder eigen merk. Graag de verzendkosten apart vermelden.');
   if(customization)lines.push(intent==='oem'?'Desarrollo de un diseño propio (OEM).':'Personalización con mi marca.');
   if(mix&&qty.value==='20')lines.push(parts.map(([k,n])=>n+' × '+key(k).value).join(' · '));
   const compare=tier.filter(n=>sample||n!==Number(qty.value));
   if(compare.length)lines.push((es?'Precio unitario por separado para ':'Graag een aparte prijs per set bij ')+compare.join(' / ')+(es?' conjuntos.':' sets.'));
   return lines;
 }
 let ready=false;
 function sync() {
   const lines=details();
   if(model()&&route()==='Ready-stock wholesale'&&sample){
     policy.textContent=es?'Puedes pedir una muestra sin marca. El mínimo para pedidos al por mayor es de 20 conjuntos por modelo.':'U kunt één proefset zonder eigen merk aanvragen. Voor groothandelsbestellingen geldt een minimum van 20 sets per model.';
   }else if(model()&&route()==='Ready-stock wholesale'&&policy.textContent!==stockPolicy){
     policy.textContent=stockPolicy;
   }
   box.hidden=!lines.length;
   summary.textContent=lines.join('\n');
   photoRoute();
   // The shared component captures the default URLs at DOMContentLoaded. Do not
   // turn the first product draft into the fallback for an empty form.
   if(!ready)return;
   // The existing component rebuilds each chat URL first. Add only controlled order details.
   for(const link of document.querySelectorAll('#wa-trigger,a.whatsapp-card,a[data-quote-contact]')){
     const raw=link.dataset.waUrl||link.href;
     if(!raw||!lines.length)continue;
     const url=new URL(raw);
     let message=url.searchParams.get('text')||'';
     if(sample) message=[es?'Hola FITCLO, me interesa el modelo '+sku+'.':'Hallo FITCLO, ik ben geïnteresseerd in model '+sku+'.',
      ...message.split('\n').filter(x=>/^(Colores|Tallas|Maten|Kleuren):/.test(x))].join('\n');
     url.searchParams.set('text',[message,...lines.filter(l=>!message.includes(l))].join('\n'));
     if(link.id==='wa-trigger')link.dataset.waUrl=url.href;else link.href=url.href;
   }
 }
 function change(event){
   if(event.target===code || route()!==originalRoute)clear();
   if(event.target===qty){if(qty.value!=='1')sample=false;if(qty.value!=='20')mix=false}
   if(event.target.hasAttribute('data-lq-swatch'))mix=false;
   if(sample&&event.target.closest('[data-lq-fit]')&&event.target.checked){
     for(const other of (colors.includes(event.target)?colors:sizes))if(other!==event.target)other.checked=false;
   }
   sync();
 }
 function refresh(){qty.dispatchEvent(new Event('input',{bubbles:true}))}
 form.addEventListener('input',change);
 form.addEventListener('change',e=>{
   const update=sample&&e.target.closest('[data-lq-fit]');
   change(e);
   if(update)refresh();
 });
 form.addEventListener('reset',()=>{clear();queueMicrotask(sync)});
 find('[data-lq-clear]').addEventListener('click',()=>{clear();sync()});
 remove.addEventListener('click',()=>{if(sample)qty.value='';clear();refresh()});
 form.addEventListener('formdata',e=>{
   const lines=details();
   if(!lines.length)return;
   const data=e.formData;
   if(sample&&qty.value==='1'){
     data.set('inquiry_type','Sample request');
     data.set('quantity','1 set');
   }
   data.set('message',[...lines,data.get('message')||''].filter(Boolean).join('\n'));
 });
 document.addEventListener('DOMContentLoaded',()=>{ready=true;refresh()},{once:true});
 refresh();
 const url=new URL(location.href);
 url.searchParams.delete('from');url.searchParams.delete('intent');
 history.replaceState(history.state,'',url);
})();
