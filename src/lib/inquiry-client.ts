import { aiReferral, attributionForVisit, volumeBands } from './ai-referral.mjs';

const attributionKey = 'fitclo-inquiry-attribution';
let visit: Record<string, string>;

type AnalyticsWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };

export function trackInquiryEvent(eventName: string, parameters: Record<string, string | number> = {}) {
  const language = document.documentElement.lang || 'en';
  const analytics = window as AnalyticsWindow;
  const source = aiReferral(visit?.ai_source);
  const eventParameters = {
    ...(source ? { ai_source: source } : {}),
    language,
    site_language: language,
    page_path: window.location.pathname,
    ...parameters,
  };
  try {
    if (typeof analytics.gtag === 'function') analytics.gtag('event', eventName, eventParameters);
    else (analytics.dataLayer ||= []).push({ event: eventName, ...eventParameters });
  } catch { /* Analytics must never interrupt an inquiry. */ }
}

// Use the actual clicked control and built markup, never a URL parameter or form value.
export function inquiryPlacement(node: HTMLElement) {
  const article = node.closest<HTMLElement>('article[data-wa-product-code]');
  const position = () => {
    if (node.id === 'wa-trigger' || node.closest('.whatsapp-float, .quote-float')) return ['floating', 'FloatingButtons'];
    if (node.closest('header')) return ['header', 'Header'];
    if (node.closest('footer')) return ['footer', 'Footer'];
    if (node.closest('.catalog-product')) return ['product_card', 'CatalogProductCard'];
    if (node.closest('[data-ready-card]')) return ['product_card', 'ReadyStockCatalog'];
    if (article) return ['product_card', 'ProductCard'];
    if (node.closest('[data-home-hero]')) return ['hero', 'HomeHero'];
    if (document.querySelector('[data-inquiry-view-code], .product-detail-page')) return ['product_detail', 'ProductDetail'];
    const section = node.closest('section');
    if (section?.id === 'hero' || section?.querySelector('h1')) return ['hero', 'PageHero'];
    return ['page', 'PageCTA'];
  };
  const [where, component] = position();
  return {
    cta_location: node.dataset.waCtaLocation || where,
    source_component: node.dataset.waSourceComponent || component,
  };
}

// Scope the revised metric to the two English lead forms. Never carry a
// validation history into another form, a fresh visit or a different locale.
let pendingCorrection = new WeakSet<HTMLFormElement>();
function isBuyerForm(form?: HTMLFormElement) {
  return !!form && form.id === 'inquiry-form' && !form.hasAttribute('data-product-inquiry-form') &&
    document.documentElement.lang === 'en' && ['/inquiry/', '/contact/'].includes(window.location.pathname);
}

type FormField = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
function fieldKey(el: FormField) {
  if (el.hasAttribute('data-sku')) return 'style_code';
  if (el.hasAttribute('data-qty')) return 'quantity';
  if (el.hasAttribute('data-other')) return 'price_break';
  if (el.hasAttribute('data-split')) return 'color_size';
  return ['name','email','message','quantity','product_type','inquiry_type','file'].includes(el.name) ? el.name : 'other';
}
function problem(v: ValidityState) {
  if (v.badInput || v.typeMismatch || v.patternMismatch) return 'format';
  if (v.valueMissing) return 'required';
  if (v.rangeUnderflow || v.rangeOverflow) return 'range';
  if (v.stepMismatch) return 'step';
  if (v.tooLong || v.tooShort) return 'length';
  return v.customError ? 'custom' : 'invalid';
}
function recordBuyerValidation(form: HTMLFormElement, target: EventTarget | null) {
  // Native validation fires once per invalid control in form order. Read
  // validity without checkValidity()/FormData, which would fire more events.
  const invalid = Array.from(form.elements).filter((el): el is FormField =>
    (el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement)
    && el.willValidate && !el.validity.valid);
  const first = invalid[0];
  if (!first || first !== target) return;
  const field = fieldKey(first);
  // Use the failing row's catalog option even before its quantity is known.
  const row = first.closest('#quote-lines fieldset');
  const style = (row || form).querySelector<HTMLOptionElement>('select[data-sku] option[data-unit]:checked');
  const fields = new Set(invalid.map(el => el.type === 'radio' ? el.name : el));
  pendingCorrection.add(form);
  trackInquiryEvent('form_validation_error', {
    form_type: 'inquiry', product_code: style?.value || '', field_name: field,
    error_type: problem(first.validity), invalid_field_count: fields.size,
  });
}

