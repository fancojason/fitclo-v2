// Astro may bundle both headers on a single page. Use one module and bind
// once per select, even if a second entry point loads the module again.
// Read the destination after the inquiry form's capture-phase SKU handler.
const menus = document.querySelectorAll<HTMLSelectElement>('select[data-language-selector]');
for (const menu of menus) {
  if (menu.dataset.languageBound) continue;
  menu.dataset.languageBound = 'true';
  menu.addEventListener('change', () => {
    const option = menu.selectedOptions[0];
    if (!option?.value) return;
    const target = option.value;
    const parameters = {
      from_language: document.documentElement.lang || 'en',
      to_language: option.dataset.language || option.textContent?.trim().toLowerCase() || 'en',
      page_path: location.pathname,
    };
    const analytics = window as Window & {
      gtag?: (...args: unknown[]) => void;
      dataLayer?: Array<Record<string, string>>;
    };
    try {
      if (typeof analytics.gtag === 'function') analytics.gtag('event', 'language_switch', parameters);
      else analytics.dataLayer?.push({event:'language_switch', ...parameters});
    } finally {
      window.location.assign(target);
    }
  });
}
export {};
