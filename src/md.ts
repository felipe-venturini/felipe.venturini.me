import { SITE } from './config';
import { dataBR, autorDe, githubDe } from './lib';
import { semLinksFuturos } from './datas.mjs';
// Versão markdown de um item, para leitura por pessoas e por IAs.
export async function comoMarkdown(e: any, base: string) {
  const d = e.data;
  const a = await autorDe(e);
  return `# ${d.titulo}\n\n> ${d.descricao}\n\nPor [${a.data.nome}](${githubDe(a)}) · ${dataBR(d.data)} · ${SITE.url}/${base}/${e.id}/\n\n${e.body.trim()}\n`;
}
export const mdResp = (s: string) => new Response(semLinksFuturos(s), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });

// "O que eu domino" (/habilidades/) em markdown: legenda das notas e uma linha por item, por área.
import dominio from './data/dominio.json';
import { SITE as SITE_MD } from './config';
export function dominioMarkdown() {
  const n = (x: number) => x.toLocaleString('pt-BR');
  const abs = (h: string) => (h.startsWith('/') ? `${SITE_MD.url}${h}` : h);
  const legenda = dominio.legenda.map(([v, t]) => `- ${v} de 5: ${t}`).join('\n');
  const areas = dominio.categorias.map((c: any) => `## ${c.nome}\n\n` + c.itens.map((i: any) =>
    `- **${i.nome}** (nota ${n(i.nota)} de 5): ${i.frase}${i.link ? ` [${i.pagina ? 'Página completa' : 'Onde aparece'}](${abs(i.link)})` : ''}`).join('\n')).join('\n\n');
  return `# O que eu domino\n\n> As ferramentas que ${SITE_MD.nome} usa de verdade, com nota de 0 a 5 (autoavaliação) para o quanto domina cada uma. ${SITE_MD.url}/habilidades/\n\n## Como ler as notas\n\n${legenda}\n\nMeia estrela é o meio do caminho entre duas notas.\n\n${areas}\n`;
}
