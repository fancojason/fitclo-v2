import { productContacts } from './product-contacts';

// These older set pages have their own on-page form. Keep its normal submission
// and tracking intact. Use only the purchasing fields for the chat draft.
export function connectSetForm(){
  if(!location.pathname.startsWith('/products/')) return;
  const form=document.querySelector<HTMLFormElement>('[data-product-inquiry-form]');
  if(!form) return;
  // The original TZ2557-3 form has no intent selector. Add its English
  // enhancement locally, leaving the shared translated form layout intact.
  const intent=form.querySelector<HTMLTemplateElement>('template[data-set-intent]');
  if(intent) intent.replaceWith(intent.content.cloneNode(true));
  const type=form.querySelector<HTMLSelectElement>('[name=inquiry_type]')!;
  const quantity=form.querySelector<HTMLInputElement>('[name=quantity]')!;
  const actions=document.querySelectorAll<HTMLAnchorElement>('main [data-product-track="click_sample_cta"], main [data-product-track="click_quote_cta"]');
  for(const a of actions){
    a.setAttribute('href','#product-inquiry');
    a.removeAttribute('target');
  }
  const {quotes,chats}=productContacts();
  for(const a of quotes) a.setAttribute('href','#product-inquiry');
  let previous='',sample=false;
  function sync(){
    const one=type.value==='Sample';
    if(one!==sample){
      if(one) previous=quantity.value;
      quantity.value=one?'1 set':previous;
      quantity.readOnly=one;
      sample=one;
    }
    const field=(name:string)=>form!.querySelector<HTMLInputElement|HTMLTextAreaElement>('[name="'+name+'"]')?.value.trim();
    const sku=field('product_code');
    const qty=quantity.value.trim();
    const count=/^\d+$/.test(qty)?qty+(Number(qty)===1?' set':' sets'):qty;
    const title=one?'Sample request for '+sku+'. Please quote 1 sample set and shipping separately.':
      (type.value==='Ready Stock'?'Ready-stock':type.value)+' inquiry for '+sku+'.';
    const lines=[title];
    if(!one && count) lines.push('Quantity: '+count);
    for(const [key,label] of [['colors_sizes','Colors and sizes'],['country','Ship to'],['branding_requirements','Branding'],['message','Notes']]){
      const value=field(key);
      if(value) lines.push(label+': '+value);
    }
    if(!one) lines.push(type.value==='Ready Stock'?'Please confirm stock, pricing and dispatch timing.':'Please confirm the minimum, pricing and lead time.');
    chats(lines.join('\n'));
  }
  for(const a of actions){
    a.addEventListener('click',()=>{
      type.value=a.dataset.productTrack==='click_sample_cta'?'Sample':'Ready Stock';
      sync();
    });
  }
  form.addEventListener('input',sync);
  form.addEventListener('change',sync);
  form.addEventListener('reset',()=>queueMicrotask(()=>{previous='';sample=false;quantity.readOnly=false;sync();}));
  window.addEventListener('pageshow',sync);
  sync();
}

