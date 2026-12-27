// Fetching and filtering VTU notices and results, shared by check.mjs (the website, run by
// GitHub Actions) and tools/wabot/bot.mjs (the WhatsApp channel, run on the owner's PC), so both
// apply exactly the same rules about which notices matter to students.

// WordPress category ids on vtu.ac.in (from /wp-json/wp/v2/categories)
const CAT = { 87: 'Exam', 90: 'Timetable', 106: 'Academic calendar', 89: 'Regulation', 96: 'Placement', 92: 'Circular', 110: 'Circular', 111: 'Sports' };
const EXCLUDE = [84, 100, 95, 85, 102, 91]; // tenders, Ph.D/M.Sc(Engg), workshops/FDPs, affiliation, DPAR, NSS
const SKIP_TITLE = /\b(tenders?|quotations?|e-?procurement|recruitment|faculty|fdp|conference|survey|aishe|post-?doctoral|fellow|fellowship|post of|bba|bca|red ?cross|inaugural|ceremony|live telecast)\b/i;
const PG_ONLY = /\b(m\.?\s?tech|mba|mca|m\.?\s?arch|ph\.?\s?d|m\.?\s?sc|pg (courses?|students|programmes?|programs?))\b/i;
const UG = /\b(ug|b\.?\s?e\b|b\.?\s?tech|b\.?\s?arch|b\.?\s?plan)/i;

export const UA = { 'User-Agent': 'Mozilla/5.0 (compatible; BraintubeUpdates/1.0; +https://braintube.site/updates/)' };

export async function get(url, type = 'text', tries = 3) {
  let last;
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url, { headers: UA, signal: AbortSignal.timeout(30000) });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return type === 'json' ? await r.json() : await r.text();
    } catch (e) {
      last = e;
      await new Promise((res) => setTimeout(res, 3000 * (i + 1)));
    }
  }
  throw new Error(`${url}: ${last?.message ?? last}${last?.cause?.code ? ` (${last.cause.code})` : ''}`);
}

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '–', mdash: '—', hellip: '…', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”' };
export function decode(s) {
  return String(s ?? '')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, n) => ENT[n.toLowerCase()] ?? m)
    .replace(/\s+/g, ' ')
    .trim();
}

export function category(post, title) {
  if (/\bresults?\b|revaluation/i.test(title)) return 'Results';
  if (/time[\s-]?table/i.test(title)) return 'Timetable';
  if (/academic calendar/i.test(title)) return 'Academic calendar';
  for (const c of post.categories ?? []) if (CAT[c] && CAT[c] !== 'Circular') return CAT[c];
  return 'Circular';
}

export function wanted(post, title) {
  if ((post.categories ?? []).some((c) => EXCLUDE.includes(c))) return false;
  if (SKIP_TITLE.test(title)) return false;
  if (!/[a-z]{3}/i.test(title.replace(/[^\x00-\x7f]/g, ''))) return false; // Kannada-only event notices
  if (PG_ONLY.test(title) && !UG.test(title.replace(PG_ONLY, ''))) return false;
  return true;
}

export async function vtuPosts() {
  const url = 'https://vtu.ac.in/wp-json/wp/v2/posts?per_page=40&_fields=id,date,link,title,categories,content'
    + `&categories_exclude=${EXCLUDE.join(',')}`;
  const posts = await get(url, 'json');
  return posts.map((p) => {
    const title = decode(p.title?.rendered);
    const pdf = (p.content?.rendered ?? '').match(/href="(https?:\/\/[^"]+\.pdf)"/i)?.[1] ?? null;
    return { post: p, item: { id: String(p.id), date: p.date, title, link: p.link, pdf, cat: category(p, title) } };
  }).filter(({ post, item }) => item.title && wanted(post, item.title)).map(({ item }) => item);
}

export async function vtuResults() {
  const html = await get('https://results.vtu.ac.in/');
  const text = html.replace(/<!--[\s\S]*?-->/g, ' ').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, '\n');
  const lines = text.split('\n').map(decode).filter(Boolean);
  const at = lines.findIndex((l) => /results updated on/i.test(l));
  const updatedOn = at >= 0 ? lines[at].replace(/.*results updated on\s*:?\s*/i, '').replace(/\.\s*$/, '') : null;
  const exams = (at >= 0 ? lines.slice(at + 1) : lines)
    .filter((l) => /(exam|examination|results?)\b/i.test(l) && /20\d\d/.test(l) && l.length < 140)
        .filter((l, i, a) => a.indexOf(l) === i)
    .slice(0, 15);
  if (!updatedOn && !exams.length) throw new Error('results.vtu.ac.in: page layout not recognised');
  return { updatedOn, exams };
}
