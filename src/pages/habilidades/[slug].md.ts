import { publicados } from '../../lib';
import { mdResp } from '../../md';
import { SITE } from '../../config';
export async function getStaticPaths() {
  return (await publicados('biblioteca')).map((e) => ({ params: { slug: e.id }, props: { e } }));
}
export const GET = ({ props }: any) => {
  const d = props.e.data;
  return mdResp(`# ${d.titulo}\n\n> ${d.descricao}\n\n${SITE.nome} · Habilidades · ${d.categoria} · ${SITE.url}/habilidades/${props.e.id}/${d.link ? `\n\nSite oficial: ${d.link}` : ''}\n\n${props.e.body.trim()}\n`);
};
