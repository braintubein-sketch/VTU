// The words shown while the next page is on its way. They fit the page that the visitor is opening.
const WORDS: [RegExp, string][] = [
  [/^\/subjects\/[^/]+\/mcq-questions\//, 'Getting MCQ questions…'],
  [/^\/subjects\/[^/]+\/simp-questions\/|^\/simp-questions\//, 'Getting SIMP questions…'],
  [/^\/subjects\/[^/]+\/lab-manual\//, 'Getting lab manual…'],
  [/^\/subjects\/[^/]+\/module-\d+\/|^\/notes\//, 'Getting notes…'],
  [/^\/subjects\//, 'Opening subject…'],
  [/^\/20\d\d\/[^/]+\//, 'Getting subjects…'],
  [/^\/20\d\d\//, 'Getting branches…'],
  [/^\/calculator\//, 'Opening calculator…'],
  [/^\/updates\//, 'Getting updates…'],
  [/^\/results\//, 'Opening results…'],
  [/^\/community\//, 'Opening groups…'],
  [/^\/blog\/|^\/pages\/blog\//, 'Opening study tips…'],
  [/^\/contribute\//, 'Opening upload page…'],
  [/^\/contact\//, 'Opening contact page…'],
  [/^\/$/, 'Opening home…']
];
export const waitWords = (path: string) => WORDS.find(([re]) => re.test(path))?.[1] ?? 'Opening page…';

let timer = 0;
const box = () => document.querySelector<HTMLElement>('[data-page-wait]');

export function hideWait() {
  clearTimeout(timer);
  const b = box();
  if (b) b.dataset.show = 'false';
}

/** Take the words away a little later, unless a link is pressed before. */
export function hideSoon(ms: number) {
  clearTimeout(timer);
  timer = window.setTimeout(hideWait, ms);
}

/** Show the words for the page at `url` at once. */
export function showWait(url: string) {
  hideWait();
  const b = box();
  if (!b) return;
  b.querySelector('span')!.textContent = waitWords(new URL(url, location.href).pathname);
  b.dataset.show = 'true';
  hideSoon(15000); // the visitor stopped the page or lost the connection
}
