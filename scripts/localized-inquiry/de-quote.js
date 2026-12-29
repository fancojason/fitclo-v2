// /de/inquiry/ only. The catalog selection is independent of the buyer's message.
(() => {
  const styles = JSON.parse(document.getElementById('de-quote-models').textContent);
  const catalog = new Map(styles.map(([code,unit]) => [code.toUpperCase(),{code,unit}]));
  const lookup = value => catalog.get(value.trim().toUpperCase());
  const supplied = new URLSearchParams(location.search).getAll('style');
  if (!supplied.length) return;
  // German links encode + as %2B. Also accept a literal plus in a copied URL,
  // without accepting partial codes or guessing a model from the referrer.
  const literal = new URLSearchParams(location.search.replaceAll('+','%2B')).get('style');
  const initial = supplied.length === 1 && (catalog.get(supplied[0].toUpperCase()) || lookup(literal));

  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('inquiry-form');
    const note = form?.querySelector('textarea[name="message"]');
    const label = form?.querySelector('label[for="message"]');
    if (!note || !label) return;
    // Only remove the exact auto-fill from buyer-navigation.js, never buyer edits.
    if (note.value === 'SKU '+supplied[0]+' \n') note.value = '';
    if (!initial) return;
    const requiredText = label.textContent;
    const wasRequired = note.required;
    const placeholder = note.placeholder;
    const row = document.createElement('div');
    row.className = 'mt-4';
    row.innerHTML = '<div style="display:flex;align-items:baseline;justify-content:space-between;gap:4px 12px;flex-wrap:wrap">'+
      '<label for="de-model">Artikelnummer</label>'+
      '<span id="de-unit" role="status" style="color:#e3c27b;font-size:13px"></span></div>'+
      '<div style="position:relative;margin-top:8px">'+
      '<input id="de-model" list="de-models" autocomplete="off" spellcheck="false" maxlength="50" aria-describedby="de-unit" placeholder="Artikelnummer" '+
      'style="width:100%;background:#141516;border:1px solid #ffffff24;border-radius:4px;padding:11px 48px 11px 16px;color:#fff;font-size:16px">'+
      '<button type="button" aria-label="Artikelnummer entfernen" title="Artikelnummer entfernen" '+
      'style="position:absolute;right:0;top:0;bottom:0;width:44px;color:#d1d1d1;display:grid;place-items:center">'+
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button></div>'+
      '<datalist id="de-models"></datalist>';
    const field = row.querySelector('input');
    const clear = row.querySelector('button');
    const unit = row.querySelector('[role="status"]');
    const list = row.querySelector('datalist');
    for (const [code] of styles) list.append(new Option(code,code));
    row.querySelector('label').className = label.className;
    note.parentElement.before(row);
    field.value = initial.code;
    const selected = () => lookup(field.value);
    const languages = new Map(Array.from(document.querySelectorAll('[data-page-languages] a[hreflang]'),
      link => [link,link.getAttribute('href')]));
    function destination(dest,model) {
      if (!model || !/^\/(?:(?:es|de|nl|pt-br|ru)\/)?inquiry\/$/.test(dest)) return dest;
      const sku = encodeURIComponent(model.code);
      return dest+(dest==='/inquiry/' ? '#bulk='+sku : '?style='+sku+'#inquiry-form');
    }

    // Preserve each entry point's number, source, analytics listener and fallback.
    // Dedicated product, support and consultant links have their own messages.
    const chats = new Map();
    for (const el of document.querySelectorAll('a.whatsapp-card, #wa-trigger, .r7-contact a')) {
      const url = el.dataset.waUrl || el.href;
      if (url?.startsWith('https://api.whatsapp.com/send?')) chats.set(el,url);
    }
    function refresh() {
      const model = selected();
      const custom = form.querySelector('[name="inquiry_type"]:checked')?.value.startsWith('Custom');
      const text = !model ? '' : custom
        ? 'Hallo FITCLO! Ich möchte Modell '+model.code+' für meine Marke anpassen lassen. Welche Optionen gibt es? Wie hoch sind der Preis pro '+model.unit+' und die Mindestbestellmenge? Wie lange dauert die Produktion?'
        : 'Hallo FITCLO! Welche Farben und Größen sind für Modell '+model.code+' ab Lager verfügbar? Bitte nennen Sie mir den Großhandelspreis pro '+model.unit+' und die Mindestbestellmenge.';
      for (const [el,original] of chats) {
        const url = new URL(original);
        if (model) {
          url.searchParams.set('text',text);
          el.dataset.waProductCode = model.code;
        } else delete el.dataset.waProductCode;
        const draft = model ? url.href : original;
        if (el.id === 'wa-trigger') el.dataset.waUrl = draft;
        else el.href = draft;
      }
      clear.style.visibility = field.value ? 'visible' : 'hidden';
      unit.textContent = model ? 'Preis pro '+model.unit : field.value.trim() ? 'Artikelnummer prüfen' : '';
      field.setCustomValidity(!model && field.value.trim() ? 'Bitte wählen Sie eine gültige Artikelnummer oder löschen Sie Ihre Eingabe.' : '');
      note.required = !model && wasRequired;
      label.textContent = model ? 'Ihre Nachricht (optional)' : requiredText;
      note.placeholder = !model ? placeholder : custom
        ? 'Welche Details möchten Sie anpassen lassen?'
        : 'Welche Farben und Größen interessieren Sie?';
      for (const [link,original] of languages) link.setAttribute('href',destination(original,model));
    }
    function changed() {
      refresh();
      const url = new URL(location.href);
      const model = selected();
      if (model) url.searchParams.set('style',model.code);
      else url.searchParams.delete('style');
      if (url.href !== location.href) history.replaceState(history.state,'',url);
    }
    field.addEventListener('input',changed);
    field.addEventListener('change',changed);
    clear.addEventListener('click',() => { field.value=''; changed(); field.focus(); });
    form.addEventListener('change',e => { if (e.target.name === 'inquiry_type') refresh(); });
    form.addEventListener('reset',() => queueMicrotask(changed));
    window.addEventListener('pageshow',e => { if (e.persisted) changed(); });
    form.addEventListener('formdata',e => {
      const model = selected();
      if (!model) return;
      e.formData.set('product_code',model.code);
      if (!note.value.trim()) e.formData.set('message','SKU '+model.code);
    });

    // The shared switcher reads the option during change. Pass only a current
    // catalog code to an actual inquiry page, then restore the cached option.
    for (const menu of document.querySelectorAll('header select[data-language-selector]')) {
      menu.addEventListener('change',() => {
        const option = menu.selectedOptions[0];
        const dest = option?.value;
        const next = destination(dest,selected());
        if (next===dest) return;
        option.value = next;
        queueMicrotask(() => { option.value=dest; });
      },true);
    }
    refresh();
  },{once:true});
})();
