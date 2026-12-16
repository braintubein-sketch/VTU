// Subject lists for the SGPA calculator: { scheme: { branch: { sem: [[code, name, credits, type], ...] } } }
import type { APIRoute } from 'astro';
import { SCHEMES, branches, semestersFor, subjectsFor } from '../lib/catalog';

export const GET: APIRoute = () => {
  const out: Record<string, Record<string, Record<string, [string, string, number, string][]>>> = {};
  for (const s of SCHEMES) {
    out[s.id] = {};
    for (const b of branches) {
      out[s.id][b.id] = {};
      for (const n of semestersFor(s.id, b.id)) out[s.id][b.id][n] = subjectsFor(s.id, b.id, n).map((x) => [x.code, x.name, x.credits, x.type]);
    }
  }
  return new Response(JSON.stringify(out), { headers: { 'Content-Type': 'application/json' } });
};
