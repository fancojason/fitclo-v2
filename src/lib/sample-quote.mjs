// Used by the English sample quote and the submission handler. Never coerce
// postal codes to numbers or apply one country's format to other markets.
export const sampleLogos = Object.freeze({
  none: 'No logo (unbranded)',
  custom: 'Add my logo',
  both: 'Quote with and without my logo separately',
});
export const validDestination = value => value.length <= 100 &&
  /\p{L}/u.test(value) && !/[\x00-\x1f\x7f<>]/.test(value);
export const validPostalCode = value => value.length <= 20 &&
  /^[\p{L}\p{N}]+(?:[ -]+[\p{L}\p{N}]+)*$/u.test(value);
