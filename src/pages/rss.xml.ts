import rss from '@astrojs/rss';
import { SITE } from '../config';
import { publicados, autorDe } from '../lib';
export async function GET() {
  // Artigos e tutoriais no mesmo feed, do mais novo para o mais antigo.
  const itens = [...(await publicados('artigos')).map((e) => ({ e, pasta: 'artigos' })), ...(await publicados('tutoriais')).map((e) => ({ e, pasta: 'tutoriais' }))]
    .sort((a, b) => b.e.data.data.getTime() - a.e.data.data.getTime());
  const autores = await Promise.all(itens.map(({ e }) => autorDe(e)));
  // dc:creator leva o nome do autor (o <author> do RSS exige e-mail, que o site não publica).
  return rss({ title: SITE.titulo, description: SITE.descricao, site: SITE.url, xmlns: { dc: 'http://purl.org/dc/elements/1.1/' },
    items: itens.map(({ e: a, pasta }, i) => ({ title: a.data.titulo, description: a.data.descricao, pubDate: a.data.data, link: `/${pasta}/${a.id}/`, categories: [pasta === 'artigos' ? 'Artigo' : 'Tutorial'],
      customData: `<dc:creator><![CDATA[${autores[i].data.nome}]]></dc:creator>` })),
    customData: '<language>pt-BR</language>' });
}
