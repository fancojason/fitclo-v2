// Only /ru/inquiry/. No storage, no tracking requests and no message parsing.
(() => {
  const {codes,details} = JSON.parse(document.getElementById('ru-quote-models').textContent);
  const catalog = new Map(codes.map(code => [code.toUpperCase(),code]));
  const lookup = value => catalog.get(value.trim().toUpperCase()) || '';
  const params = new URLSearchParams(location.search);
  const supplied = params.getAll('style');
  function initialCode() {
    // A bad or ambiguous explicit parameter must never fall back to a referrer.
    if (supplied.length) {
      if (supplied.length !== 1) return '';
      const literal = new URLSearchParams(location.search.replaceAll('+','%2B')).get('style') || '';
      return lookup(supplied[0]) || lookup(literal);
    }
    if (!document.referrer || (location.hash && location.hash !== '#inquiry-form')) return '';
    if (performance.getEntriesByType('navigation')[0]?.type !== 'navigate') return '';
    const from = new URL(document.referrer);
    return from.origin === location.origin ? new Map(details).get(from.pathname) || '' : '';
  }
  const initial = initialCode();

  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('inquiry-form');
    const note = form?.querySelector('textarea[name="message"]');
    if (!note) return;
    // Move only buyer-navigation.js's exact generated placeholder out of the
    // free-text note. Preserve edits, including any restored by the browser.
    if (supplied.length && note.value === 'SKU '+supplied[0]+' \n') note.value = '';
    if (!initial) return;

    const row = document.createElement('div');
    row.className = 'mt-4';
    row.innerHTML = '<label for="ru-model" class="block text-white">Артикул модели</label>'+
      '<div style="display:flex;align-items:center;gap:12px;margin-top:8px">'+
      '<input id="ru-model" list="ru-codes" autocomplete="off" spellcheck="false" maxlength="50" placeholder="Например, 8650" '+
      'style="min-width:0;flex:1;padding:12px 16px;background:#141516;color:#fff;border:1px solid #ffffff30;border-radius:4px;font-size:16px">'+
      '<button type="button" style="color:#e1be73;min-height:44px" aria-label="Убрать модель">Убрать</button></div>'+
      '<datalist id="ru-codes"></datalist><p role="status" style="font-size:14px;margin-top:6px;color:#d0d2d5"></p>';
    const field = row.querySelector('input');
    const clear = row.querySelector('button');
    const status = row.querySelector('[role=status]');
    const list = row.querySelector('datalist');
    for (const code of codes) list.append(new Option(code,code));
    note.parentElement.before(row);
    field.value = initial;
    const label = form.querySelector('label[for="message"]');
    const requiredText = label.textContent;
    const selected = () => lookup(field.value);

    // Only the four shared inquiry controls. Leave dedicated support, advisers,
    // product links and their existing destinations and click listeners alone.
    const chats = new Map();
    for (const link of document.querySelectorAll('a[data-quote-contact], #wa-trigger, .r7-contact a[href^="https://api.whatsapp.com/send?"]')) {
      const url = link.dataset.waUrl || link.href;
      if (url?.startsWith('https://api.whatsapp.com/send?')) chats.set(link,url);
    }
    function refresh() {
      const code = selected();
      const custom = form.querySelector('[name=inquiry_type]:checked')?.value.startsWith('Custom');
      const text = custom
        ? 'Здравствуйте, FITCLO! Хочу заказать модель '+code+' под своим брендом. Подскажите, пожалуйста, цену, минимальный тираж и срок изготовления.'
        : 'Здравствуйте, FITCLO! Подскажите, пожалуйста, оптовую цену и минимальный заказ для модели '+code+'. Какие цвета и размеры есть в наличии?';
      for (const [link,original] of chats) {
        const url = new URL(original);
        if (code) {
          url.searchParams.set('text',text);
          link.dataset.waProductCode = code;
        } else delete link.dataset.waProductCode;
        const draft = code ? url.href : original;
        if (link.id === 'wa-trigger') link.dataset.waUrl = draft;
        else link.href = draft;
      }
      clear.disabled = !field.value;
      clear.style.opacity = field.value ? '1' : '0.55';
      note.required = !code;
      label.textContent = code ? 'Детали заказа (необязательно)' : requiredText;
      status.textContent = code ? 'Артикул будет добавлен в сообщение WhatsApp.' :
        field.value.trim() ? 'Артикул не найден. Проверьте его или уберите модель.' : '';
    }
    function changed() {
      refresh();
      const url = new URL(location.href);
      const code = selected();
      if (code) url.searchParams.set('style',code);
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
      const code = selected();
      if (!code) return;
      e.formData.set('product_code',code);
      if (!note.value.trim()) e.formData.set('message','SKU '+code);
    });
    // The shared header reads the selected option during change. Decorate only
    // that navigation, keeping the menu's cached values usable after Back.
    for (const menu of document.querySelectorAll('header select[data-language-selector]')) {
      menu.addEventListener('change',() => {
        const option = menu.selectedOptions[0];
        const dest = option?.value;
        const code = selected();
        if (!code || !dest?.endsWith('/inquiry/')) return;
        const sku = encodeURIComponent(code);
        option.value = dest+(option.dataset.language==='en' ? '#bulk='+sku : '?style='+sku+'#inquiry-form');
        queueMicrotask(() => { option.value=dest; });
      },true);
    }
    refresh();
  },{once:true});
})();
