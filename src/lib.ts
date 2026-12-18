import { SITE } from './config';
import { modificado } from './datas.mjs';
import { getCollection, getEntry, type CollectionKey } from 'astro:content';

// Publica só o que não é rascunho e cuja data já chegou (o site é reconstruído todo dia).
export async function publicados<C extends CollectionKey>(nome: C) {
  const agora = process.env.PREVIA ? new Date('2100-01-01') : new Date(); // PREVIA=1 mostra agendados (só local)
  const itens = await getCollection(nome, (e: any) => (process.env.PREVIA || !e.data.rascunho) && e.data.data <= agora); // rascunhos só na prévia
  return itens.sort((a: any, b: any) => b.data.data.getTime() - a.data.data.getTime());
}

// "2026-12-11" vira "11/12/2026" (datas de referência dos números, como a do IA Hoje).
export const dataCurta = (iso: string) => iso.slice(0, 10).split('-').reverse().join('/');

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
  const [artigos, tutoriais, portfolio] = await Promise.all([publicados('artigos'), publicados('tutoriais'), publicados('portfolio')]);
  return [
    ...portfolio.filter((e: any) => e.data.pagina && nome.test(e.body ?? '')).map((e: any) => ({ tipo: 'Projeto', href: `/portfolio/${e.id}/`, titulo: e.data.titulo })),
    ...artigos.filter((e: any) => nome.test(e.body ?? '')).map((e: any) => ({ tipo: 'Artigo', href: `/artigos/${e.id}/`, titulo: e.data.titulo })),
    ...tutoriais.filter((e: any) => nome.test(e.body ?? '')).map((e: any) => ({ tipo: 'Tutorial', href: `/tutoriais/${e.id}/`, titulo: e.data.titulo })),
  ];
}

// JSON-LD de um item da Biblioteca: a página (WebPage) fala sobre a ferramenta ou prática (Thing),
// com o site oficial em url e sameAs. Thing e não SoftwareApplication: este tipo pede preço (offers)
// e avaliações (aggregateRating), que uma página de anotações não tem.
export function ldBiblioteca(e: any) {
  const url = new URL(`/habilidades/${e.id}/`, SITE.url).href;
  return { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', '@id': `${url}#pagina`, url, name: e.data.titulo, description: e.data.descricao, inLanguage: 'pt-BR',
      dateModified: modificadoDe(e).toISOString(), isPartOf: { '@id': `${SITE.url}/#site` }, author: { '@id': `${SITE.url}/#pessoa` },
      license: 'https://creativecommons.org/licenses/by-nd/4.0/deed.pt-br', about: { '@id': `${url}#item` },
      breadcrumb: { '@id': `${url}#trilha` } },
    { '@type': 'Thing', '@id': `${url}#item`, name: e.data.titulo, description: e.data.descricao,
      ...(e.data.link && { url: e.data.link, sameAs: [e.data.link] }) },
    { '@type': 'BreadcrumbList', '@id': `${url}#trilha`, itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE.url}/` },
      { '@type': 'ListItem', position: 2, name: 'Habilidades', item: `${SITE.url}/habilidades/` },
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

// Tempo de leitura em minutos (220 palavras por minuto, sem contar blocos de código).
export const minutosDeLeitura = (e: any) =>
  Math.max(1, Math.round((e.body ?? '').replace(/```[\s\S]*?```/g, '').split(/\s+/).filter(Boolean).length / 220));

// Ficha curta de um texto para cartões e topo da página: nível, tempo, custo, requisitos e o que você terá.
export function fichaDe(e: any, pasta: 'artigos' | 'tutoriais'): [string, string][] {
  const d = e.data;
  if (pasta === 'artigos') return [['Leitura', `${minutosDeLeitura(e)} min`]];
  return ([
    ['Nível', d.nivel], ['Tempo', d.tempo], ['Custo', d.custo], ['Requisitos', d.requisitos], ['Você terá', d.resultado],
  ] as [string, string | undefined][]).filter(([, v]) => v) as [string, string][];
}

// Textos relacionados: os que mais dividem tags com este, depois os mais novos. Nunca o próprio.
export async function relacionados(e: any, quantos = 3) {
  const [artigos, tutoriais] = await Promise.all([publicados('artigos'), publicados('tutoriais')]);
  const tags = new Set((e.data.tags ?? []).map((t: string) => t.toLowerCase()));
  return [
    ...artigos.map((x: any) => ({ tipo: 'Artigo', href: `/artigos/${x.id}/`, e: x })),
    ...tutoriais.map((x: any) => ({ tipo: 'Tutorial', href: `/tutoriais/${x.id}/`, e: x })),
  ].filter((x) => !(x.e.id === e.id && x.e.collection === e.collection))
    .map((x) => ({ ...x, n: (x.e.data.tags ?? []).filter((t: string) => tags.has(t.toLowerCase())).length }))
    .sort((a, b) => b.n - a.n || b.e.data.data.getTime() - a.e.data.data.getTime())
    .slice(0, quantos);
}

// Página estática que só redireciona (endereço antigo): noindex, canonical para o destino,
// meta refresh e link visível. Com manterHash, um script leva o #âncora junto, porque o hash
// não chega ao servidor; o meta refresh fica como reserva para quem não roda JavaScript.
export function paginaRedirecionamento(para: string, manterHash = false) {
  const destino = new URL(para, SITE.url).href;
  const script = manterHash
    ? `<script>location.replace(${JSON.stringify(para)} + location.hash);</script>\n`
    : '';
  return new Response(`<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><title>Esta página mudou de endereço · ${SITE.nome}</title>
<meta name="robots" content="noindex, follow"><link rel="canonical" href="${destino}">
${script}<meta http-equiv="refresh" content="0; url=${para}"></head>
<body><p>Esta página mudou de endereço. <a href="${para}" title="Ir para o novo endereço">Ir para o novo endereço</a>.</p></body></html>`,
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}

// Próximo artigo agendado (não rascunho, com data futura), para avisar na lista de artigos.
// Formato: "terça, 15/12, 8h30". Sem artigo agendado, devolve null e o aviso some.
export async function proximoArtigo(agora = new Date()) {
  const futuros = (await getCollection('artigos', (e: any) => !e.data.rascunho && e.data.data > agora))
    .sort((a: any, b: any) => a.data.data.getTime() - b.data.data.getTime());
  const d: Date | undefined = futuros[0]?.data.data;
  if (!d) return null;
  const fuso = { timeZone: 'America/Sao_Paulo' } as const;
  const dia = d.toLocaleDateString('pt-BR', { weekday: 'long', ...fuso }).replace(/-feira$/, '');
  const ddmm = d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', ...fuso });
  const [h, m] = d.toLocaleTimeString('pt-BR', { hour: 'numeric', minute: '2-digit', hour12: false, ...fuso }).split(':');
  return { data: d, texto: `${dia}, ${ddmm}, ${Number(h)}h${m === '00' ? '' : m}` };
}
