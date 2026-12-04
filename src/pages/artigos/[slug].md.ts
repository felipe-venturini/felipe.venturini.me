import { publicados } from '../../lib';
import { comoMarkdown, mdResp } from '../../md';
export async function getStaticPaths() {
  return (await publicados('artigos')).map((e) => ({ params: { slug: e.id }, props: { e } }));
}
export const GET = async ({ props }: any) => mdResp(await comoMarkdown(props.e, 'artigos'));
