// In the English stock flow a sample starts a separate pricing request.
// Clear the comparison widget, never the buyer's message or order lines.
export function setSamplePrices(root: Element, sample: boolean) {
  const prices = root.querySelector<HTMLElement>('[data-price-breaks]');
  if (!prices) return;
  prices.hidden = sample;
  prices.querySelectorAll<HTMLInputElement>('input').forEach(input=>{
    input.disabled = sample;
    if (!sample) return;
    if (input.type === 'checkbox') input.checked = false;
    else input.value = '';
  });
}
