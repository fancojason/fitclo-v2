import { pricePicker } from './price-breaks.mjs';
import { setSamplePrices } from './sample-prices';
export function initSetGuide() {
  const root = document.querySelector<HTMLElement>('[data-set-code]');
  if (!root) return;
  const sku = root.dataset.setCode!;
  const prices=pricePicker(root);
  const mix: {name:string;qty:number}[] = JSON.parse(root.dataset.mix!);
  const route = root.querySelector<HTMLSelectElement>('#brief-route')!;
  const color = root.querySelector<HTMLSelectElement>('#brief-color')!;
  const letter = root.querySelector<HTMLTextAreaElement>('#brief-letter')!;
  const status = root.querySelector<HTMLElement>('#brief-status')!;
  const shades = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-shade]'));
  const views = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-view]'));
  const hero = root.querySelector<HTMLImageElement>('#hero-photo')!;
  const waLinks = Array.from(document.links).filter(a=>
    a.matches('[data-stock-wa], .r7-contact a') && ['api.whatsapp.com','wa.me'].includes(a.hostname));
  const stockLinks = Array.from(document.links).filter(a=>a.origin===location.origin && a.pathname==='/inquiry/' &&
    !a.search && (!a.hash || a.hash==='#bulk='+encodeURIComponent(sku)));
  const mixed = color.querySelector<HTMLOptionElement>('[value=mixed]')!;
  let lastSingle = color.value;
  function view(name:string) {
    const source = views.find(v=>v.dataset.view===name) || shades.find(s=>s.hasAttribute('data-reference') && s.dataset.shade===name);
    if (!source) return;
    const photo = source.querySelector('img')!;
    hero.parentElement!.style.cssText = photo.parentElement!.style.cssText;
    hero.removeAttribute('srcset');
    hero.removeAttribute('sizes');
    hero.src = photo.dataset.large || photo.src;
    hero.dataset.large=hero.src;
    hero.closest('.stage')!.classList.toggle('service-view',!!source.dataset.service);
    hero.alt = photo.alt;
    hero.width = Number(photo.getAttribute('width'));
    hero.height = Number(photo.getAttribute('height'));
    views.forEach(v=>v.setAttribute('aria-pressed',String(v.dataset.view===name)));
    root!.querySelector('#view-label')!.textContent = source.dataset.label || name+' · Color reference';
  }
  const firstLine = ()=>route.selectedOptions[0].dataset.copy!;
  const colorLine = ()=> color.value==='mixed'
    ? 'Color mix: '+mix.map(c=>c.qty+' '+c.name).join(', ') : 'Preferred color: '+color.value;
  let previousOrder = firstLine(), previousColor = colorLine();
  // A buyer can edit the template or replace it entirely. Reuse only explicit,
  // unambiguous quantities. Never append the old example to a revised mix.
  const preferred = /^(?:Preferred color|Color mix):\s*(.+)$/i;
  const stockPrefix = 'Ready-stock inquiry for '+sku+'. Please quote ';
  function purchase() {
    const text = letter.value.trim();
    const rows = text.split('\n');
    const stock = route.value==='stock';
    const sample = route.value==='sample';
    const header = rows[0];
    const stated = stock && header.startsWith(stockPrefix)
      ? header.slice(stockPrefix.length).match(/^([1-9]\d{0,5}) (?:pieces?|sets?)\b/) : null;
    const line = rows.find(s=>preferred.test(s)) || colorLine();
    const choice = line.match(preferred)?.[1].trim() || '';
    const multi = /^Color mix:/i.test(line);
    let lines = [{name:multi?'':choice,qty:sample?1:Number(stated?.[1]||0)}];
    if (multi && stock) {
      const entries = line===colorLine() && color.value==='mixed' ? mix : choice.split(',').map(entry=>{
        const part = entry.trim().match(/^([1-9]\d{0,5})\s+(.+)$/);
        return {qty:Number(part?.[1]||0),name:part?.[2]||''};
      });
      if (entries.length>=2 && entries.length<=3 && entries.every(e=>e.qty && e.name.length<=110)) {
        lines=entries;
      }
    }
    const total = lines.reduce((sum,l)=>sum+l.qty,0);
    if (lines.length>1 && header===firstLine() && total!==20) {
      rows[0]=header.replace('Please quote 20 ', 'Please quote '+total+' ');
    }
    if (sample && !rows[0].startsWith('Sample request for '+sku+'.')) rows.unshift(firstLine());
    else if (!text.includes(sku)) rows.unshift(firstLine().split('. ')[0]+'.');
    if (!rows.some(s=>preferred.test(s))) rows.splice(1,0,line);
    return {rows,lines,total,sample};
  }
  function outgoing() {
    const {rows,total,sample}=purchase();
    if(location.pathname.startsWith('/products/'))setSamplePrices(root!,sample);
    const request=prices.text(undefined,{base:total,sample});
    if(request && !rows.includes(request)) rows.push(request);
    return rows.filter(Boolean).join('\n');
  }
  function syncLinks() {
    const text = outgoing();
    for(const a of waLinks) {
      const url = new URL(a.href);
      url.searchParams.set('text',text);
      a.href = url.href;
    }
    const trigger = document.querySelector<HTMLElement>('#wa-trigger');
    if(trigger && waLinks.length) trigger.dataset.waUrl = waLinks[0].href;
  }
  function refresh(changeView=true) {
    mixed.disabled = route.value!=='stock';
    if (color.value==='mixed' && mixed.disabled) color.value=lastSingle;
    if (color.value!=='mixed') lastSingle=color.value;
    const many = color.value==='mixed';
    const label = many ? 'Example mix' : color.value;
    root!.querySelector('#picked')!.textContent = label;
    shades.forEach(b=>b.setAttribute('aria-pressed', String(many ? mix.some(c=>c.name===b.dataset.shade) : b.dataset.shade===color.value)));
    if(changeView) view(many?'cover':color.value);
    const lines=letter.value.split('\n');
    if(previousOrder!==firstLine()) {
      if(lines[0].startsWith(previousOrder)) lines[0]=firstLine()+lines[0].slice(previousOrder.length);
      else if(lines[0].startsWith(previousOrder.split('. ')[0]+'.')) lines[0]=firstLine();
      else lines.unshift(firstLine());
    }
    if(previousColor!==colorLine()) {
      const at=lines.findIndex(s=>preferred.test(s));
      if(at>=0) lines[at]=colorLine();
      else lines.splice(1,0,colorLine());
    }
    previousOrder=firstLine();
    previousColor=colorLine();
    letter.value=lines.join('\n');
    status.textContent=sku+' · '+label+' · '+route.selectedOptions[0].textContent;
    const stock = route.value==='stock';
    const labelText=stock?'Check stock & pricing':'Review inquiry';
    root!.querySelector<HTMLAnchorElement>('.actions .solid')!.firstChild!.textContent=labelText+' ';
    root!.querySelector<HTMLAnchorElement>('.dock .solid')!.textContent=labelText+' ↗';
    syncLinks();
  }
  for (const button of [...shades,...views]) button.addEventListener('click',()=>{
    const shade=button.dataset.shade||button.dataset.color;
    if(shade) {color.value=shade;refresh(!button.dataset.view);}
    if(button.dataset.view) view(button.dataset.view);
  });
  root.querySelector('[data-cover]')!.addEventListener('click',()=>view('cover'));
  color.addEventListener('change',()=>refresh());
  route.addEventListener('change',()=>refresh(color.value==='mixed'));
  root.querySelector('[data-price-breaks]')?.addEventListener('input',syncLinks);
  letter.addEventListener('input',syncLinks);
  root.querySelectorAll<HTMLElement>('[data-order]').forEach(a=>a.addEventListener('click',()=>{
    const preset=a.dataset.order==='mix';
    route.value=preset?'stock':a.dataset.order!;
    if(preset) color.value='mixed';
    refresh(preset || color.value==='mixed');
  }));
  root.querySelector('#brief-copy')!.addEventListener('click',async()=>{
    try { await navigator.clipboard.writeText(outgoing());status.textContent='Request copied.'; }
    catch {
      const draft=outgoing();
      if(letter.value!==draft){
        const backup=document.createElement('textarea');
        backup.readOnly=true;backup.value=draft;
        backup.setAttribute('aria-label','Full request to copy');
        letter.after(backup);backup.select();backup.addEventListener('blur',()=>backup.remove(),{once:true});
      }else{letter.focus();letter.select();}
      status.textContent='Select Copy on your device.';
    }
  });
  for (const a of stockLinks) {
    a.href=root.dataset.quote!;
    a.addEventListener('click',()=>{
      const {rows,lines,sample}=purchase();
      const header=rows[0];
      const generated=lines.every(l=>l.qty>0) && header===firstLine();
      // For edited quantities keep the buyer's notes, letting the quote form
      // summarize the structured rows just once (also after editing the form).
      if (!generated && rows[0].startsWith(stockPrefix) && lines[0].qty) {
        const amount=lines.reduce((n,l)=>n+l.qty,0);
        const phrasing=rows[0].slice(stockPrefix.length);
        const count=phrasing.match(/^([1-9]\d{0,5}) (?:pieces?|sets?) total across available colors and sizes\. /);
        if (count && Number(count[1])===amount) rows[0]='Ready-stock inquiry for '+sku+'. '+phrasing.slice(count[0].length);
      }
      if (!generated) {
        const info=lines.length>1?'Color mix: '+lines.map(l=>l.qty+' '+l.name).join(', '):'Preferred color: '+lines[0].name;
        const at=rows.indexOf(info);
        if(at>=0 && rows.some((r,i)=>i!==at && r.includes(sku))) rows.splice(at,1);
      }
      try {
        sessionStorage.setItem('fitclo:set-brief',JSON.stringify({
          sku,at:Date.now(),kind:route.value,lines,message:rows.join('\n'),prices:prices.values(),
          // Let the form rebuild only the untouched generated header from the editable rows.
          generatedHeader:generated?header:''
        }));
        a.href=root!.dataset.quote!;
      } catch {
        a.href=sample?'/inquiry/?sample=1#bulk='+encodeURIComponent(sku):root!.dataset.quote!;
      }
    });
  }
  const dialog=root.querySelector<HTMLDialogElement>('#zoom')!;
  const mount=dialog.querySelector<HTMLElement>('#zoom-img')!;
  root.querySelectorAll<HTMLElement>('[data-zoom]').forEach(button=>button.addEventListener('click',()=>{
    const clone=button.querySelector<HTMLElement>('.frame')!.cloneNode(true) as HTMLElement;
    const img=clone.querySelector('img')!;
    img.removeAttribute('id');
    img.loading='eager';
    img.removeAttribute('srcset');
    img.removeAttribute('sizes');
    if(img.dataset.large)img.src=img.dataset.large;
    const [w,h=1]=clone.style.aspectRatio.split('/').map(Number);
    const service=button.classList.contains('service-view');
    dialog.classList.toggle('service-photo',service);
    const widthByHeight=service?'calc((94dvh - 128px) * '+(w/h)+')':(78*w/h)+'dvh';
    clone.style.width='min(92vw, '+widthByHeight+', '+Math.min(1060,Number(img.getAttribute('width')))+'px)';
    mount.replaceChildren(clone);
    dialog.querySelector('p')!.textContent=img.alt;
    dialog.showModal();
  }));
  dialog.querySelector('button')!.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
  window.addEventListener('pageshow',syncLinks);
  syncLinks();
}
