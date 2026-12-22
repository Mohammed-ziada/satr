export interface DraftVersion {
  id: string;
  text: string;
  at: number;
}
export interface Draft {
  id: string;
  title: string;
  text: string;
  createdAt: number;
  updatedAt: number;
  lastCheckpoint: number;
  history: DraftVersion[];
}
interface DraftState {
  version: 1;
  activeId: string;
  drafts: Draft[];
}
export interface StorageAdapter {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}
export interface DraftOptions {
  sample?: string;
  name?: string;
  now?: () => number;
  id?: () => string;
  conflictSuffix?: string;
  legacySamples?: { original: string; normalized: string }[];
}
export class DraftChangedError extends Error {
  readonly code = 'DRAFT_CHANGED';
}
export const KEY = 'arMd.drafts.v1';
const LIMIT = 20;
export const MAX_BACKUP_BYTES = 10 * 1024 * 1024;
export class BackupError extends Error {
  constructor(readonly code: 'BACKUP_INVALID' | 'BACKUP_TOO_LARGE') {
    super(code);
    this.name = 'BackupError';
  }
}
function checkBackupSize(raw: string): void {
  if (raw.length > MAX_BACKUP_BYTES || new TextEncoder().encode(raw).byteLength > MAX_BACKUP_BYTES)
    throw new BackupError('BACKUP_TOO_LARGE');
}
export class StorageError extends Error {
  constructor(message: string, cause?: unknown) {
    super(message, { cause });
    this.name = 'StorageError';
  }
}
const copy = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T;
export function normalizeSample(raw: string) {
  const lines = String(raw).replace(/\r\n/g, '\n').split('\n');
  while (lines.length && !lines[0].trim()) lines.shift();
  while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
  const indent = Math.min(
    ...lines.filter((line) => line.trim()).map((line) => line.match(/^ */)?.[0].length ?? 0),
    100000,
  );
  return (
    lines
      .map((line) => line.slice(Math.min(indent, line.match(/^ */)?.[0].length ?? 0)))
      .join('\n') + '\n'
  );
}
function record(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
function validDate(value: number): boolean {
  return Number.isFinite(value) && Math.abs(value) <= 8.64e15;
}
function version(value: unknown): value is DraftVersion {
  return (
    record(value) &&
    typeof value.id === 'string' &&
    typeof value.text === 'string' &&
    typeof value.at === 'number' &&
    validDate(value.at)
  );
}
function documentShape(value: unknown): value is Draft {
  return (
    record(value) &&
    typeof value.id === 'string' &&
    !!value.id &&
    typeof value.title === 'string' &&
    typeof value.text === 'string' &&
    typeof value.updatedAt === 'number' &&
    validDate(value.updatedAt) &&
    typeof value.createdAt === 'number' &&
    validDate(value.createdAt) &&
    typeof value.lastCheckpoint === 'number' &&
    validDate(value.lastCheckpoint) &&
    Array.isArray(value.history) &&
    value.history.length <= LIMIT &&
    value.history.every(version)
  );
}
function validate(state: unknown): DraftState {
  if (
    !record(state) ||
    state.version !== 1 ||
    !Array.isArray(state.drafts) ||
    !state.drafts.length ||
    !state.drafts.every(documentShape) ||
    typeof state.activeId !== 'string'
  )
    throw new Error('Invalid drafts');
  const ids = new Set(state.drafts.map((draft) => draft.id));
  if (ids.size !== state.drafts.length || !ids.has(state.activeId))
    throw new Error('Invalid document identities');
  return { version: 1, activeId: state.activeId, drafts: state.drafts };
}
export class DraftStore {
  private state!: DraftState;
  private activeId = '';
  private baselineText = '';
  private readonly now: () => number;
  private readonly id: () => string;
  private readonly defaultName: string;
  private readonly conflictSuffix: string;

  constructor(
    private readonly storage: StorageAdapter,
    options: DraftOptions = {},
  ) {
    this.storage = storage;
    this.now = options.now || Date.now;
    this.id =
      options.id ||
      (() =>
        globalThis.crypto?.randomUUID?.() ||
        `${Date.now()}-${Math.random().toString(36).slice(2)}`);
    this.defaultName = options.name || 'مسودة';
    this.conflictSuffix = options.conflictSuffix || 'نسخة متزامنة';
    let raw;
    try {
      raw = storage.getItem(KEY);
    } catch (error) {
      throw new StorageError('Cannot read browser storage', error);
    }
    if (raw !== null) this.state = this._parse(raw);
    else {
      let legacy;
      try {
        legacy = storage.getItem('arMd.text');
      } catch (error) {
        throw new StorageError('Cannot read browser storage', error);
      }
      let text = legacy !== null ? legacy : options.sample || '';
      // Only known, unchanged old samples may be repaired automatically.
      const knownSample = options.legacySamples?.find((sample) => sample.original === text);
      if (knownSample) text = knownSample.normalized;
      const doc = this._new(this.defaultName, text);
      this.state = { version: 1, activeId: doc.id, drafts: [doc] };
      this._commit(this.state, doc.id);
    }
    this.activeId = this.state.activeId;
    this.baselineText = this.active.text;
  }
  private _parse(raw: string): DraftState {
    try {
      return validate(JSON.parse(raw));
    } catch (error) {
      throw new StorageError('Browser drafts are damaged; original data was preserved', error);
    }
  }
  _fresh() {
    try {
      const raw = this.storage.getItem(KEY);
      return raw === null ? copy(this.state) : this._parse(raw);
    } catch (error) {
      if (error instanceof StorageError) throw error;
      throw new StorageError('Cannot read browser storage', error);
    }
  }
  _new(title: string, text = ''): Draft {
    const now = this.now();
    return {
      id: this.id(),
      title,
      text,
      createdAt: now,
      updatedAt: now,
      lastCheckpoint: 0,
      history: [],
    };
  }
  _commit(next: DraftState, activeId = this.activeId) {
    next.activeId = activeId;
    try {
      this.storage.setItem(KEY, JSON.stringify(validate(next)));
    } catch (error) {
      throw new StorageError('Cannot save to browser storage', error);
    }
    this.state = next;
    this.activeId = activeId;
  }
  get active(): Draft {
    const doc = this.state.drafts.find((d) => d.id === this.activeId);
    if (!doc) throw new Error('Unknown active draft');
    return copy(doc);
  }
  list() {
    return copy(this.state.drafts);
  }
  create(title: string) {
    const next = this._fresh();
    const doc = this._new(
      String(title || this.defaultName)
        .trim()
        .slice(0, 100),
    );
    while (next.drafts.some((d) => d.id === doc.id)) doc.id += '-copy';
    next.drafts.push(doc);
    this._commit(next, doc.id);
    this.baselineText = doc.text;
    return copy(doc);
  }
  select(id: string) {
    const next = this._fresh();
    if (!next.drafts.some((d) => d.id === id)) throw new Error('Unknown draft');
    this._commit(next, id);
    this.baselineText = this.active.text;
    return this.active;
  }
  rename(title: string) {
    title = String(title).trim().slice(0, 100);
    if (!title) throw new Error('Empty title');
    const next = this._fresh();
    const doc = next.drafts.find((d) => d.id === this.activeId);
    if (!doc) throw new Error('Unknown draft');
    doc.title = title;
    this._commit(next);
  }
  remove(id = this.activeId, expected = this.state.drafts.find((d) => d.id === id)) {
    const next = this._fresh();
    const doc = next.drafts.find((d) => d.id === id);
    if (
      !doc ||
      !expected ||
      doc.text !== expected.text ||
      doc.updatedAt !== expected.updatedAt ||
      doc.title !== expected.title
    ) {
      const error = new DraftChangedError('Draft changed in another tab');
      throw error;
    }
    next.drafts = next.drafts.filter((d) => d.id !== id);
    if (!next.drafts.length) {
      const empty = this._new(this.defaultName);
      if (empty.id === id) empty.id += '-new';
      next.drafts.push(empty);
    }
    const activeId = id === this.activeId ? next.drafts[0].id : this.activeId;
    this._commit(next, activeId);
    this.baselineText = this.active.text;
    return this.active;
  }
  update(text: string, { checkpoint = false } = {}) {
    text = String(text);
    // Metadata refreshes must not move the editor's last observed text revision.
    const before = { ...this.active, text: this.baselineText };
    const next = this._fresh();
    let doc = next.drafts.find((d) => d.id === this.activeId);
    if (!doc || (doc.text !== before.text && text !== doc.text)) {
      // Another tab saved a different revision. Preserve both, never last-write-wins.
      doc = { ...before, id: this.id(), title: `${before.title} (${this.conflictSuffix})` };
      const existingIds = new Set(next.drafts.map((d) => d.id));
      while (existingIds.has(doc.id)) doc.id += '-copy';
      next.drafts.push(doc);
    }
    if (doc.text !== text) {
      const now = this.now();
      if (checkpoint || !doc.history.length || now - doc.lastCheckpoint >= 60000) {
        const version = { id: this.id(), text: doc.text, at: doc.updatedAt };
        while (doc.history.some((v) => v.id === version.id)) version.id += '-copy';
        if (doc.history[0]?.text !== doc.text) doc.history.unshift(version);
        doc.history = doc.history.slice(0, LIMIT);
        doc.lastCheckpoint = now;
      }
      doc.text = text;
      doc.updatedAt = now;
    }
    this._commit(next, doc.id);
    this.baselineText = this.active.text;
    return this.active;
  }
  exportBackup(): string {
    const current = this._fresh();
    const raw = JSON.stringify(
      {
        format: 'satr-backup',
        version: 1,
        exportedAt: new Date(this.now()).toISOString(),
        drafts: current.drafts,
      },
      null,
      2,
    );
    checkBackupSize(raw);
    return raw;
  }
  importBackup(raw: string): number {
    checkBackupSize(raw);
    let incoming: DraftState;
    try {
      const value: unknown = JSON.parse(raw);
      if (
        !record(value) ||
        value.format !== 'satr-backup' ||
        value.version !== 1 ||
        !Array.isArray(value.drafts) ||
        !value.drafts.length
      )
        throw new Error('Invalid backup');
      incoming = validate({ version: 1, activeId: value.drafts[0]?.id, drafts: value.drafts });
    } catch (error) {
      throw new BackupError('BACKUP_INVALID');
    }
    const next = this._fresh();
    const ids = new Set(next.drafts.map((draft) => draft.id));
    for (const original of incoming.drafts) {
      let id = this.id();
      while (ids.has(id)) id += '-copy';
      ids.add(id);
      const imported: Draft = {
        id,
        title: original.title,
        text: original.text,
        createdAt: original.createdAt,
        updatedAt: original.updatedAt,
        lastCheckpoint: original.lastCheckpoint,
        history: original.history.map((v, index) => ({
          id: `${id}-version-${index}`,
          text: v.text,
          at: v.at,
        })),
      };
      next.drafts.push(imported);
    }
    // A different tab may have deleted the former active document.
    const activeId = next.drafts.some((draft) => draft.id === this.activeId)
      ? this.activeId
      : next.activeId;
    this._commit(next, activeId);
    return incoming.drafts.length;
  }
  restore(id: string) {
    const version = this.active.history.find((v) => v.id === id);
    if (!version) throw new Error('Unknown version');
    return this.update(version.text, { checkpoint: true });
  }
}
