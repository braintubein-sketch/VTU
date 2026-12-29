// In the browser: what the counters (LiveCount, DownloadCount) share.

/** Kept only as long as the tab is open. */
export const keep = (k: string, v?: string) => { try { if (v !== undefined) sessionStorage.setItem(k, v); return sessionStorage.getItem(k); } catch { return null; } };

/** A random number for this visit; it says nothing about the visitor. */
export const visit = keep('live-id') || [...crypto.getRandomValues(new Uint8Array(12))].map((b) => b.toString(16).padStart(2, '0')).join('');
keep('live-id', visit);

/** Robots are not counted. */
export const robot = navigator.webdriver || /bot|crawl|spider|headless|lighthouse|preview/i.test(navigator.userAgent);

const api = document.querySelector<HTMLElement>('[data-live]')?.dataset.api;
export const tellServer = async (path: string, body: object, keepalive = false) => {
  const r = await fetch(`${api}/api/${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: visit, ...body }), keepalive });
  if (!r.ok) throw new Error(`counter: ${r.status}`);
  return r.json();
};
