interface ElementMap {
  '#editor': HTMLTextAreaElement;
  '#fileIn': HTMLInputElement;
  '#backupIn': HTMLInputElement;
  '#fontSel': HTMLSelectElement;
  '#syncChk': HTMLInputElement;
  '#draftSelect': HTMLSelectElement;
  '#draftName': HTMLInputElement;
  '#renameDialog': HTMLDialogElement;
  '#historyDialog': HTMLDialogElement;
  '#deleteDialog': HTMLDialogElement;
}
export function $<K extends keyof ElementMap>(selector: K): ElementMap[K];
export function $(selector: string): HTMLElement;
export function $(selector: string): HTMLElement {
  const element = document.querySelector<HTMLElement>(selector);
  if (!element) throw new Error(`Missing UI element: ${selector}`);
  return element;
}
export function $$(selector: string): NodeListOf<HTMLElement> {
  return document.querySelectorAll<HTMLElement>(selector);
}
export function closest(target: EventTarget | null, selector: string): HTMLElement | null {
  return target instanceof Element ? target.closest<HTMLElement>(selector) : null;
}
