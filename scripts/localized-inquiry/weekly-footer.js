// This degrades to an ordinary link to the inquiry form without JavaScript.
// The request is authored by FITCLO. Never copy query text or buyer details.
(() => {
  const copy = document.currentScript.dataset;
  document.addEventListener('DOMContentLoaded', () => {
    const note = document.querySelector('form textarea#message[name="message"]');
    const link = document.querySelector('footer[data-weekly-links] [data-fitclo-weekly]');
    if (!note || !link) return;
    const ask = note.form.querySelector('[data-weekly]');
    const request = ask?.dataset.weekly || copy.request;
    if (!request) return;
    const status = document.createElement('p');
    status.className = 'fc-weekly-status';
    status.setAttribute('role','status');
    const heading = document.getElementById('new-arrivals');
    heading.after(status);
    const reflect = () => { status.textContent = note.value.includes(request) ? copy.added : ''; };
    const add = (focus) => {
      let full = false;
      if (!note.value.includes(request)) {
        const next = note.value+(note.value && !note.value.endsWith('\n') ? '\n' : '')+request;
        if (note.maxLength >= 0 && next.length > note.maxLength) {
          full = true;
        } else {
          note.value = next;
          for (const type of ['input','change']) note.dispatchEvent(new Event(type,{bubbles:true}));
        }
      }
      reflect();
      if (full) status.textContent = copy.full;
      if (focus) {
        note.focus({preventScroll:true});
        note.scrollIntoView({block:'center',behavior:'instant'});
        if (full) status.scrollIntoView({block:'center',behavior:'instant'});
      }
    };
    // Never reload an existing quote to add this request.
    link.addEventListener('click', event => {
      if (event.defaultPrevented || event.button!==0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      add(true);
    });
    note.addEventListener('input',reflect);
    note.form.addEventListener('reset',()=>requestAnimationFrame(reflect));
    // stock.js already handles the English URL and the in-form shortcut.
    if (!ask && new URLSearchParams(location.search).get('request')==='weekly') add(false);
    else reflect();
  },{once:true});
})();
