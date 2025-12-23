export function htmlToPlainText(html?: string): string {
  if (!html) return '';

  // Garante execução apenas no browser
  if (typeof window === 'undefined') {
    return html.replace(/<[^>]*>/g, '').trim();
  }

  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');

  return doc.body.textContent?.replace(/\s+/g, ' ').trim() || '';
}
