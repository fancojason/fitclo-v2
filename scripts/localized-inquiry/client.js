// Only the ES/NL pages opted in by localized-inquiry.mjs load this file.
(() => {
  const es = document.documentElement.lang === 'es';
  const query = new URLSearchParams(location.search);
  const form = document.querySelector('form[data-lq-form]');
  if (!form) {
    // The older ES stock and project forms accept ranges, free text or one explicit sample.
    // Resolve a unit only when the chosen category determines it. Keep mixed lists verbatim.
    const inline = document.querySelector('form#inquiry-form[data-language="es"]');
    inline?.addEventListener('formdata',event=>{
      const data = event.formData;
      const type = data.get('product_type');
      const qty = String(data.get('quantity')||'').trim();
      const set = type==='Yoga Set';
      const single = ['Sport Bras','Leggings','Yoga Top','Gym Shorts','T-shirt'].includes(type);
      if (set || single) {
        const unit = set?'sets':'pcs';
        const range = qty.match(/^(\d+(?:-\d+|\+)?) (?:units|PCS)(, ready-stock styles)?$/);
        if (range && (set || !qty.endsWith(' PCS'))) data.set('quantity',range[1]+' '+unit+(range[2]||''));
        else if (/^[1-9]\d{0,7}$/.test(qty)) data.set('quantity', qty+' '+unit);
      }
    });
    // Only controlled color keys are carried between pages. Never serialize free text in a URL.
    const card = document.querySelector('article[data-wa-product-code="TZ9639-2"]');
    if (!card) return;
    const original = new WeakMap();
    const syncColor = picker => {
      for (const select of document.querySelectorAll('.lq-color')) {
        select.value = picker.value;
        select.title = picker.selectedOptions[0].textContent;
        const area = select.closest('article,dialog');
        for (const link of area.querySelectorAll('a[data-style-quote],.fc5-buy a[href*="whatsapp.com"],a.catalog-chat-button,[data-one-sample]:not([hidden])')) {
          if (!original.has(link)) original.set(link, link.href);
          const url = new URL(original.get(link));
          if (picker.value) {
            if (url.origin === location.origin) url.searchParams.set('color', picker.value);
            else {
              const text = url.searchParams.get('text') || '';
              url.searchParams.set('text',text+' Color de referencia: '+picker.selectedOptions[0].textContent+'.');
            }
          }
          link.href = url.href;
        }
      }
    };
    document.addEventListener('change', e=>{
      if (e.target.matches('.lq-color')) syncColor(e.target);
    });
    // Quick view clones the active card's links, so use the unmodified card as the base.
    document.addEventListener('click', e=>{
      if (!card.contains(e.target) || !e.target.closest('[data-fc5-open]')) return;
      requestAnimationFrame(()=>{
        const dialog = document.querySelector('#fc5-inspect .lq-color');
        if (!dialog) return;
        const sample = dialog.closest('dialog').querySelector('[data-one-sample]');
        if (sample) original.delete(sample);
        for (const link of dialog.closest('dialog').querySelectorAll('.fc5-buy a')) {
          const base = card.querySelector(link.matches('[data-style-quote]') ? 'a[data-style-quote]' : '.fc5-check');
          if (base) original.set(link, original.get(base) || base.href);
        }
        syncColor(card.querySelector('.lq-color'));
      });
    });
    window.addEventListener('pageshow',()=>syncColor(card.querySelector('.lq-color')));
    return;
  }

  const find = selector=>form.querySelector(selector);
  const code = find('#lq-code');
  const catalog = new Map(Array.from(find('#lq-styles').options, o=>[o.value.toUpperCase(),o]));
  const note = find('[name=message]');
  const contact = form.dataset.lqForm === 'contact';
  const fit = find('[data-lq-fit]');
  const stock = find('[data-lq-line=primary]');
  const branded = find('[data-lq-line=extra]');
  const lines = [stock,branded].filter(Boolean);
  const initialLabel = stock.querySelector('label').textContent;
  const model = ()=>catalog.get(code.value.trim().toUpperCase());
  const type = ()=>form.elements.namedItem(contact?'product_type':'inquiry_type').value;
  const both = ()=>type()==='Ready stock + private label';
  const custom = ()=>['Private label','Custom / private label / OEM','OEM/ODM'].includes(type());
  const unitFor = ()=>model()?.dataset.unit || '';
  const policy = find('[data-lq-policy]');
  const defaultPolicy = policy.textContent;
  const quantity = row => {
    const n = row.querySelector('input'), unit = row.querySelector('select').value;
    return n.value && n.validity.valid && unit ? n.value+' '+unit : '';
  };
  const selections = selector=>Array.from(form.querySelectorAll(selector+':checked'),i=>i.value).join(', ');
  const variant = ()=>{
    if (fit.hidden) return '';
    const colors = selections('[data-lq-swatch]'), sizes = selections('[data-lq-size]');
    return [colors && (es?'Colores: ':'Kleuren: ')+colors,sizes && (es?'Tallas: ':'Maten: ')+sizes].filter(Boolean).join(' · ');
  };
  // Preserve the destination and the original draft for general help. Use only catalog
  // codes, fixed options and numeric quantities for the selected model's WhatsApp draft.
  const chats = new Map();
  function updateChat(sku) {
    for (const [link,original] of chats) {
      const url = new URL(original);
      if (sku || both()) {
        const subject = sku ? (es?'el modelo ':'model ')+sku : 'sportkleding';
        const count = row => quantity(row).replace(' pcs',es?' prendas':' stuks').replace(' sets',es?' conjuntos':' sets');
        const brand = selections('.fv-brand-row input');
        const route = both() ? 'Graag twee afzonderlijke prijzen voor '+subject+', met en zonder eigen merk.'
          : custom() ? (es?'Quisiera personalizar '+subject+'. ¿Me confirman el mínimo, el precio y el plazo?':
            'Graag de minimumafname, prijs en levertijd voor '+subject+(type()==='OEM/ODM'?' als referentie voor een eigen ontwerp.':' met mijn eigen merk.'))
          : es?'¿Me confirman disponibilidad y precio al por mayor para '+subject+'?':'Graag de voorraad en groothandelsprijs voor '+subject+'.';
        const amounts = both() ? [count(stock)&&'Zonder eigen merk: '+count(stock),count(branded)&&'Met eigen merk: '+count(branded)].filter(Boolean).join(' · ') : count(stock);
        url.searchParams.set('text',[(es?'Hola FITCLO, ':'Hallo FITCLO, ')+route,amounts,variant(),brand].filter(Boolean).join('\n'));
      }
      if (link.id==='wa-trigger') link.dataset.waUrl=url.href;
      else link.href=url.href;
    }
  }
  let current, lastType;
  const saved = new Map();
  const readAmount = row=>[row.querySelector('input').value,row.querySelector('select').value];
  function restoreAmount(row, id) {
    const [n,unit] = saved.get(id) || ['',''];
    row.querySelector('input').value=n;
    row.querySelector('select').value=unit;
  }
  // A change of buying route must not turn the unbranded quantity into a logo order.
  function changeRoute() {
    const key = both() ? 'compare' : type()==='Private label'?'brand':type()==='OEM/ODM'?'custom':'stock';
    if (!es && lastType && key!==lastType) {
      if (lastType==='compare') {
        saved.set('stock',readAmount(stock)); saved.set('brand',readAmount(branded));
      } else saved.set(lastType,readAmount(stock));
      restoreAmount(stock,key==='compare'?'stock':key);
      if (key==='compare') restoreAmount(branded,'brand');
    }
    lastType=key;
  }
  function refresh() {
    const sku = model()?.value;
    const dual = both();
    const fixed = unitFor();
    const different = !!current && current !== sku;
    current = sku;
    find('[data-lq-clear]').hidden = !code.value;
    find('[data-lq-unknown]').hidden = !code.value.trim() || !!sku;
    if (!contact) {
      note.required = !sku;
      const label = find('label[for=message]');
      label.textContent = label.textContent.replace(/ \*$/,'') + (note.required?' *':'');
      const weekly = find('[data-weekly]')?.parentElement;
      if (weekly) weekly.hidden = !!sku;
    }
    if (different) {
      saved.clear();
      fit.querySelectorAll('input').forEach(input=>input.checked=false);
      for (const row of lines) {
        row.querySelector('input').value='';
        row.querySelector('select').value='';
      }
    }
    changeRoute();
    fit.hidden = sku!==fit.dataset.lqFit;
    stock.querySelector('label').textContent = dual ? 'Zonder eigen merk (optioneel)' : initialLabel;
    if (branded) branded.hidden = !dual;
    for (const row of lines) {
      const qty = row.querySelector('input'), unit = row.querySelector('select');
      if (fixed) unit.value=fixed;
      qty.disabled = row.hidden;
      unit.disabled = row.hidden || !!fixed;
      unit.required = !row.hidden && !!qty.value;
      unit.setCustomValidity(unit.validity.valueMissing ? (es?'Elige conjuntos o prendas.':'Kies sets of stuks.') : '');
      qty.setCustomValidity(qty.validity.patternMismatch && !row.hidden ?
        (es?'Indica una cantidad entera mayor que cero.':'Vul een heel getal groter dan nul in.'):'');
    }
    const hint = dual
      ? 'We geven twee aparte prijzen. Zonder personalisatie geldt een minimum van 20 sets of 20 stuks per model. Het minimum en de levertijd voor uw eigen merk hangen af van de techniek.'
      : type()==='OEM/ODM' ? 'Voor een eigen ontwerp bepalen we de minimumafname en planning per model, stof en uitvoering.'
      : custom() ? (es?'Para marca propia u OEM, confirmamos el mínimo y el plazo según el diseño y la técnica.':'Voor uw logo, waslabels of verpakking bevestigen we de minimumafname en levertijd per techniek.')
      : defaultPolicy;
    if (hint !== policy.textContent) policy.textContent=hint;
    const extra = !sku && code.value.trim() ? code.value.trim().length+20 : 0;
    note.setCustomValidity(note.value.length+extra>5000 ? (es?'Acorta el mensaje a 5000 caracteres.':'Kort uw bericht in tot 5000 tekens.') : '');
    updateChat(sku);
  }
  function clearLink() {
    if (!query.has('style') && !query.has('color')) return;
    const url = new URL(location.href);
    for (const name of ['style','color']) {url.searchParams.delete(name);query.delete(name)}
    history.replaceState(history.state,'',url);
  }
  // Remove only the archived template's auto-inserted text. Buyer notes stay untouched.
  const supplied = query.get('style');
  if (supplied && note.value==='SKU '+supplied+' \n') note.value='';
  const initial = catalog.get(supplied?.trim().toUpperCase());
  if (initial) code.value=initial.value;
  refresh();
  if (!fit.hidden) {
    for (const item of fit.querySelectorAll('[data-lq-swatch]')) {
      if (query.get('color')===item.dataset.lqSwatch) item.checked=true;
    }
  }
  find('[data-lq-clear]').addEventListener('click',()=>{
    code.value=''; clearLink(); refresh(); code.focus();
  });
  form.addEventListener('input',event=>{
    if (event.target===code) clearLink();
    if (event.target===code || event.target===note || event.target.closest('.lq-terms')) refresh();
  });
  document.addEventListener('DOMContentLoaded',()=>{
    for (const link of document.querySelectorAll('#wa-trigger,a.whatsapp-card,a[data-quote-contact]')) {
      const url=link.dataset.waUrl||link.href;
      if (url && /^https:\/\/(?:api\.whatsapp\.com|wa\.me)\//.test(url)) chats.set(link,url);
    }
    updateChat(model()?.value);
  },{once:true});
  form.addEventListener('change',event=>{
    if (event.target.hasAttribute('data-lq-swatch') && query.has('color')) {
      const url=new URL(location.href);
      url.searchParams.delete('color');query.delete('color');
      history.replaceState(history.state,'',url);
    }
    refresh();
  });
  form.addEventListener('reset',()=>queueMicrotask(()=>{ saved.clear(); lastType=undefined; clearLink(); refresh(); }));
  // Use the existing /submit contract. These values are read only when the native form
  // is serialized. Separate price requests must never be added into one order volume.
  form.addEventListener('formdata',event=>{
    const data = event.formData;
    const sku = model()?.value;
    if (sku) data.set('product_code', sku);
    else if (code.value.trim()) data.set('message', [es?'Referencia: '+code.value.trim():'Model: '+code.value.trim(),note.value].join('\n').trim());
    data.set('inquiry_type', type());
    if (!contact) data.set('product_type',type());
    const qty = quantity(stock);
    if (both()) {
      data.set('quantity', 'Ready stock: '+(qty||'Not specified')+' | Private label: '+(quantity(branded)||'Not specified'));
    } else data.set('quantity',qty||'Not specified');
    if (sku===fit.dataset.lqFit && variant()) data.set('colors_sizes',variant());
    const branding = selections('.fv-brand-row input');
    if (branding) data.set('branding_requirements',branding);
  });
  if (!contact) {
    // Preserve the original provider acknowledgement and reference; translate the dynamic text.
    const status=find('#form-status'), button=find('[data-submit-label]');
    const translate = new MutationObserver(()=>{
      const sending = button.textContent==='Sending…';
      const success = button.textContent==='Message sent';
      if (sending || success || button.textContent==='Send message') {
        button.textContent = sending ? (es?'Enviando…':'Bezig met verzenden…') : success ?
          (es?'Solicitud enviada':'Aanvraag verzonden') : (es?'Enviar solicitud':'Versturen');
        if (sending) status.textContent=es?'Enviando tu solicitud…':'Uw aanvraag wordt verzonden…';
        else if (success) status.textContent = status.textContent.replace('Thank you. Your request has been received.',es?'Gracias. Hemos recibido tu solicitud.':'Bedankt. We hebben uw aanvraag ontvangen.').replace('Reference ',es?'Referencia ':'Referentie ');
        else status.textContent = es?'No pudimos confirmar el envío. Inténtalo de nuevo.':'We konden uw aanvraag niet bevestigen. Probeer het opnieuw.';
      }
    });
    translate.observe(button,{childList:true});
  }
})();
