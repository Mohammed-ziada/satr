import { test } from 'vitest';
import * as draftsApi from '../../src/core/drafts';
import fs from 'node:fs';
import assert from 'node:assert/strict';
function api() {
  return draftsApi;
}
function memory(seed: Record<string, string> = {}) {
  const data = new Map(Object.entries(seed));
  return {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => data.set(k, String(v)),
    data,
  };
}
function setup(seed: Record<string, string> = {}) {
  const { DraftStore } = api();
  let tick = 100000;
  const storage = memory(seed);
  const store = new DraftStore(storage, {
    sample: '# Sample',
    name: 'مسودة',
    now: () => tick,
    id: (() => {
      let n = 0;
      return () => `doc-${++n}`;
    })(),
  });
  return { store, storage, advance: (n: number) => (tick += n) };
}
test('migrates existing text exactly, including empty documents', () => {
  for (const text of ['نصي الخاص\n  كود', '']) {
    const { store, storage } = setup({ 'arMd.text': text });
    assert.equal(store.active.text, text);
    assert.equal(storage.getItem('arMd.text'), text);
  }
});
test('uses sample only when no prior text exists', () => {
  assert.equal(setup().store.active.text, '# Sample');
});
test('creates independent drafts and persists selection and names', () => {
  const { store, storage } = setup();
  const first = store.active.id;
  store.update('أول');
  const second = store.create('ثاني');
  assert.equal(store.active.text, '');
  store.update('نص ثاني');
  store.select(first);
  assert.equal(store.active.text, 'أول');
  store.rename('عنوان <b>');
  const fresh = new (api().DraftStore)(storage, { sample: 'x' });
  assert.equal(fresh.active.title, 'عنوان <b>');
  fresh.select(second.id);
  assert.equal(fresh.active.text, 'نص ثاني');
});
test('unchanged content makes no duplicate history', () => {
  const { store } = setup();
  store.update('جديد');
  const n = store.active.history.length;
  store.update('جديد');
  assert.equal(store.active.history.length, n);
});
test('typing checkpoints are spaced, forced destructive changes preserve latest content', () => {
  const { store, advance } = setup();
  store.update('one');
  store.update('two');
  assert.equal(store.active.history.length, 1);
  advance(61000);
  store.update('three');
  assert.equal(store.active.history[0].text, 'two');
  store.update('', { checkpoint: true });
  assert.equal(store.active.history[0].text, 'three');
});
test('restore preserves the current text and snapshots are bounded', () => {
  const { store } = setup();
  store.update('one');
  store.update('two', { checkpoint: true });
  const version = store.active.history[0].id;
  store.restore(version);
  assert.equal(store.active.text, 'one');
  assert.equal(store.active.history[0].text, 'two');
  for (let n = 0; n < 30; n++) store.update(String(n), { checkpoint: true });
  assert.equal(store.active.history.length, 20);
});
test('invalid target and empty names do not destroy data', () => {
  const { store } = setup();
  assert.throws(() => store.select('missing'));
  assert.throws(() => store.rename('  '));
  assert.equal(store.active.text, '# Sample');
});
test('corrupt persisted data is never silently overwritten', () => {
  const { DraftStore, KEY } = api();
  const storage = memory({ [KEY]: '{bad' });
  assert.throws(() => new DraftStore(storage, { sample: 'x' }));
  assert.equal(storage.getItem(KEY), '{bad');
});
test('quota failures retain committed state and surface an error', () => {
  const { store, storage } = setup();
  const before = store.active.text;
  storage.setItem = () => {
    throw new Error('QuotaExceededError');
  };
  assert.throws(() => store.update('unsaved'), /save|storage|حفظ/i);
  assert.equal(store.active.text, before);
});
test('concurrent edits to the same draft preserve both versions as separate drafts', () => {
  const { store: a, storage } = setup();
  const b = new (api().DraftStore)(storage, { sample: 'x', id: () => 'conflict-copy' });
  a.update('tab A');
  b.update('tab B');
  assert.equal(b.active.text, 'tab B');
  assert.ok(b.list().some((d) => d.text === 'tab A'));
});
test('stale tab changing another draft does not overwrite newer drafts', () => {
  const { store: a, storage } = setup();
  const b = new (api().DraftStore)(storage, { sample: 'x' });
  a.create('new');
  b.update('from B');
  assert.equal(b.list().length, 2);
});
test('sample normalization fixes outer indentation and preserves code indentation', () => {
  const raw =
    '\n      # عنوان\n\n      - عنصر\n\n      ```js\n      function x() {\n        return 1;\n      }\n      ```\n    ';
  const expected = '# عنوان\n\n- عنصر\n\n```js\nfunction x() {\n  return 1;\n}\n```\n';
  assert.equal(api().normalizeSample(raw), expected);
});
test('repairs only recognized old samples during migration', () => {
  const { DraftStore } = api();
  const raw = '# Title\n\n      - item\n';
  const storage = memory({ 'arMd.text': raw });
  const store = new DraftStore(storage, {
    sample: 'new',
    legacySamples: [{ original: raw, normalized: '# Title\n\n- item\n' }],
  });
  assert.equal(store.active.text, '# Title\n\n- item\n');
  assert.equal(setup({ 'arMd.text': '  my indentation' }).store.active.text, '  my indentation');
});
test('actual Arabic and English samples retain headings, tables and code indentation', () => {
  for (const lang of ['ar', 'en']) {
    const raw = fs.readFileSync(new URL(`../../src/content/${lang}.md`, import.meta.url), 'utf8');
    const text = api().normalizeSample(raw);
    assert.ok(text.startsWith('# '));
    assert.match(text, /\n## /);
    assert.match(text, /\n- /);
    assert.match(text, /\n\|/);
    assert.match(text, /\nfunction greet\(name\) \{\n {2}return /);
    assert.doesNotMatch(text, /\n {6}## /);
  }
});
test("renaming from a stale tab does not erase another tab's newer text on its next save", () => {
  const { store: a, storage } = setup({ 'arMd.text': 'old' });
  const b = new (api().DraftStore)(storage, { sample: 'x' });
  a.update('new work in A');
  b.rename('renamed in B');
  b.update('old');
  assert.ok(b.list().some((d) => d.text === 'new work in A'));
  assert.equal(b.active.text, 'old');
});
test('deleting a draft removes its text and history and selects a remaining draft', () => {
  const { store, storage } = setup();
  const first = store.active.id;
  store.update('keep');
  const second = store.create('delete me');
  store.update('remove');
  store.remove(second.id);
  assert.equal(store.active.id, first);
  assert.equal(store.active.text, 'keep');
  assert.equal(store.list().length, 1);
  assert.ok(!storage.getItem(api().KEY)!.includes('delete me'));
});
test('deleting the last draft starts a fresh empty document and does not reimport legacy text', () => {
  const { store, storage } = setup({ 'arMd.text': 'old legacy' });
  const id = store.active.id;
  store.remove(id);
  assert.notEqual(store.active.id, id);
  assert.equal(store.active.text, '');
  assert.deepEqual(store.active.history, []);
  const fresh = new (api().DraftStore)(storage, { sample: 'sample' });
  assert.equal(fresh.active.text, '');
});
test('failed deletion leaves every document intact', () => {
  const { store, storage } = setup();
  const before = store.list();
  storage.setItem = () => {
    throw new Error('quota');
  };
  assert.throws(() => store.remove(store.active.id), api().StorageError);
  assert.deepEqual(store.list(), before);
});
test('a stale delete cannot discard a revision saved by another tab', () => {
  const { store: a, storage } = setup();
  const b = new (api().DraftStore)(storage, { sample: 'x' });
  a.update('new from A');
  assert.throws(() => b.remove(b.active.id), /changed/i);
  assert.ok(new (api().DraftStore)(storage).list().some((d) => d.text === 'new from A'));
});
test('typing in a tab whose draft was deleted preserves those edits as a new copy', () => {
  const { store: a, storage } = setup();
  const b = new (api().DraftStore)(storage, { sample: 'x' });
  const removed = a.active.id;
  a.remove(removed);
  b.update('unsaved work in tab B');
  assert.notEqual(b.active.id, removed);
  assert.equal(b.active.text, 'unsaved work in tab B');
  assert.equal(b.list().length, 2);
});
