import { parseFragment } from 'parse5';

export function metadata(html) {
  const head = html.split('</head>', 1)[0];
  const tags = head.match(/<title\b[^>]*>[\s\S]*?<\/title>|<meta\b[^>]*>/gi) ?? [];
  let title = '', description = '';
  for (const node of parseFragment(tags.join('')).childNodes) {
    if (node.tagName === 'title') title = node.childNodes[0]?.value ?? '';
    if (node.tagName === 'meta' && node.attrs.some(a => a.name === 'name' && a.value === 'description')) {
      description = node.attrs.find(a => a.name === 'content')?.value ?? '';
    }
  }
  return [title, description].map(s => s.replace(/\s+/g, ' ').trim());
}
