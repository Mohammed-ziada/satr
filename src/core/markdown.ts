import { Marked } from 'marked';
import DOMPurify from 'dompurify';

const parser = new Marked({ gfm: true, breaks: true, async: false });
/** Every HTML output passes through the sanitizer, including exports. */
export function renderMarkdown(source: string): string {
  return DOMPurify.sanitize(parser.parse(source, { async: false }), {
    USE_PROFILES: { html: true },
  });
}
export function escapeHtml(value: string): string {
  const entities: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  };
  return String(value).replace(/[&<>"']/g, (character) => entities[character]);
}
