import { test, expect } from 'vitest';
import {
  DraftStore,
  KEY,
  StorageError,
  BackupError,
  MAX_BACKUP_BYTES,
} from '../../src/core/drafts';
import type { StorageAdapter } from '../../src/core/drafts';
function memory(seed: Record<string, string> = {}): StorageAdapter {
  const data = new Map(Object.entries(seed));
  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => {
      data.set(key, value);
    },
  };
}
function store(storage = memory()) {
  return new DraftStore(storage, { sample: '# سطر' });
}

test('complete backup roundtrip appends independent drafts with history', () => {
  const source = store();
  source.update('first');
  source.update('latest', { checkpoint: true });
  source.rename('مذكراتي');
  source.create('second');
  source.update('نص ثان');
  const backup = source.exportBackup();
  const target = store();
  const old = target.active;
  const imported = target.importBackup(backup);
  expect(imported).toBe(2);
  expect(target.list()).toHaveLength(3);
  expect(target.active).toEqual(old);
  const copy = target.list().find((d) => d.title === 'مذكراتي')!;
  expect(copy.text).toBe('latest');
  expect(copy.history.map((v) => v.text)).toContain('first');
  expect(
    target
      .list()
      .map((d) => d.id)
      .every((id, index, ids) => ids.indexOf(id) === index),
  ).toBe(true);
});
test('repeated imports preserve existing drafts and generate distinct identities', () => {
  const source = store();
  const backup = source.exportBackup();
  const target = store();
  target.importBackup(backup);
  target.importBackup(backup);
  expect(target.list()).toHaveLength(3);
  expect(new Set(target.list().map((d) => d.id)).size).toBe(3);
});
test.each([
  'not json',
  '{}',
  '{"format":"other","version":1,"drafts":[]}',
  '{"format":"satr-backup","version":99,"drafts":[]}',
])('rejects invalid backup without changing stored text: %s', (raw) => {
  const storage = memory();
  const target = store(storage);
  const before = storage.getItem(KEY);
  expect(() => target.importBackup(raw)).toThrow(BackupError);
  expect(storage.getItem(KEY)).toBe(before);
});
test('rejects malformed documents and unsafe history shapes atomically', () => {
  const source = store();
  const raw = JSON.parse(source.exportBackup());
  raw.drafts.push({ ...raw.drafts[0], id: 'bad', history: [{ id: 'v', text: 42, at: 0 }] });
  const storage = memory();
  const target = store(storage);
  const before = storage.getItem(KEY);
  expect(() => target.importBackup(JSON.stringify(raw))).toThrow(BackupError);
  expect(storage.getItem(KEY)).toBe(before);
});
test('import persistence failure leaves existing drafts intact', () => {
  const source = store();
  const storage = memory();
  const target = store(storage);
  const before = target.list();
  storage.setItem = () => {
    throw new Error('quota');
  };
  expect(() => target.importBackup(source.exportBackup())).toThrow(StorageError);
  expect(target.list()).toEqual(before);
});
test('oversized imports are rejected before writing', () => {
  const storage = memory();
  const target = store(storage);
  const before = storage.getItem(KEY);
  expect(() => target.importBackup(' '.repeat(MAX_BACKUP_BYTES + 1))).toThrow(BackupError);
  expect(storage.getItem(KEY)).toBe(before);
});
test('export includes a fresh revision written by a second tab', () => {
  const storage = memory();
  const a = store(storage);
  const b = store(storage);
  a.update('new revision');
  const backup = JSON.parse(b.exportBackup());
  expect(backup.drafts[0].text).toBe('new revision');
});

test('rejects timestamps outside the JavaScript Date range without writing', () => {
  const source = store();
  const raw = JSON.parse(source.exportBackup());
  raw.drafts[0].updatedAt = 1e20;
  const storage = memory();
  const target = store(storage);
  const before = storage.getItem(KEY);
  expect(() => target.importBackup(JSON.stringify(raw))).toThrow(BackupError);
  expect(storage.getItem(KEY)).toBe(before);
});
