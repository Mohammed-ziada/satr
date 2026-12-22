import ar from '../content/ar.md?raw';
import en from '../content/en.md?raw';
import old from '../content/legacy-samples.json';
import { normalizeSample } from './drafts';
export const SAMPLES = { ar: normalizeSample(ar), en: normalizeSample(en) };
export const legacySamples = [
  { original: old.ar, normalized: SAMPLES.ar },
  { original: old.en, normalized: SAMPLES.en },
];
