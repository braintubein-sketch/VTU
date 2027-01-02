// One picture file for each project kit: /projects/art/<id>.svg
import type { APIRoute } from 'astro';
import { domains } from '../../../data/projects';
import { projectArt } from '../../../lib/projectArt';

export const getStaticPaths = () => domains.flatMap((d) => d.projects.map((p) => ({ params: { id: p.id }, props: { domain: d.id } })));
export const GET: APIRoute = ({ params, props }) => new Response(projectArt(params.id!, props.domain), { headers: { 'content-type': 'image/svg+xml' } });
