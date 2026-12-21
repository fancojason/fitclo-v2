(() => {
  const menu = document.querySelector('.buyer-menu');
  if (menu) {
    const close = () => { menu.open = false; };
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.open) {
        close();
        menu.querySelector('summary').focus();
      }
    });
    document.addEventListener('click', event => {
      if (!menu.contains(event.target) || event.target.closest('a')) close();
    });
    document.addEventListener('focusin', event => {
      if (!menu.contains(event.target)) close();
    });
  }
  const sku = new URLSearchParams(location.search).get('style');
  if (sku && /^[A-Za-z0-9+._ -]{1,50}$/.test(sku) && location.pathname.endsWith('/inquiry/')) {
    const field = document.querySelector('#inquiry-form textarea[name="message"]');
    if (field && !field.value) field.value = 'SKU '+sku+' \n';
  }
  const controls = document.querySelector('.floating-controls');
  if (!controls) return;
  // Keep the primary buying task and its form clear of floating controls.
  const small = matchMedia('(max-width: 1023px)');
  const visible = new Set();
  // While browsing a grid, its own actions take priority over the floating pair.
  const grids = new Set(Array.from(document.querySelectorAll('article.catalog-product'),
    card => card.closest('li')?.parentElement ?? card.parentElement));
  const update = () => {
    controls.hidden = (small.matches && visible.size > 0) || [...visible].some(el => grids.has(el));
  };
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      update();
    }, {rootMargin:'0px 0px -1px'});
    grids.forEach(grid => observer.observe(grid));
    document.querySelectorAll('[data-home-hero], #inquiry-form, [data-product-inquiry-form], footer, main > section:first-child, [data-product-gallery], .product-detail-page h1, .inquiry-page').forEach(el=>observer.observe(el));
    small.addEventListener('change',update);
  }
})();
