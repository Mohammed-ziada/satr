import { readFile } from 'node:fs/promises';
import { expect, test, type Download, type Page } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    if (!localStorage.getItem('arMd.lang')) localStorage.setItem('arMd.lang', 'en');
  });
});

async function fileAction(page: Page, action: string) {
  await page.locator('#fileBtn').click();
  await page.locator(`[data-act="${action}"]`).click();
}

async function downloadedText(download: Download) {
  const path = await download.path();
  expect(path).not.toBeNull();
  return readFile(path!, 'utf8');
}

async function rename(page: Page, name: string) {
  await page.getByRole('button', { name: 'Rename', exact: true }).click();
  await page.getByLabel('Draft name', { exact: true }).fill(name);
  await page.getByRole('button', { name: 'Save name', exact: true }).click();
  await expect(page.locator('#renameDialog')).not.toBeVisible();
}

for (const legacyText of ['# نص قديم\n\nCustom legacy text **kept**.', '']) {
  test(`migrates ${legacyText ? 'custom' : 'empty'} legacy text without replacing it`, async ({
    page,
  }) => {
    await page.addInitScript((text) => localStorage.setItem('arMd.text', text), legacyText);
    await page.goto('./');
    await expect(page.locator('#editor')).toHaveValue(legacyText);
    await page.reload();
    await expect(page.locator('#editor')).toHaveValue(legacyText);
    await expect
      .poll(() =>
        page.evaluate(() => {
          const state = JSON.parse(localStorage.getItem('arMd.drafts.v1') ?? '{}') as {
            drafts?: { text: string }[];
          };
          return state.drafts?.[0]?.text;
        }),
      )
      .toBe(legacyText);
  });
}

test('creates, renames, quickly switches and reloads independent drafts', async ({ page }) => {
  await page.goto('./');
  const editor = page.locator('#editor');
  await rename(page, 'First E2E draft');
  await editor.fill('First unsaved edit العربية');
  await page.getByRole('button', { name: '+ New', exact: true }).click();
  await expect(editor).toHaveValue('');
  await rename(page, 'Second E2E draft');
  await editor.fill('Second unsaved edit');
  await page.locator('#draftSelect').selectOption({ label: 'First E2E draft' });
  await expect(editor).toHaveValue('First unsaved edit العربية');
  await page.locator('#draftSelect').selectOption({ label: 'Second E2E draft' });
  await expect(editor).toHaveValue('Second unsaved edit');
  await page.reload();
  await expect(editor).toHaveValue('Second unsaved edit');
  await expect(page.locator('#draftSelect option')).toHaveCount(2);
});

test('cancels and confirms deletion of a newly created test draft', async ({ page }) => {
  await page.goto('./');
  const initialText = await page.locator('#editor').inputValue();
  await page.getByRole('button', { name: '+ New', exact: true }).click();
  await rename(page, 'Disposable E2E draft');
  await page.locator('#editor').fill('Only delete this test draft');
  await page.locator('#deleteDraft').click();
  await expect(page.locator('#deleteDialog')).toBeVisible();
  await expect(page.locator('#deleteDraftName')).toHaveText('Disposable E2E draft');
  await page.locator('#cancelDelete').click();
  await expect(page.locator('#editor')).toHaveValue('Only delete this test draft');
  await expect(page.locator('#draftSelect option')).toHaveCount(2);
  await page.locator('#deleteDraft').click();
  await page.locator('#confirmDelete').click();
  await expect(page.locator('#deleteDialog')).not.toBeVisible();
  await expect(page.locator('#draftSelect option')).toHaveCount(1);
  await expect(page.locator('#editor')).toHaveValue(initialText);
  await page.reload();
  await expect(page.locator('#draftSelect option')).toHaveCount(1);
});

test('restores the full text from history after clearing the editor', async ({ page }) => {
  await page.goto('./');
  const text = '# Restore me\n\nنسخة مهمة\n\n- one\n- two';
  await page.locator('#editor').fill(text);
  page.once('dialog', (dialog) => dialog.accept());
  await fileAction(page, 'clear');
  await expect(page.locator('#editor')).toHaveValue('');
  await page.getByRole('button', { name: 'History', exact: true }).click();
  const version = page
    .locator('.history-item')
    .filter({ has: page.locator('pre', { hasText: text }) });
  await version.getByRole('button', { name: 'Restore this version' }).click();
  await expect(page.locator('#editor')).toHaveValue(text);
  await page.reload();
  await expect(page.locator('#editor')).toHaveValue(text);
});

