import { SITE } from './config';
import { dataBR } from './lib';
import { semLinksFuturos } from './datas.mjs';
// Versão markdown de um item, para leitura por pessoas e por IAs.
export function comoMarkdown(e: any, base: string) {
  const d = e.data;
  return `# ${d.titulo}\n\n> ${d.descricao}\n\n${SITE.nome} · ${dataBR(d.data)} · ${SITE.url}/${base}/${e.id}\n\n${e.body.trim()}\n`;
}
export const mdResp = (s: string) => new Response(semLinksFuturos(s), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
