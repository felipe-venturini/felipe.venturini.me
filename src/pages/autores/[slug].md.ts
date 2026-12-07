import { getCollection } from 'astro:content';
import { githubDe, textosDe } from '../../lib';
import { mdResp } from '../../md';
import { SITE } from '../../config';
export async function getStaticPaths() {
  return (await getCollection('autores')).map((a) => ({ params: { slug: a.id }, props: { a } }));
}
export const GET = async ({ props }: any) => {
  const a = props.a, d = a.data;
  const links = [`GitHub: ${githubDe(a)}`, d.linkedin && `LinkedIn: ${d.linkedin}`, d.x && `X: ${d.x}`, d.instagram && `Instagram: ${d.instagram}`, d.facebook && `Facebook: ${d.facebook}`, d.site && `Site: ${d.site}`].filter(Boolean).join('\n');
  const textos = (await textosDe(a.id)).map((t) => `- ${t.tipo}: [${t.e.data.titulo}](${SITE.url}${t.href.replace(/\/$/, '')}.md)`).join('\n');
  return mdResp(`# ${d.nome}\n\n> ${d.bio}\n\n${SITE.url}/autores/${a.id}/\n\n${links}\n\n## Textos no site\n\n${textos || 'Nenhum texto publicado ainda.'}\n`);
};
