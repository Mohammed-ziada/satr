export function getPreference(key: string, fallback: string): string;
export function getPreference(key: string, fallback: null): string | null;
export function getPreference(key: string, fallback: string | null): string | null {
  try {
    return localStorage.getItem(`arMd.${key}`) ?? fallback;
  } catch {
    return fallback;
  }
}
export function setPreference(key: string, value: string | number): boolean {
  try {
    localStorage.setItem(`arMd.${key}`, String(value));
    return true;
  } catch {
    return false;
  }
}
export const preferences = { get: getPreference, set: setPreference };