test('renders Markdown while removing executable HTML and unsafe URLs', async ({ page }) => {
  await page.goto('./');
  await page
    .locator('#editor')
    .fill(
      '# Safe heading\n\n**safe bold**\n\n<script>window.__satrXss = true</script>\n<img src="x" onerror="window.__satrXss = true">\n<a href="javascript:alert(1)">Unsafe link</a>',
    );
  await expect(page.locator('#md h1')).toHaveText('Safe heading');
  await expect(page.locator('#md strong')).toHaveText('safe bold');
  await expect(
    page.locator('#md script, #md [onerror], #md [onclick], #md [href^="javascript:"]'),
  ).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => Reflect.get(window, '__satrXss'))).toBeUndefined();
});

for (const format of ['md', 'html'] as const) {
  test(`downloads a usable ${format} export`, async ({ page }) => {
    await page.goto('./');
    const text = '# Export E2E\n\nمرحبا **world**';
    await page.locator('#editor').fill(text);
    await expect(page.locator('#md strong')).toHaveText(['world']);
    const pending = page.waitForEvent('download');
    await fileAction(page, format === 'md' ? 'dlMd' : 'dlHtml');
    const download = await pending;
    expect(download.suggestedFilename()).toBe(`Export E2E.${format}`);
    const content = await downloadedText(download);
    if (format === 'md') expect(content).toBe(text);
    else {
      expect(content).toContain('<!DOCTYPE html>');
      expect(content).toContain('<strong>world</strong>');
      expect(content).toContain('مرحبا');
      expect(content).toContain('<style>');
    }
  });
}

test('backup export and import append drafts with their recovery history', async ({ page }) => {
  await page.goto('./');
  await rename(page, 'Backup E2E draft');
  await page.locator('#editor').fill('Recover this backup version');
  page.once('dialog', (dialog) => dialog.accept());
  await fileAction(page, 'clear');
  await page.locator('#editor').fill('Current backup text');
  const pending = page.waitForEvent('download');
  await fileAction(page, 'backupExport');
  const download = await pending;
  const backup = await downloadedText(download);
  const parsed = JSON.parse(backup) as {
    format: string;
    drafts: { text: string; history: { text: string }[] }[];
  };
  expect(parsed.format).toBe('satr-backup');
  expect(parsed.drafts[0]?.text).toBe('Current backup text');
  expect(
    parsed.drafts[0]?.history.some((version) => version.text === 'Recover this backup version'),
  ).toBe(true);
  await page.getByRole('button', { name: '+ New', exact: true }).click();
  await rename(page, 'Keep existing E2E draft');
  await page.locator('#editor').fill('Existing content stays');
  await page.locator('#backupIn').setInputFiles({
    name: 'satr-backup.json',
    mimeType: 'application/json',
    buffer: Buffer.from(backup),
  });
  await expect(page.locator('#draftSelect option')).toHaveCount(3);
  await expect(page.locator('#editor')).toHaveValue('Existing content stays');
  const importedId = await page.locator('#draftSelect option').last().getAttribute('value');
  await page.locator('#draftSelect').selectOption(importedId!);
  await expect(page.locator('#editor')).toHaveValue('Current backup text');
  await page.getByRole('button', { name: 'History', exact: true }).click();
  await page
    .locator('.history-item')
    .filter({ hasText: 'Recover this backup version' })
    .getByRole('button', { name: 'Restore this version' })
    .click();
  await expect(page.locator('#editor')).toHaveValue('Recover this backup version');
});

test('mobile tools, language and theme controls persist without horizontal overflow', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  const root = page.locator('html');
  await expect(root).toHaveAttribute('lang', 'en');
  await page.locator('#editor').fill('Custom text remains عند تبديل اللغة');
  await page.getByRole('button', { name: 'More tools', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Fewer tools', exact: true })).toHaveAttribute(
    'aria-expanded',
    'true',
  );
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    .toBe(true);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'More tools', exact: true })).toHaveAttribute(
    'aria-expanded',
    'false',
  );
  await page.locator('#themeBtn').click();
  await expect(root).toHaveAttribute('data-theme', 'dark');
  await page.locator('#langBtn').click();
  await expect(root).toHaveAttribute('lang', 'ar');
  await expect(root).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('#editor')).toHaveValue('Custom text remains عند تبديل اللغة');
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    .toBe(true);
  await page.reload();
  await expect(root).toHaveAttribute('lang', 'ar');
  await expect(root).toHaveAttribute('data-theme', 'dark');
  await page.locator('#langBtn').click();
  await page.locator('#themeBtn').click();
  await expect(root).toHaveAttribute('lang', 'en');
  await expect(root).toHaveAttribute('dir', 'ltr');
  await expect(root).toHaveAttribute('data-theme', 'light');
});
