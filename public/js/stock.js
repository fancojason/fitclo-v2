// Reuse the original, localized WhatsApp control so the product context and click handler follow it.
document.addEventListener('DOMContentLoaded', () => {
  const controls = document.querySelector('.floating-controls');
  const contact = controls?.querySelector('.whatsapp-container');
  const menu = document.querySelector('header > .buyer-menu');
  const languages = document.querySelector('header .language-menu-slot');
  if (!contact || (!menu && !languages)) return;
  const compact = matchMedia('(max-width: 1023px)');
  function placeContact() {
    if (!compact.matches) {
      if (contact.parentElement !== controls) controls.prepend(contact);
    } else if (menu) {
      menu.before(contact);
    } else {
      languages.prepend(contact);
    }
  }
  placeContact();
  compact.addEventListener('change', placeContact);
});

/* Keep the quote draft readable and editable. A request is never sent automatically. */
document.addEventListener('DOMContentLoaded',()=>{
 const form=document.querySelector('#inquiry-form'),msg=form?.querySelector('#message'),ask=form?.querySelector('[data-weekly]');
 if(form&&msg&&ask){
  const es=document.documentElement.lang.startsWith('es');
  const hint=es?'Personalización solicitada':'Branding requested';
  const refresh=()=>{msg.dispatchEvent(new Event('input',{bubbles:true}));msg.dispatchEvent(new Event('change',{bubbles:true}))}
  const apply=(manual)=>{
   const value=ask.dataset.weekly
   if(!msg.value.includes(value)){msg.value=(msg.value.trim()?msg.value.trimEnd()+'\n':'')+value;refresh()}
   ask.textContent=es?'✓ Solicitud añadida al mensaje':'✓ New arrivals added to your message'
   if(manual)msg.focus()
  }
  ask.addEventListener('click',()=>apply(true))
  if(new URLSearchParams(location.search).get('request')==='weekly')apply(false)
  const options=form.querySelector('.fv-brand-row')
  let last=''
  options?.addEventListener('change',()=>{
   const vals=[...options.querySelectorAll('input:checked')].map(t=>t.value);
   const prefix=msg.value.split('\n').filter(v=>!last||v!==last).join('\n').trimEnd();
   last=vals.length?hint+' — '+vals.join(', '):'';
   msg.value=[prefix,last].filter(Boolean).join('\n');refresh()
  })
 }
 const q=document.querySelector('.quote-float')
 if(q){
   if(q.getAttribute('href')==='#inquiry-form'&&!form)q.href=(document.documentElement.lang.startsWith('es')?'/es':'')+'/inquiry/'
   const refs=[...new Set([...document.querySelectorAll('main a[href*="/inquiry/#bulk="]')].map(a=>a.getAttribute('href')))];const href=refs.length===1?refs[0]:null
   if(href && location.pathname.includes('/products/'))q.setAttribute('href',href)
 }
});

if (location.hash === '#new-arrivals' || location.hash === '#inquiry-form') {
  const key = location.hash.slice(1);
  let touched = false;
  for(const action of ['pointerdown','wheel','keydown','touchstart']) addEventListener(action,()=>{ touched = true },{once:true,passive:true});
  addEventListener('load',async()=>{
    await document.fonts.ready;
    const anchor = document.getElementById(key);
    if(!anchor) return;
    const place=()=>{
      if(touched || location.hash !== '#'+key) return;
      const y = anchor.getBoundingClientRect().top;
      if(y<90 || y>180) window.scrollTo({top:Math.max(0,scrollY+y-108),behavior:'instant'});
    };
    requestAnimationFrame(()=>requestAnimationFrame(place));
    setTimeout(place,350);
  },{once:true});
}

