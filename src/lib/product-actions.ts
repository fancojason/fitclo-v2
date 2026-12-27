// Keep the product's alternate actions in sync without touching support or OEM links.
export function productActions(sku: string) {
  const quote = '/inquiry/#bulk=' + encodeURIComponent(sku);
  // The legacy stock script retargets some #product-inquiry shortcuts after DOMContentLoaded.
  const quotes = [...document.querySelectorAll<HTMLAnchorElement>('main a[href], .quote-float')].filter(a =>
    a.getAttribute('href') === quote || (a.matches('.quote-float') && ['/inquiry/', '#product-inquiry'].includes(a.getAttribute('href') || '')));
  for (const link of quotes) if (link.matches('.quote-float')) link.setAttribute('href', quote);
  const matches = (href?: string) => {
    if (!href) return false;
    try {
      const url = new URL(href);
      return ['api.whatsapp.com', 'wa.me'].includes(url.hostname) &&
        !!url.searchParams.get('text')?.includes('(Style: ' + sku + ')');
    } catch { return false; }
  };
  const chats = [...document.querySelectorAll<HTMLAnchorElement>('main a[href]')]
    .filter(a => matches(a.href)).map(a => ({ a, initial: a.href }));
  const trigger = document.getElementById('wa-trigger');
  const initial = trigger?.dataset.waUrl;
  const update = (href: string, message: string) => {
    if (!message) return href;
    const url = new URL(href);
    url.searchParams.set('text', message);
    return url.href;
  };
  function syncChat(message: string) {
    for (const chat of chats) chat.a.href = update(chat.initial, message);
    if (trigger && initial && matches(initial)) trigger.dataset.waUrl = update(initial, message);
  }
  // On narrow screens the fixed button can cover the sample or quantity controls.
  // Keep the fixed route available once the inline order controls scroll out of view.
  const floating = quotes.find(a => a.matches('.quote-float'));
  const controls = document.querySelector<HTMLElement>('[data-set-actions], #brief[data-style-code]');
  if (floating && controls && 'IntersectionObserver' in window) {
    const small = matchMedia('(max-width: 768px)');
    let inView = false;
    const updateVisibility = () => {
      floating.style.visibility = inView && small.matches && document.activeElement !== floating ? 'hidden' : '';
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updateVisibility();
    });
    observer.observe(controls);
    small.addEventListener('change', updateVisibility);
    floating.addEventListener('blur', updateVisibility);
  }
  return { quotes, syncChat };
}
