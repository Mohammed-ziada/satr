/* Local documents. No network requests; usable by both the browser and Node tests. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.SatrDrafts = api;
})(typeof globalThis === 'object' ? globalThis : this, function () {
  'use strict';
  const KEY = 'arMd.drafts.v1';
  const LIMIT = 20;
  class StorageError extends Error {
    constructor(message, cause) { super(message); this.name = 'StorageError'; this.cause = cause; }
  }
  const copy = value => JSON.parse(JSON.stringify(value));
  function normalizeSample(raw) {
    const lines = String(raw).replace(/\r\n/g, '\n').split('\n');
    while (lines.length && !lines[0].trim()) lines.shift();
    while (lines.length && !lines.at(-1).trim()) lines.pop();
    const indent = Math.min(...lines.filter(line => line.trim()).map(line => line.match(/^ */)[0].length), 100000);
    return lines.map(line => line.slice(Math.min(indent, line.match(/^ */)[0].length))).join('\n') + '\n';
  }
  function validate(state) {
    const ids = new Set();
    if (!state || state.version !== 1 || !Array.isArray(state.drafts) || !state.drafts.length) throw new Error('Invalid drafts');
    for (const d of state.drafts) {
      if (!d || typeof d.id !== 'string' || !d.id || ids.has(d.id) || typeof d.title !== 'string' || typeof d.text !== 'string' || !Array.isArray(d.history) || !Number.isFinite(d.updatedAt)) throw new Error('Invalid document');
      ids.add(d.id);
      if (d.history.length > LIMIT || d.history.some(v => !v || typeof v.id !== 'string' || typeof v.text !== 'string' || !Number.isFinite(v.at))) throw new Error('Invalid history');
    }
    if (!ids.has(state.activeId)) throw new Error('Invalid active document');
    return state;
  }
  class DraftStore {
    constructor(storage, options = {}) {
      this.storage = storage;
      this.now = options.now || Date.now;
      this.id = options.id || (() => globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`);
      this.defaultName = options.name || 'مسودة';
      this.conflictSuffix = options.conflictSuffix || 'نسخة متزامنة';
      let raw;
      try { raw = storage.getItem(KEY); }
      catch (error) { throw new StorageError('Cannot read browser storage', error); }
      if (raw !== null) this.state = this._parse(raw);
      else {
        let legacy;
        try { legacy = storage.getItem('arMd.text'); }
        catch (error) { throw new StorageError('Cannot read browser storage', error); }
        let text = legacy !== null ? legacy : (options.sample || '');
        // Only known, unchanged old samples may be repaired automatically.
        const knownSample = options.legacySamples?.find(sample => sample.original === text);
        if (knownSample) text = knownSample.normalized;
        const doc = this._new(this.defaultName, text);
        this.state = { version: 1, activeId: doc.id, drafts: [doc] };
        this._commit(this.state, doc.id);
      }
      this.activeId = this.state.activeId;
      this.baselineText = this.active.text;
    }
    _parse(raw) {
      try { return validate(JSON.parse(raw)); }
      catch (error) { throw new StorageError('Browser drafts are damaged; original data was preserved', error); }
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
    _new(title, text = '') {
      const now = this.now();
      return {id:this.id(),title,text,createdAt:now,updatedAt:now,lastCheckpoint:0,history:[]};
    }
    _commit(next, activeId = this.activeId) {
      next.activeId = activeId;
      try { this.storage.setItem(KEY, JSON.stringify(validate(next))); }
      catch (error) { throw new StorageError('Cannot save to browser storage', error); }
      this.state = next;
      this.activeId = activeId;
    }
    get active() { return copy(this.state.drafts.find(d => d.id === this.activeId)); }
    list() { return copy(this.state.drafts); }
    create(title) {
      const next = this._fresh();
      const doc = this._new(String(title || this.defaultName).trim().slice(0, 100));
      while (next.drafts.some(d => d.id === doc.id)) doc.id += '-copy';
      next.drafts.push(doc);
      this._commit(next, doc.id);
      this.baselineText = doc.text;
      return copy(doc);
    }
    select(id) {
      const next = this._fresh();
      if (!next.drafts.some(d => d.id === id)) throw new Error('Unknown draft');
      this._commit(next, id);
      this.baselineText = this.active.text;
      return this.active;
    }
    rename(title) {
      title = String(title).trim().slice(0, 100);
      if (!title) throw new Error('Empty title');
      const next = this._fresh();
      const doc = next.drafts.find(d => d.id === this.activeId);
      if (!doc) throw new Error('Unknown draft');
      doc.title = title;
      this._commit(next);
    }
    remove(id = this.activeId, expected = this.state.drafts.find(d => d.id === id)) {
      const next = this._fresh();
      const doc = next.drafts.find(d => d.id === id);
      if (!doc || !expected || doc.text !== expected.text || doc.updatedAt !== expected.updatedAt || doc.title !== expected.title) {
        const error = new Error('Draft changed in another tab');
        error.code = 'DRAFT_CHANGED';
        throw error;
      }
      next.drafts = next.drafts.filter(d => d.id !== id);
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
    update(text, {checkpoint = false} = {}) {
      text = String(text);
      // Metadata refreshes must not move the editor's last observed text revision.
      const before = {...this.active, text: this.baselineText};
      const next = this._fresh();
      let doc = next.drafts.find(d => d.id === this.activeId);
      if (!doc || (doc.text !== before.text && text !== doc.text)) {
        // Another tab saved a different revision. Preserve both, never last-write-wins.
        doc = {...before,id:this.id(),title:`${before.title} (${this.conflictSuffix})`};
        while (next.drafts.some(d => d.id === doc.id)) doc.id += '-copy';
        next.drafts.push(doc);
      }
      if (doc.text !== text) {
        const now = this.now();
        if (checkpoint || !doc.history.length || now - doc.lastCheckpoint >= 60000) {
          const version = {id:this.id(),text:doc.text,at:doc.updatedAt};
          while (doc.history.some(v => v.id === version.id)) version.id += '-copy';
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
    restore(id) {
      const version = this.active.history.find(v => v.id === id);
      if (!version) throw new Error('Unknown version');
      return this.update(version.text, {checkpoint:true});
    }
  }
  return {DraftStore,normalizeSample,StorageError,KEY};
});
