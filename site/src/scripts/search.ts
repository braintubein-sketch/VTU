// Subject search shared by the header dialog and the home page finder.
// Loads /search.json once (built from the subject lists) and filters it as the user types.

import { showWait } from './waiting';

interface Entry { c: string; n: string; u: string; t: string; h: number; }

let data: Promise<Entry[]> | null = null;
let ready = false; // the subject list has arrived
const load = () => (data ??= fetch('/search.json').then((r) => r.json()).then((d) => { ready = true; return d; }).catch(() => { data = null; return []; }));

const esc = (s: string) => s.replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]!);

function rank(e: Entry, q: string, words: string[]): number {
  const code = e.c.toLowerCase(), name = e.n.toLowerCase();
  if (code === q) return 0;
  if (code.startsWith(q)) return 1;
  if (code.includes(q)) return 2;
  if (words.every((w) => name.includes(w))) return name.startsWith(words[0]) ? 3 : 4;
  return -1;
}

export function attachSearch(input: HTMLInputElement, box: HTMLElement, opts: { emptyHint?: string; limit?: number } = {}) {
  const limit = opts.limit ?? 30;
  let active = 0;
  let items: Entry[] = [];

  const paint = () => {
    box.querySelectorAll<HTMLElement>('.result').forEach((el, i) => el.setAttribute('aria-selected', String(i === active)));
    box.querySelector<HTMLElement>('.result[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  };

  const render = async () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { box.innerHTML = opts.emptyHint ?? ''; items = []; return; }
    if (!ready) box.innerHTML = '<p class="search-hint">Braintube is searching your subject…</p>';
    const all = await load();
    if (q !== input.value.trim().toLowerCase()) return; // the visitor typed on while the list was on its way
    if (!ready) { items = []; box.innerHTML = '<p class="search-hint">Could not get the subject list. Check your internet and try again.</p>'; return; }
    const words = q.split(/\s+/).filter(Boolean);
    items = all
      .map((e) => [e, rank(e, q, words)] as const)
      .filter(([, r]) => r >= 0)
      .sort((a, b) => a[1] - b[1] || b[0].h - a[0].h || a[0].c.localeCompare(b[0].c))
      .slice(0, limit)
      .map(([e]) => e);
    active = 0;
    box.innerHTML = items.length
      ? items.map((e, i) => `<a class="result" role="option" href="${e.u}" aria-selected="${i === 0}">
          <span class="code">${esc(e.c)}</span>
          <span><span>${esc(e.n)}</span><br><small>${esc(e.t)}</small></span>
          ${e.h ? '<span class="badge badge-green">Notes</span>' : '<span></span>'}
        </a>`).join('')
      : `<p class="search-hint">No subject matches “${esc(input.value.trim())}”. Try the subject code printed on your timetable.</p>`;
  };

  input.addEventListener('input', render);
  input.addEventListener('focus', () => load());
  input.addEventListener('keydown', (e) => {
    if (!items.length) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); active = Math.min(active + 1, items.length - 1); paint(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); active = Math.max(active - 1, 0); paint(); }
    else if (e.key === 'Enter') { e.preventDefault(); showWait(items[active].u); location.href = items[active].u; }
  });
}