export function initInquiryTracking() {
  if (document.documentElement.dataset.inquiryTracking === 'ready') return;
  document.documentElement.dataset.inquiryTracking = 'ready';
  // Explicit opt-in only. Seven legacy product templates already emit their own views.
  const detailCode = document.querySelector<HTMLElement>('[data-inquiry-view-code]')?.dataset.inquiryViewCode;
  if (detailCode) trackInquiryEvent('view_product', { product_code: detailCode, source_component: 'ProductDetail' });
  const url = new URL(window.location.href);
  if (aiReferral(url.searchParams.get('utm_source') || '', document.referrer)) {
    trackInquiryEvent('ai_referral_landing');
  }
  document.addEventListener('click', event => {
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null;
    if (!link || link.origin !== location.origin) return;
    const inline = link.pathname === location.pathname &&
      ['#inquiry', '#inquiry-form', '#product-inquiry', '#quote-form'].includes(link.hash) &&
      document.getElementById(link.hash.slice(1));
    const route = link.pathname.endsWith('/inquiry/') &&
      (link.pathname !== location.pathname || link.hash === '#bulk' || link.hash.startsWith('#bulk='));
    if (!inline && !route) return;
    const card = link.closest<HTMLElement>('article[data-wa-product-code]');
    const placement = inquiryPlacement(link);
    trackInquiryEvent('quote_link_click', {
      product_code: card?.dataset.waProductCode || detailCode || '',
      ...placement,
      // Preserve the established quote breakdown for card clicks.
      cta_location: placement.cta_location === 'product_card' ? 'catalog'
        : placement.cta_location === 'page' ? 'content' : placement.cta_location,
    });
  });
  const startedForms = new WeakSet<HTMLFormElement>();
  const invalidForms = new WeakSet<HTMLFormElement>();
  const findForm = (target: EventTarget | null) =>
    target instanceof Element ? target.closest<HTMLFormElement>('form#inquiry-form, form[data-product-inquiry-form]') : null;
  const formParameters = (form: HTMLFormElement) => ({
    form_type: form.matches('[data-product-inquiry-form]') ? 'product_inquiry' : 'inquiry',
    product_code: String(new FormData(form).get('product_code') || ''),
  });
  const trackStart = (event: Event) => {
    const form = findForm(event.target);
    if (!form || startedForms.has(form)) return;
    startedForms.add(form);
    trackInquiryEvent('form_start', formParameters(form));
  };
  document.addEventListener('focusin', trackStart, true);
  document.addEventListener('input', trackStart, true);
  document.addEventListener('submit', (event) => {
    const form = findForm(event.target);
    if (form) trackInquiryEvent('form_submit_attempt', formParameters(form));
  }, true);
  document.addEventListener('reset', event => {
    const form = findForm(event.target);
    if (form) pendingCorrection.delete(form);
  }, true);
  window.addEventListener?.('pagehide', () => { pendingCorrection = new WeakSet(); });
  document.addEventListener('invalid', (event) => {
    const form = findForm(event.target);
    if (form && isBuyerForm(form)) return recordBuyerValidation(form, event.target);
    if (!form || invalidForms.has(form)) return;
    invalidForms.add(form);
    trackInquiryEvent('form_validation_error', {
      ...formParameters(form),
      field_name: event.target instanceof HTMLInputElement || event.target instanceof HTMLSelectElement || event.target instanceof HTMLTextAreaElement
        ? event.target.name
        : '',
    });
    queueMicrotask(() => invalidForms.delete(form));
  }, true);
  document.addEventListener('click', (event) => {
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="mailto:"]') : null;
    if (!link) return;
    trackInquiryEvent('email_click', {
      cta_location: window.location.pathname === '/inquiry/' ? 'inquiry_page' : link.closest('footer') ? 'footer' : 'page',
    });
  }, true);
}

