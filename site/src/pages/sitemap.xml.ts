// sitemap.xml with only the pages worth indexing (subjects need notes or a syllabus).
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../config';
import { SCHEMES, branches, semestersFor, subjectIndex, subjectUrl, syllabus, semUrl, branchUrl, subjectsFor } from '../lib/catalog';
import { getAllNotes, noteUrl } from '../lib/notes';

export const GET: APIRoute = async () => {
  const notes = await getAllNotes();
  const urls: string[] = ['/', '/notes/', '/simp-questions/', '/subjects/', ...(SITE.projectsPage ? ['/projects/'] : []), '/calculator/', '/updates/', '/results/', '/community/', '/blog/', '/about/', '/contact/', '/contribute/', '/faq/', '/privacy-policy/', '/terms/', '/disclaimer/'];
  for (const s of SCHEMES) {
    urls.push(`/${s.id}/`);
    for (const b of branches) {
      urls.push(branchUrl(s.id, b.id));
      for (const n of semestersFor(s.id, b.id)) if (subjectsFor(s.id, b.id, n).length >= 6) urls.push(semUrl(s.id, b.id, n));
    }
  }
  const changed = new Map<string, string>();   // page -> date of its newest PDF
  for (const code of subjectIndex.keys()) {
    const files = notes.get(code) ?? [];
    if (files.length || syllabus[code]) urls.push(subjectUrl(code));
    for (const f of files) if (f.code === code) { urls.push(noteUrl(f)); changed.set(noteUrl(f), f.created.slice(0, 10)); }
    if (files.length) changed.set(subjectUrl(code), files.map((f) => f.created.slice(0, 10)).sort().at(-1)!);
  }
  for (const p of await getCollection('blog')) urls.push(`/blog/${p.id}/`);

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${new URL(u, SITE.url).href}</loc>${changed.has(u) ? `<lastmod>${changed.get(u)}</lastmod>` : ''}</url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