/* FITCLO collection. All product, quote and category URLs are normal links. */
addEventListener('DOMContentLoaded',()=>{
 const $=(s,p=document)=>p.querySelector(s),all=(s,p=document)=>Array.from(p.querySelectorAll(s));
 const es=document.documentElement.lang.startsWith('es');
 const box=$('#fc5-inspect');
 let previous=null;
 const open=(product)=>{
   if(!box || !product) return;
   previous=document.activeElement;
   const img=$('.fc5-large',box),name=$('h3',product).innerText.trim();
   img.src=$('.fc5-photo',product).dataset.cover; img.alt=name;
   $('#fc5-name',box).textContent=name;
   for(const [dest,origin] of [['.fc5-info','.fc5-meta'],['.fc5-modal-buy','.fc5-buy']]){
      $(dest,box).replaceChildren($(origin,product).cloneNode(true));
   }
   $('.fc5-detailed',box).replaceChildren($('.fc5-note',product).content.cloneNode(true));
   box.showModal();box.scrollTop=0;
 };
 box?.addEventListener('close',()=>previous?.focus({preventScroll:true}));
 box?.addEventListener('click',ev=>{if(ev.target===box||ev.target.closest('.fc5-close'))box.close()});
 document.addEventListener('click',async e=>{
   const img=e.target.closest('[data-fc5-open]');
   if(img)open(img.closest('.fc5-product'));
   if(e.target.closest('[data-fc5-top]'))window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
   const copy=e.target.closest('[data-fc5-copy]');
   if(!copy)return;
   try{
     await navigator.clipboard.writeText(copy.dataset.fc5Copy);
     copy.dataset.done=es?'Copiado':'Copied';clearTimeout(copy._wait);
     copy._wait=setTimeout(()=>delete copy.dataset.done,1600)
   }catch{const sel=window.getSelection();sel.removeAllRanges();const r=document.createRange();r.selectNodeContents(copy.firstChild);sel.addRange(r)}
 });
 const tabs=all('.fc5-switch [role=tab]');
 const select=target=>{for(const tab of tabs){
   const on=target===tab;
   tab.setAttribute('aria-selected',String(on));tab.tabIndex=on?0:-1;
   document.getElementById(tab.getAttribute('aria-controls')).hidden=!on;
 }};
 tabs.forEach((t,i)=>{
  t.onclick=()=>select(t);
  t.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
    e.preventDefault();const next=tabs[e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+1)%tabs.length];select(next);next.focus()
  }
 });
 if(tabs.length&&new URLSearchParams(location.search).get('collection')==='new')select(tabs[1]);
 const menu=$('.fc5-trigger');
 if(menu){
   const first=$(':scope > a',menu);
   menu.addEventListener('keydown',e=>{
     if(e.key==='Escape'){first.focus();menu.classList.add('fc5-dismiss')}
     if(e.key==='ArrowDown'&&e.target===first){e.preventDefault();menu.classList.remove('fc5-dismiss');$('.fc5-menu a',menu).focus()}
   });
   for(const evt of ['pointerenter','focusin'])menu.addEventListener(evt,()=>menu.classList.remove('fc5-dismiss'));
   document.addEventListener('pointerdown',e=>{if(!menu.contains(e.target))menu.classList.add('fc5-dismiss')});
 }
 const root=$('#ready-stock-catalog');
 if(root){
   const resetCount=()=>{
    const badge=$('.fc5-count',root);
    if(!badge)return;
    const filtering=!!$('[data-ready-search]',root)?.value.trim()||all('select',root).some(s=>s.value!=='all'&&s.value!=='');
    badge.hidden=!filtering;
    const n=Number($('[data-ready-count]',badge).textContent);
    $('.fc5-results',badge).textContent=es?(n===1?'modelo encontrado':'modelos encontrados'):(n===1?'matching style':'matching styles')
   };
   for(const type of ['input','change','click'])root.addEventListener(type,()=>queueMicrotask(resetCount));
   resetCount();
 }
 const openHash=()=>{
   const section=location.hash.length>1&&document.getElementById(location.hash.slice(1));
   if(!section)return;
   const parent=section.closest('details#global-presence');
   if(parent && !parent.open){parent.open=true;requestAnimationFrame(()=>window.scrollBy(0,section.getBoundingClientRect().top-95))}
 };
 addEventListener('hashchange',openHash);openHash();
 const covered=new Set();
 if('IntersectionObserver' in window){
 const obs=new IntersectionObserver(entries=>{
  for(const a of entries){if(a.isIntersecting)covered.add(a.target);else covered.delete(a.target)}
  document.documentElement.classList.toggle('fc5-clean',covered.size>0)
 },{rootMargin:'0px 0px -6% 0px'});
 for(const s of all('#ready-stock-catalog, .fc5-shop, #inquiry-form, #activewear-intelligence-v2, #intelligence, #wholesale-faq, #factory-tour, #order-example, #catalog, #ordering-guide, #rts-faq, .fc5-inquire'))obs.observe(s);
 }
 const meet=$('footer[data-stock-footer]');
 if(meet&&window.IntersectionObserver){
   new IntersectionObserver(([a])=>document.documentElement.classList.toggle('fc5-atend',a.isIntersecting)).observe(meet);
 }
});
// A second style link in the same document adds a line without replacing edited fields.
addEventListener('hashchange',()=>{
 const area=document.querySelector('#bulk #quote-lines');
 if(!area || !location.hash.startsWith('#bulk='))return;
 const add=document.querySelector('#add-line'),valid=document.querySelector('#quote-row')?.content.querySelector('select');
 if(!valid||!add)return;
 for(const part of location.hash.slice(6).split(',').slice(0,15)){
  let sku;try{sku=decodeURIComponent(part)}catch{continue}
  if(!sku||![...valid.options].some(op=>op.value===sku))continue;
  const lines=[...area.querySelectorAll('[data-sku]')];
  if(lines.some(row=>row.value===sku)||lines.length>=15)continue;
  const before=area.childElementCount;add.click();
  if(area.childElementCount<=before)break;
  const item=area.lastElementChild.querySelector('[data-sku]');item.value=sku;
  item.dispatchEvent(new Event('input',{bubbles:true}));
 }
 area.closest('#bulk').scrollIntoView({block:'start',behavior:'instant'});
});

