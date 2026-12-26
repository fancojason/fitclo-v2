// Only the ES/NL inquiry pages load this script. Stock.js already handles the
// Spanish query string and its existing button. Never submit or persist a draft.
(() => {
  const form=document.querySelector('form[data-lq-form="quote"]');
  const note=form?.querySelector('#message');
  const button=form?.querySelector('[data-arrivals],[data-weekly]');
  const code=form?.querySelector('#lq-code');
  if(!note||!button||!code) return;
  const nl=button.hasAttribute('data-arrivals');
  const request=button.dataset.arrivals||button.dataset.weekly;
  const original=button.textContent;
  const status=document.createElement('p');
  status.className='fc-weekly-status';
  status.setAttribute('role','status');
  note.after(status);

  function reflect(){
    const added=note.value.includes(request);
    button.textContent=added?(nl?'✓ Aan uw bericht toegevoegd':'✓ Solicitud añadida al mensaje'):original;
    status.textContent=added?(nl?'Controleer uw aanvraag en vul uw gegevens in voordat u het bericht verzendt.':'Revisa tu solicitud y completa tus datos antes de enviarla.'):'';
  }
  function append(focus){
    if(!note.value.includes(request)){
      const next=note.value+(note.value&&!note.value.endsWith('\n')?'\n':'')+request;
      if(next.length>(note.maxLength>0?note.maxLength:5000)){
        status.textContent=nl?'Kort uw bericht in om de aanvraag toe te voegen.':'Acorta el mensaje para añadir la solicitud.';
        if(focus) note.focus();
        return;
      }
      note.value=next;
      for(const name of ['input','change']) note.dispatchEvent(new Event(name,{bubbles:true}));
    }
    reflect();
    if(focus) note.focus();
  }

  note.addEventListener('input',reflect);
  form.addEventListener('reset',()=>requestAnimationFrame(reflect));
  if(nl){
    button.addEventListener('click',()=>append(true));
    if(new URLSearchParams(location.search).get('request')==='weekly') append(false);
    const show=()=>{button.parentElement.hidden=!!code.value.trim()};
    code.addEventListener('input',show);
    form.querySelector('[data-lq-clear]')?.addEventListener('click',show);
    form.addEventListener('reset',()=>requestAnimationFrame(show));
    show();
  }
  // Same-page use must retain all selections, notes, attribution and quantities.
  document.querySelectorAll('a[data-fitclo-weekly]').forEach(link=>{
    link.addEventListener('click',e=>{
      if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.altKey||e.shiftKey||e.metaKey)return;
      e.preventDefault();
      append(true);
      note.scrollIntoView({block:'center',behavior:'instant'});
    });
  });
  reflect();
})();
