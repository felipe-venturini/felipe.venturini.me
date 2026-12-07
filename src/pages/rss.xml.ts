import rss from '@astrojs/rss';
import { SITE } from '../config';
import { publicados, autorDe } from '../lib';
export async function GET() {
  const artigos = await publicados('artigos');
  const autores = await Promise.all(artigos.map(autorDe));
  // dc:creator leva o nome do autor (o <author> do RSS exige e-mail, que o site não publica).
  return rss({ title: SITE.titulo, description: SITE.descricao, site: SITE.url, xmlns: { dc: 'http://purl.org/dc/elements/1.1/' },
    items: artigos.map((a, i) => ({ title: a.data.titulo, description: a.data.descricao, pubDate: a.data.data, link: `/artigos/${a.id}/`,
      customData: `<dc:creator><![CDATA[${autores[i].data.nome}]]></dc:creator>` })),
    customData: '<language>pt-BR</language>' });
}