addEventListener('DOMContentLoaded',()=>{
 const footer=document.querySelector('footer[data-stock-footer]'),routes=document.querySelector('.r6-options');
 if(footer&&!footer.id&&!document.getElementById('footer'))footer.id='footer';
 if(routes&&!routes.id)routes.id='sourcing';
 const land=()=>{
   const hash=location.hash;
   if(!['#stock-edit','#wholesale','#sourcing','#products','#factory','#inquiry','#footer','#ready-stock-catalog'].includes(hash))return;
   const t=document.getElementById(hash.slice(1));
   if(t&&!window.scrollY && t.getBoundingClientRect().top>innerHeight)t.scrollIntoView({behavior:'instant'})
 };
 window.addEventListener('load',land,{once:true});
});

// Use an explicit play affordance on the original five factory clips.
document.addEventListener('DOMContentLoaded',()=>{
 const foot=document.querySelector('footer[data-stock-footer]');if(foot&&!foot.id)foot.id='footer';
 const a=document.querySelector('.r6-options');if(a&&!a.id)a.id='sourcing';
 const videos=[...document.querySelectorAll('#factory-tour video')];
 const es=document.documentElement.lang.startsWith('es');
 for(const v of videos){
  const wrap=v.parentElement;
  const button=document.createElement('button');
  button.type='button';button.className='r6-play';
  const label=wrap.parentElement.querySelector('p')?.textContent.trim() || (es?'Vídeo de fábrica':'Factory video');
  v.setAttribute('aria-label',label);
  button.setAttribute('aria-label',(es?'Reproducir vídeo · ':'Play video · ')+label);
  wrap.classList.add('r6-clip');wrap.append(button);
  v.autoplay=false;v.loop=false;
  let started=false;
  // The previous autoplay fallback can also enable native controls. Show just one control until play.
  v.controls=false;
  const fallback=new MutationObserver(()=>{if(!started&&v.controls)v.controls=false});
  fallback.observe(v,{attributes:true,attributeFilter:['controls']});
  if(!v.paused)v.pause();
  v.addEventListener('play',()=>{if(!started)v.pause()});
  v.addEventListener('playing',()=>{if(!started){v.pause();return}for(const other of videos)if(v!==other&&!other.paused)other.pause()});
  button.addEventListener('click',()=>{
   started=true;fallback.disconnect();button.hidden=true;v.controls=true;
   const source=v.querySelector('source[data-src]');
   if(source&&!source.src){source.src=source.dataset.src;source.removeAttribute('data-src');v.load()}
   v.play().catch(()=>{v.controls=true});
  });
  v.addEventListener('ended',()=>{v.controls=false;button.hidden=false});
  if(window.IntersectionObserver){
   new IntersectionObserver(es=>{if(!es[0].isIntersecting&&!v.paused)v.pause()}).observe(v);
  }
 }
});

