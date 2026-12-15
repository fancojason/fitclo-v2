const providers = new Map([
  ['chatgpt.com', 'chatgpt'], ['chat.openai.com', 'chatgpt'],
  ['claude.ai', 'claude'], ['gemini.google.com', 'gemini'],
  ['copilot.microsoft.com', 'copilot'], ['perplexity.ai', 'perplexity']
]);

// Explicit campaign attribution takes priority over a potentially older referrer.
export function aiReferral(source = '', referrer = '') {
  if (source) {
    const name = String(source).trim().toLowerCase().replace(/^www\./, '');
    return providers.get(name) || ([...providers.values()].includes(name) ? name : '');
  }
  try {
    const url = new URL(referrer);
    return url.protocol === 'https:' ? providers.get(url.hostname.replace(/^www\./, '')) || '' : '';
  } catch {
    return '';
  }
}
