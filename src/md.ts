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
