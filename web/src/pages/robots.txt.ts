import type { APIRoute } from 'astro';
import { getContenido } from '../lib/contenido';
import { sitioDeEjemplo } from '../lib/sitio.mjs';

export const GET: APIRoute = async ({ site }) => {
  const c = await getContenido();
  const llms = c.buscadores.publicarLlmsTxt !== false ? `# Resumen para asistentes de IA: ${new URL('llms.txt', site)}\n` : '';
  const referencias = site && site.origin !== sitioDeEjemplo ? `\n${llms}Sitemap: ${new URL('sitemap-index.xml', site)}\n` : '';
  return new Response(`User-agent: *\nAllow: /\n${referencias}`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
