import { publicados } from '../../lib';
import { mdResp } from '../../md';
import { SITE } from '../../config';
export async function getStaticPaths() {
  return (await publicados('portfolio')).filter((e) => e.data.pagina).map((e) => ({ params: { slug: e.id }, props: { e } }));
}
export const GET = ({ props }: any) => {
  const d = props.e.data;
  return mdResp(`# ${d.titulo}\n\n> ${d.descricao}\n\n${SITE.nome} · Portfólio · ${d.status} · ${SITE.url}/portfolio/${props.e.id}/${d.link ? `\n\nLink: ${d.link}` : ''}\n\n${props.e.body.trim()}\n`);
};
