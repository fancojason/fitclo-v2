(() => {
 const root=document.querySelector('[data-sd]');
 if (!root) return;
 const d=JSON.parse(root.dataset.sd), es=d.lang==='es';
 const find=s=>root.querySelector(s), all=s=>[...root.querySelectorAll(s)];
 const color=find('#sd-color'), size=find('#sd-size'), qty=find('#sd-qty'), kind=find('#sd-kind');
 const other=find('#sd-other'), prices=all('.sd-breaks input[type=checkbox]');
 const label=x=>d.colors.find(([k])=>x===k)?.[1];
 const chatLinks=[...document.querySelectorAll('[data-sd-wa],footer a[href*="whatsapp.com"],#wa-trigger')];
 const links=[...document.querySelectorAll('[data-go]')];
 const hero=find('.sd-stage img'), cover=find('[data-photo="0"]');
 const policy=find('[data-policy]'), defaultPolicy=policy.textContent;
 const mode=()=>kind.value;
 let active=d.lead,previous='stock';
 const saved={stock:'20',brand:'',oem:''};
 const valid=n=>/^[1-9]\d{0,6}$/.test(n);
 const count=n=>n===1?d.one:n+' '+d.unit;
 const totals=()=>[...new Set([...prices.filter(p=>p.checked).map(p=>+p.value),...(valid(other.value)?[+other.value]:[])])].sort((x,y)=>x-y);
 function state(which=mode()){
   const sample=which==='sample',mix=color.value==='mix'&&which==='stock';
   const n=sample?1:mix?20:valid(qty.value)?+qty.value:0;
   return {sku:d.sku,lang:d.lang,kind:which,mix,key:active,size:size.value,n,
    tiers:totals().filter(t=>sample||t!==n)};
 }
 function text(a){
   const lead=es?{
    stock:'¿Me confirman el precio por conjunto y la disponibilidad de '+d.sku+' sin marca?',
    sample:'Quisiera una muestra completa de '+d.sku+' sin marca. ¿Me indican el precio y el envío por separado?',
    brand:'Me interesa '+d.sku+' con mi marca. ¿Qué mínimo, coste y plazo tiene la personalización?',
    oem:'Quiero desarrollar un diseño a partir de '+d.sku+'. ¿Pueden cotizar la muestra, el mínimo y el plazo de producción?'
   }:{
    stock:'Kunt u de prijs per set en de voorraad van '+d.sku+' zonder eigen merk bevestigen?',
    sample:'Graag één complete proefset van '+d.sku+' zonder eigen merk. Kunt u de prijs en verzendkosten apart vermelden?',
    brand:'Ik wil '+d.sku+' met mijn eigen merk. Wat zijn de minimumafname, kosten en levertijd?',
    oem:'Ik wil een eigen ontwerp laten maken op basis van '+d.sku+'. Wat zijn de samplekosten, minimumafname en productietijd?'
   };
   const lines=a.mix?d.example.map(e=>e.n+' × '+label(e.key)).join(' · '):label(a.key);
   const tier=a.tiers.length?(es?'Precio unitario por separado para ':'Graag een aparte prijs per set bij ')+a.tiers.join(' / ')+' '+d.unit+'.':'';
   return {lead:(es?'Hola FITCLO, ':'Hallo FITCLO, ')+lead[a.kind],body:[a.n?count(a.n):'',lines,a.size].filter(Boolean).join(' · '),tier};
 }
 function show(button){
   const image=button.querySelector('img');
   hero.removeAttribute('srcset');
   hero.src=image.dataset.full;
   hero.dataset.full=image.dataset.full;
   hero.alt=image.alt;
   find('#sd-caption').textContent=button.dataset.caption;
   for(const b of all('[data-photo]')) b.setAttribute('aria-pressed',String(b===button));
 }
 function choose(key,source){
   if(!label(key))return;
   active=key;color.value=key;
   show(source||find('[data-reference][data-key="'+key+'"]'));
 }
 function refresh(){
   const sample=mode()==='sample';
   color.querySelector('[value=mix]').disabled=mode()!=='stock';
   if(mode()!=='stock'&&color.value==='mix')color.value=active;
   if(mode()!==previous){
     if(previous!=='sample')saved[previous]=qty.value;
     qty.value=sample?'1':saved[mode()];
     previous=mode();
   }
   qty.disabled=sample||color.value==='mix';
   if(sample)qty.value='1';
   if(color.value==='mix')qty.value='20';
   const a=state(),msg=text(a);
   find('#sd-choice').textContent=label(active);
   for(const btn of all('[data-swatch],[data-reference]'))btn.setAttribute('aria-pressed',String(btn.dataset.key===active&&!a.mix));
   for(const btn of all('[data-size]'))btn.setAttribute('aria-pressed',String(btn.dataset.size===size.value));
   for(const td of all('[data-col]'))td.classList.toggle('active',td.dataset.col===size.value);
   find('[data-summary]').textContent=[d.kinds[kind.selectedIndex],msg.body,msg.tier].filter(Boolean).join('\n');
   policy.textContent=sample?(es?'Precio de la muestra y envío por separado.':'Prijs en verzending van de proefset apart.'):
     mode()==='stock'?(es?'Desde 20 conjuntos sin marca por modelo. ':'Vanaf 20 sets zonder merk per model. ')+defaultPolicy:
     (es?'El mínimo y el plazo se cotizan por separado.':'De minimumafname en levertijd worden apart bevestigd.');
   const wa=new URL(d.wa);
   wa.searchParams.set('text',[msg.lead,msg.body,msg.tier].filter(Boolean).join('\n'));
   for(const link of chatLinks){
     if(link.id==='wa-trigger')link.dataset.waUrl=wa.href; else link.href=wa.href;
   }
   for(const link of links){
     const u=new URL(d.cta,location.href);
     u.searchParams.set('color',active);
     u.searchParams.set('from','set');
     if((link.dataset.go||mode())!=='stock')u.searchParams.set('intent',link.dataset.go||mode());
     link.href=u.href;
   }
 }
 const initial=new URLSearchParams(location.search).get('color');
 if(label(initial))choose(initial);
 for(const btn of all('[data-photo],[data-swatch],[data-reference]')){
   btn.addEventListener('click',()=>{
     if(btn.dataset.key)choose(btn.dataset.key,btn.hasAttribute('data-photo')?btn:null);else show(btn);
     refresh();
     if(btn.hasAttribute('data-reference'))find('#brief').scrollIntoView({block:'start'});
   });
 }
 find('[data-cover]').addEventListener('click',()=>{choose(d.lead,cover);refresh()});
 for(const btn of all('[data-size]'))btn.addEventListener('click',()=>{
   size.value=size.value===btn.dataset.size?'':btn.dataset.size;refresh();
 });
 for(const button of all('[data-zoom]'))button.addEventListener('click',()=>{
    const source=button.querySelector('img'),photo=find('#sd-zoom img');
    photo.src=source.dataset.full;photo.alt=source.alt;find('#sd-zoom').showModal();
 });
 const dialog=find('#sd-zoom');
 dialog.addEventListener('click',e=>{if(e.target===dialog||e.target.closest('button'))dialog.close()});
 for(const a of all('[data-kind]'))a.addEventListener('click',()=>{kind.value=a.dataset.kind;refresh()});
 find('[data-mix]').addEventListener('click',()=>{kind.value='stock';color.value='mix';size.value='';refresh()});
 color.addEventListener('change',()=>{if(color.value!=='mix')choose(color.value);refresh()});
 for(const el of [size,qty,kind,...prices,other]){
    el.addEventListener('input',refresh);el.addEventListener('change',refresh);
 }
 // Keep the URL free of quantities, buyer details and messages. Consume this controlled draft once.
 for(const link of [...links,...chatLinks])link.addEventListener('click',event=>{
    const which=link.dataset.go||mode();
    if((which!=='sample' && !qty.reportValidity())||!other.reportValidity()){
       event.preventDefault();find('#brief').scrollIntoView();return;
    }
    if(link.hasAttribute('data-go')){
      try{sessionStorage.setItem('fitclo:local-set',JSON.stringify({...state(which),at:Date.now()}))}catch{}
    }
 },true);
 const dock=find('.sd-dock');
 if('IntersectionObserver' in window) {
    const visible=new Set();
    const watch=new IntersectionObserver(items=>{
      for(const item of items)if(item.isIntersecting)visible.add(item.target);else visible.delete(item.target);
      dock.hidden=visible.size>0;
    },{rootMargin:'0px 0px -60px 0px'});
    for(const item of [...all('.sd-actions'),find('#brief')])watch.observe(item);
 }
 refresh();
 window.addEventListener('pageshow',refresh);
})();