document.addEventListener('DOMContentLoaded',()=>{
 const grid=document.getElementById('ready-stock-products');
 if(!grid || !window.ResizeObserver)return;
 const notes=[...grid.querySelectorAll('.r7-brief')];
 if(!notes.length)return;
 document.documentElement.classList.add('r7-enhanced');
 let id;
 function measure(){
  cancelAnimationFrame(id);
  id=requestAnimationFrame(()=>{
   const active=notes.filter(n=>n.offsetWidth&&!n.classList.contains('r7-open'));
   const hasMore=active.map(n=>n.firstElementChild.scrollHeight>n.firstElementChild.clientHeight+1);
   active.forEach((n,i)=>{const b=n.lastElementChild;if(b.hidden===hasMore[i]) b.hidden=!hasMore[i]});
  });
 }
 const observer=new ResizeObserver(measure);
 observer.observe(grid);
 const mutations=new MutationObserver(measure);
 mutations.observe(grid,{subtree:true,attributes:true,attributeFilter:['hidden']});
 grid.addEventListener('click',e=>{
  const toggle=e.target.closest('.r7-brief button');
  if(!toggle)return;
  const open=toggle.parentNode.classList.toggle('r7-open');
  toggle.setAttribute('aria-expanded',String(open));
  const sku=toggle.closest('[data-ready-card]').dataset.waProductCode;
  toggle.setAttribute('aria-label',(open?'Collapse description for style ':'Read full description for style ')+sku);
 });
 document.fonts.ready.then(measure);
 measure();
});

document.addEventListener('DOMContentLoaded',()=>{
 const code=new URLSearchParams(location.search).get('style');
 const grid=document.getElementById('ready-stock-products'),field=document.querySelector('[data-ready-search]');
 if(!grid||!field||!code)return;
 const exact=[...grid.querySelectorAll('[data-ready-card]')].find(el=>el.dataset.waProductCode===code);
 if(!exact)return;
 field.value=code;
 field.dispatchEvent(new Event('input',{bubbles:true}));
});


// Mirror disclosure state for keyboard and screen reader users without altering the original filter logic.
document.addEventListener('DOMContentLoaded',()=>{
 const section=document.getElementById('activewear-intelligence-v2');
 if(!section)return;
 section.querySelectorAll('button.category-tab').forEach(tab=>{
  const sync=()=>tab.setAttribute('aria-pressed',String(tab.classList.contains('active-tab-v2')));
  sync();
  new MutationObserver(sync).observe(tab,{attributes:true,attributeFilter:['class']});
 });
 section.querySelectorAll('.faq-item-v2').forEach((row,index)=>{
  const btn=row.querySelector('button.faq-trigger-v2'),body=row.querySelector('.faq-content-v2');
  if(!btn||!body)return;
  if(!body.id)body.id='buyer-answer-'+(index+1);
  btn.setAttribute('aria-controls',body.id);
  const sync=()=>btn.setAttribute('aria-expanded',String(!body.classList.contains('hidden')));
  sync();
  new MutationObserver(sync).observe(body,{attributes:true,attributeFilter:['class']});
 });
});
