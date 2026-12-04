import rss from '@astrojs/rss';
import { SITE } from '../config';
import { publicados } from '../lib';
export async function GET() {
  const artigos = await publicados('artigos');
  return rss({ title: SITE.titulo, description: SITE.descricao, site: SITE.url,
    items: artigos.map((a) => ({ title: a.data.titulo, description: a.data.descricao, pubDate: a.data.data, link: `/artigos/${a.id}` })),
    customData: '<language>pt-BR</language>' });
}
