export function matchesBuyerQuery(words, query) {
  const text = words.toLowerCase();
  return query.toLowerCase().trim().split(/\s+/).every(term =>
    ['minimum', 'minimums', 'moq'].includes(term)
      ? /\b(?:moq|minimums?)\b/.test(text)
      : text.includes(term)
  );
}
