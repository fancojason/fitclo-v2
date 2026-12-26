// Keep the same approved reference color on the catalog, quick view and detail page.
(() => {
  const path='/es/products/tz9639-2/';
  const card=document.querySelector('article[data-wa-product-code="TZ9639-2"]');
  if(!card) return;
  function sync() {
    const picker=card.querySelector('select.lq-color');
    if(!picker) return;
    for(const a of document.querySelectorAll('a[data-sd-link], #fc5-inspect a[href^="'+path+'"]')){
      a.href=path+(picker.value?'?color='+encodeURIComponent(picker.value):'');
    }
  }
  document.addEventListener('change',e=>{if(e.target.matches('.lq-color')) sync()});
  card.addEventListener('click', e=>{if(e.target.closest('[data-fc5-open]'))requestAnimationFrame(sync)});
  window.addEventListener('pageshow',sync);
})();
