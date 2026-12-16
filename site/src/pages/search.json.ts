// Compact subject index for the search box: one entry per subject code.
import type { APIRoute } from 'astro';
import { subjectIndex, subjectUrl, getBranch } from '../lib/catalog';
import { getAllNotes } from '../lib/notes';

export const GET: APIRoute = async () => {
  const notes = await getAllNotes();
  const entries = [...subjectIndex.values()].map((s) => {
    const first = s.offered.find((o) => o.scheme === '2022') ?? s.offered[0];
    const branches = [...new Set(s.offered.filter((o) => o.scheme === first.scheme && o.sem === first.sem).map((o) => getBranch(o.branch)!.short))];
    const where = `${branches.slice(0, 3).join(', ')}${branches.length > 3 ? ` +${branches.length - 3}` : ''} · Sem ${first.sem} · ${first.scheme} scheme`;
    return { c: s.code, n: s.name, u: subjectUrl(s.code), t: where, h: notes.has(s.code) ? 1 : 0 };
  });
  return new Response(JSON.stringify(entries), { headers: { 'Content-Type': 'application/json' } });
};
