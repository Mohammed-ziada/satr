// @vitest-environment jsdom
import { test, expect } from 'vitest';
import { renderMarkdown } from '../../src/core/markdown';

test('renders Arabic headings, lists and tables', () => {
  const html = renderMarkdown('# عنوان\n\n- أول\n- ثان\n\n| أ | ب |\n|---|---|\n| ١ | ٢ |');
  expect(html).toContain('<h1>عنوان</h1>');
  expect(html).toContain('<ul>');
  expect(html).toContain('<table>');
});
test('always sanitizes active HTML and unsafe URLs', () => {
  const html = renderMarkdown(
    '<img src="x" onerror="alert(1)"><script>alert(1)</script><a href="javascript:alert(1)">x</a><iframe src="https://example.com"></iframe>',
  );
  expect(html).not.toMatch(/onerror|<script|javascript:|<iframe/);
  expect(html).toContain('<img src="x">');
});
test('treats code blocks as text and preserves indentation', () => {
  const html = renderMarkdown('```js\nfunction test() {\n  return "<script>";\n}\n```');
  expect(html).toContain('&lt;script&gt;');
  expect(html).toContain('  return');
});
