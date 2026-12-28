// The words shown while the next page is on its way. They fit the page that the visitor is opening.
const WORDS: [RegExp, string][] = [
  [/^\/subjects\/[^/]+\/simp-questions\/|^\/simp-questions\//, 'Braintube is getting your SIMP questions…'],
  [/^\/subjects\/[^/]+\/module-\d+\/|^\/notes\//, 'Braintube is getting your notes…'],
  [/^\/subjects\//, 'Braintube is opening your subject…'],
  [/^\/20\d\d\/[^/]+\//, 'Braintube is getting your subjects…'],
  [/^\/20\d\d\//, 'Braintube is getting your branches…'],
  [/^\/calculator\//, 'Braintube is opening the SGPA calculator…'],
  [/^\/updates\//, 'Braintube is getting VTU updates…'],
  [/^\/results\//, 'Braintube is opening the results guide…'],
  [/^\/community\//, 'Braintube is opening the student groups…'],
  [/^\/blog\/|^\/pages\/blog\//, 'Braintube is opening the study tips…'],
  [/^\/contribute\//, 'Braintube is opening the upload page…'],
  [/^\/contact\//, 'Braintube is opening the contact page…'],
  [/^\/$/, 'Braintube is taking you home…']
];
export const waitWords = (path: string) => WORDS.find(([re]) => re.test(path))?.[1] ?? 'Braintube is opening your page…';

let timers: number[] = [];
const box = () => document.querySelector<HTMLElement>('[data-page-wait]');

export function hideWait() {
  timers.forEach(clearTimeout);
  timers = [];
  const b = box();
  if (b) b.dataset.show = 'false';
}

/** Show the words for the page at `url`, but only if it does not open at once. */
export function showWait(url: string) {
  hideWait();
  const b = box();
  if (!b) return;
  timers = [
    window.setTimeout(() => { b.querySelector('span')!.textContent = waitWords(new URL(url, location.href).pathname); b.dataset.show = 'true'; }, 200),
    window.setTimeout(hideWait, 15000) // the visitor stopped the page or lost the connection
  ];
}