export function initInquiryAttribution() {
  if (visit) return visit;
  const url = new URL(window.location.href);
  let stored: Record<string, string> = {};
  try { stored = JSON.parse(sessionStorage.getItem(attributionKey) || '{}') || {}; } catch {}
  visit = attributionForVisit(url.href, document.referrer, stored);
  try { sessionStorage.setItem(attributionKey, JSON.stringify(visit)); } catch {}
  return visit;
}

export async function submitInquiry(fields: Record<string, FormDataEntryValue>, form?: HTMLFormElement) {
  const buyerForm = isBuyerForm(form) ? form : null;
  const afterValidation = buyerForm && pendingCorrection.has(buyerForm);
  const language = document.documentElement.lang || 'en';
  const spanish = language.startsWith('es');
  const german = language.startsWith('de');
  const data: Record<string, unknown> = {
    ...fields, ...initInquiryAttribution(), language,
    page_path: window.location.pathname, page_url: window.location.href,
    source_page: document.referrer.startsWith(window.location.origin) ? new URL(document.referrer).pathname : '',
  };
  delete data.file;
  const file = fields.file;
  if (file instanceof File && file.name) {
    if (!file.size || file.size > 10 * 1024 * 1024 || !/\.(png|ai|pdf)$/i.test(file.name)) {
      trackInquiryEvent('form_submit_error', { error_type: 'attachment_validation', product_code: String(fields.product_code || '') });
      throw new Error(spanish ? 'Selecciona un archivo PNG, AI o PDF de hasta 10 MB.' : german ? 'Bitte wählen Sie eine PNG-, AI- oder PDF-Datei bis 10 MB.' : 'Choose a PNG, AI or PDF file up to 10 MB.');
    }
    const content = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result).split(',')[1]);
      reader.onerror = () => reject(new Error(spanish ? 'No se pudo leer el archivo.' : german ? 'Die Datei konnte nicht gelesen werden.' : 'The file could not be read.'));
      reader.readAsDataURL(file);
    });
    data.attachment = { filename: file.name, content };
  }
  let response: Response;
  try {
    response = await fetch('/submit', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data), signal: AbortSignal.timeout(30000),
    });
  } catch (error) {
    trackInquiryEvent('form_submit_error', { error_type: error instanceof DOMException && error.name === 'TimeoutError' ? 'timeout' : 'network', product_code: String(fields.product_code || '') });
    throw error;
  }
  // A confirmed provider acceptance is a lead event, not proof of inbox delivery.
  const result = await response.clone().json().catch(() => null);
  if (response.ok && result?.success && result.id) {
    const bulk = fields.product_type === 'Catalog quote';
    const form_type = bulk ? 'catalog_quote' : fields.product_code ? 'product_inquiry' : 'inquiry';
    const product_code = String(fields.product_code || '').split(', ')[0];
    if (buyerForm) pendingCorrection.delete(buyerForm);
    trackInquiryEvent('generate_lead', {
      ...volumeBands(fields.quantity), form_type, product_code, inquiry_id: result.id,
      ...(buyerForm ? { validation_recovered: afterValidation ? 'yes' : 'no' } : {}),
    });
    // Compatibility event only. Count generate_lead once per accepted id in reporting.
    trackInquiryEvent('quote_form_submit', { form_type, style_code: product_code, source_component: 'InquiryForm' });
  } else {
    trackInquiryEvent('form_submit_error', {
      error_type: response.ok ? 'provider_response' : `http_${response.status}`,
      product_code: String(fields.product_code || ''),
    });
    // The buyer must be able to retry an unconfirmed response with the draft intact.
    if (buyerForm && response.ok && result?.success && !result.id) throw new Error('Unconfirmed submission');
  }
  return response;
}
