import fs from 'node:fs';
import { SITE } from '../config';
import { publicados } from '../lib';
import { comoMarkdown, dominioMarkdown } from '../md';
import { semLinksFuturos } from '../datas.mjs';
export async function GET() {
  const partes: string[] = [`# ${SITE.nome}: conteúdo completo\n\n> ${SITE.descricao}\n`, fs.readFileSync('sobre.md', 'utf8').replace(/^---[\s\S]*?---\n/, '')];
  for (const c of ['artigos', 'tutoriais'] as const) for (const e of await publicados(c)) partes.push(await comoMarkdown(e, c));
  for (const c of ['biblioteca', 'portfolio'] as const) {
    const itens = await publicados(c);
    if (c === 'biblioteca') partes.push(dominioMarkdown());
    partes.push(`# ${c === 'biblioteca' ? 'Habilidades: páginas completas' : 'Portfólio'}\n\n` + itens.map((e: any) => `## ${e.data.titulo}\n\n${e.data.descricao}${e.data.link ? `\n\n${e.data.link}` : ''}\n\n${e.body.trim().replace(/^## /gm, '### ')}`).join('\n\n'));
  }
  return new Response(semLinksFuturos(partes.join('\n\n---\n\n')), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
