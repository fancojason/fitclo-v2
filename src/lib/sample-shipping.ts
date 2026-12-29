import { sampleLogos, validDestination, validPostalCode } from './sample-quote.mjs';

// One destination and one logo decision for the explicitly selected samples.
// Only the dedicated custom inquiry offers a separate branding checklist.
export function sampleShipping(form: HTMLFormElement, destination: HTMLInputElement) {
  const panel = form.querySelector<HTMLFieldSetElement>('[data-sample-quote]')!;
  const slot = panel.querySelector<HTMLElement>('[data-country-slot]')!;
  const label = form.querySelector<HTMLLabelElement>('label[for="destination"]')!;
  const original = {label: label.textContent, placeholder: destination.placeholder, autocomplete: destination.autocomplete};
  const marker = document.createComment('Destination');
  label.before(marker);
  const postal = panel.querySelector<HTMLInputElement>('#sample-postal')!;
  const noCode = panel.querySelector<HTMLInputElement>('[name=no_postal_code]')!;
  const question = panel.querySelector<HTMLElement>('#sample-question')!.firstChild!;
  const hint = panel.querySelector<HTMLElement>('[data-logo-hint]')!;
  const group = form.querySelector<HTMLFieldSetElement>('.fv-brand-row');
  const title = form.querySelector<HTMLElement>('#bulk>h3')!;
  const description = title.nextElementSibling!;
  const message = form.querySelector<HTMLTextAreaElement>('#message')!;
  const normal = {heading:title.textContent, description:description.textContent, placeholder:message.placeholder};
  let sampleOnly = false;
  let active = false;

  function showPurpose(only: boolean, custom: boolean) {
    if(only!==sampleOnly){
      sampleOnly=only;
      title.textContent=only?'Request a sample':normal.heading;
      description.textContent=only?'Choose your color and size. We’ll quote the sample and shipping separately.':normal.description;
    }
    message.placeholder=only?'Anything else we should know about your sample?':
      custom?normal.placeholder:'Share your preferred colors, sizes or delivery date.';
    if(group){
      group.hidden=group.disabled=!custom;
      if(!custom && group.querySelector('input:checked')){
        group.querySelectorAll<HTMLInputElement>('input:checked').forEach(input=>input.checked=false);
        // Let stock.js remove its own generated line, preserving free text.
        group.dispatchEvent(new Event('change'));
      }
    }
  }

  function show(enabled: boolean) {
    if (active === enabled) return;
    active = enabled;
    if (active) slot.append(label,destination);
    else {
      marker.after(label,destination);
      panel.querySelectorAll<HTMLInputElement>('input').forEach(el=>{
        if (el.type==='text') el.value='';
        else el.checked=false;
      });
      postal.setCustomValidity('');
      destination.setCustomValidity('');
    }
    panel.hidden = panel.disabled = !enabled;
    destination.required = enabled;
    destination.autocomplete = enabled ? 'shipping country-name' : original.autocomplete;
    label.textContent = enabled ? 'Ship to country / region *' : original.label;
    destination.placeholder = enabled ? 'e.g. United States' : original.placeholder;
  }

  return (sampleCount: number, only: boolean) => {
    show(sampleCount > 0);
    showPurpose(only, !active && !!form.querySelector('[name=inquiry_type][value^="Custom"]:checked'));
    if (!active) return null;
    question.textContent = sampleCount===1 ? 'Would you like your logo on the sample? ' : 'Would you like your logo on all samples? ';
    const choice = panel.querySelector<HTMLInputElement>('[name=sample_logo]:checked')?.value;
    const logo = choice ? sampleLogos[choice as keyof typeof sampleLogos] : '';
    hint.textContent = choice==='none' ? 'We’ll quote your sample without a logo.' :
      choice==='both' ? 'We’ll quote both options for the same sample quantity.' :
      'We’ll confirm logo costs and timing separately.';
    if (noCode.checked) postal.value = '';
    postal.disabled = noCode.checked;
    postal.required = !noCode.checked;
    postal.placeholder = noCode.checked ? 'Not applicable' : 'e.g. 02108 or SW1A 1AA';
    panel.querySelector<HTMLElement>('[data-postal-star]')!.hidden = noCode.checked;
    const country = destination.value.trim();
    const code = postal.value.trim();
    destination.setCustomValidity(destination.value && !validDestination(country) ? 'Enter a shipping country or region.' : '');
    postal.setCustomValidity(postal.value && !validPostalCode(code) ? 'Use letters, numbers, spaces or hyphens for the postal code.' : '');
    return {logo, country, postcode:noCode.checked?'No postal code':validPostalCode(code)?code:''};
  };
}
