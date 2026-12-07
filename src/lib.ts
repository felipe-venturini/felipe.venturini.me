import { SITE } from './config';
import { modificado } from './datas.mjs';
import { getCollection, getEntry, type CollectionKey } from 'astro:content';

// Publica só o que não é rascunho e cuja data já chegou (o site é reconstruído todo dia).
export async function publicados<C extends CollectionKey>(nome: C) {
  const agora = process.env.PREVIA ? new Date('2100-01-01') : new Date(); // PREVIA=1 mostra agendados (só local)
  const itens = await getCollection(nome, (e: any) => !e.data.rascunho && e.data.data <= agora);
  return itens.sort((a: any, b: any) => b.data.data.getTime() - a.data.data.getTime());
}

export const dataBR = (d: Date) =>
  d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Sao_Paulo' });

// Última modificação de um item: hora do último commit do arquivo (ver src/datas.mjs).
export const modificadoDe = (e: any): Date => modificado(e.filePath, e.data.data, e.data.atualizado);

// Autor de um artigo ou tutorial (campo autor, que aponta para autores/usuario-do-github.md).
export async function autorDe(e: any) {
  const a = await getEntry(e.data.autor);
  if (!a) throw new Error(`Autor "${e.data.autor?.id}" não existe em autores/ (${e.filePath})`);
  if (a.data.github.toLowerCase() !== a.id.toLowerCase()) throw new Error(`autores/${a.id}.md: o nome do arquivo precisa ser o usuário do GitHub (${a.data.github})`);
  return a;
}
export const githubDe = (a: any) => `https://github.com/${a.data.github}`;
export const paginaDoAutor = (a: any) => `/autores/${a.id}/`;

// A pessoa no JSON-LD: o dono do site mantém o @id do grafo do layout.
export function pessoaLd(a: any) {
  const dono = a.id === 'felipe-venturini';
  return { '@type': 'Person', '@id': dono ? `${SITE.url}/#pessoa` : `${SITE.url}${paginaDoAutor(a)}#pessoa`, name: a.data.nome,
    url: `${SITE.url}${paginaDoAutor(a)}`, sameAs: [githubDe(a), a.data.linkedin, a.data.x, a.data.instagram, a.data.facebook, a.data.site].filter(Boolean) };
}

// JSON-LD de um artigo ou tutorial, com a trilha de navegação (BreadcrumbList).
export function ldConteudo(e: any, secao: 'artigos' | 'tutoriais', tipo: string, a: any, extra: Record<string, unknown> = {}) {
  const url = new URL(`/${secao}/${e.id}/`, SITE.url).href;
  const autor = pessoaLd(a);
  const dono = { '@type': 'Person', '@id': `${SITE.url}/#pessoa`, name: SITE.nome, url: `${SITE.url}/sobre/` };
  return { '@context': 'https://schema.org', '@graph': [
    { '@type': tipo, '@id': `${url}#conteudo`, headline: e.data.titulo, description: e.data.descricao, url,
      mainEntityOfPage: url, datePublished: e.data.data.toISOString(), dateModified: modificadoDe(e).toISOString(),
      license: 'https://creativecommons.org/licenses/by-nd/4.0/deed.pt-br',
      copyrightHolder: autor, copyrightYear: e.data.data.getFullYear(),
      inLanguage: 'pt-BR', keywords: e.data.tags?.join(', ') || undefined, image: new URL(e.data.capa ?? '/og.png', SITE.url).href,
      author: autor, publisher: dono, isPartOf: { '@id': `${SITE.url}/#site` }, ...extra },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE.url}/` },
      { '@type': 'ListItem', position: 2, name: secao === 'artigos' ? 'Artigos' : 'Tutoriais', item: `${SITE.url}/${secao}/` },
      { '@type': 'ListItem', position: 3, name: e.data.titulo, item: url },
    ] },
  ] };
}

// Artigos e tutoriais publicados que citam uma ferramenta da Biblioteca pelo nome.
export async function citamFerramenta(titulo: string) {
  const nome = new RegExp(`(^|[^\\p{L}\\p{N}])${titulo.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^\\p{L}\\p{N}]|$)`, 'iu');
  const [artigos, tutoriais] = await Promise.all([publicados('artigos'), publicados('tutoriais')]);
  return [
    ...artigos.filter((e: any) => nome.test(e.body ?? '')).map((e: any) => ({ tipo: 'Artigo', href: `/artigos/${e.id}/`, titulo: e.data.titulo })),
    ...tutoriais.filter((e: any) => nome.test(e.body ?? '')).map((e: any) => ({ tipo: 'Tutorial', href: `/tutoriais/${e.id}/`, titulo: e.data.titulo })),
  ];
}

// JSON-LD de um item da Biblioteca: a página (WebPage) fala sobre a ferramenta ou prática (Thing),
// com o site oficial em url e sameAs. Thing e não SoftwareApplication: este tipo pede preço (offers)
// e avaliações (aggregateRating), que uma página de anotações não tem.
export function ldBiblioteca(e: any) {
  const url = new URL(`/biblioteca/${e.id}/`, SITE.url).href;
  return { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', '@id': `${url}#pagina`, url, name: e.data.titulo, description: e.data.descricao, inLanguage: 'pt-BR',
      dateModified: modificadoDe(e).toISOString(), isPartOf: { '@id': `${SITE.url}/#site` }, author: { '@id': `${SITE.url}/#pessoa` },
      license: 'https://creativecommons.org/licenses/by-nd/4.0/deed.pt-br', about: { '@id': `${url}#item` },
      breadcrumb: { '@id': `${url}#trilha` } },
    { '@type': 'Thing', '@id': `${url}#item`, name: e.data.titulo, description: e.data.descricao,
      ...(e.data.link && { url: e.data.link, sameAs: [e.data.link] }) },
    { '@type': 'BreadcrumbList', '@id': `${url}#trilha`, itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE.url}/` },
      { '@type': 'ListItem', position: 2, name: 'Biblioteca', item: `${SITE.url}/biblioteca/` },
      { '@type': 'ListItem', position: 3, name: e.data.titulo, item: url },
    ] },
  ] };
}

// Descrição para os buscadores (meta description): a curta ganha o primeiro complemento que a deixa
// entre 120 e 155 caracteres; se nenhum chegar a 120, fica a mais longa que não passa de 155.
export function descricaoMeta(base: string, complementos: string[]) {
  if (base.length >= 120) return base;
  const opcoes = complementos.map((c) => base + c).filter((d) => d.length <= 155);
  return opcoes.find((d) => d.length >= 120) ?? opcoes.sort((a, b) => b.length - a.length)[0] ?? base;
}

// Artigos e tutoriais publicados de um autor, do mais novo para o mais antigo.
export async function textosDe(id: string) {
  const [artigos, tutoriais] = await Promise.all([publicados('artigos'), publicados('tutoriais')]);
  return [
    ...artigos.filter((e: any) => e.data.autor.id === id).map((e: any) => ({ tipo: 'Artigo', href: `/artigos/${e.id}/`, e })),
    ...tutoriais.filter((e: any) => e.data.autor.id === id).map((e: any) => ({ tipo: 'Tutorial', href: `/tutoriais/${e.id}/`, e })),
  ].sort((x, y) => y.e.data.data.getTime() - x.e.data.data.getTime());
}
