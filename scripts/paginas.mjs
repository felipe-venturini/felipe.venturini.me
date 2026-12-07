// Passa pelo HTML gerado em dist/ depois do build:
// 1. Links internos para páginas ganham a barra final (/artigos vira /artigos/). O GitHub Pages
//    redireciona /artigos para /artigos/, e cada redirecionamento custa uma ida e volta no celular.
// 2. Confere o básico de SEO de cada página: título entre 30 e 60 caracteres e descrição entre 100 e 155
//    (quebram o build), um único <h1> e JSON-LD válido (só avisam).
// 3. Regras que quebram o build:
//    - todo link externo (http/https) abre em nova aba, com target="_blank" e rel com noopener e noreferrer;
//    - todo endereço do próprio site (href interno, canonical, og:url, JSON-LD, sitemap, RSS, llms.txt e .md)
//      tem a forma da canonical: https, sem www e com barra no final (arquivos com extensão ficam como estão);
//    - os cabeçalhos não pulam nível: depois de um <h1> vem <h2>, depois de <h2> vem <h3> (subir de volta pode);
//    - nenhuma meta description e nenhum <title> se repete entre duas páginas;
//    - o <title> renderizado (com o sufixo do site) tem de 30 a 60 caracteres e a meta description, de 100 a 155;
//    - nenhum texto de <h1> se repete entre duas páginas;
//    - toda página tem ao menos um <h2> e nenhum trecho com mais de 300 palavras sem um cabeçalho.
// Também roda sozinho: node scripts/paginas.mjs (lê dist/ e só confere, sem reescrever).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const LIMITES = { titulo: [30, 60], descricao: [100, 155] };

function htmls(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? htmls(p) : e.name.endsWith('.html') ? [p] : [];
  });
}

const decodificar = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

export function barraFinal(dist, html) {
  return html.replace(/(<a\b[^>]*?\bhref=")(\/[^"#?]*?)([#?][^"]*)?"/g, (m, antes, caminho, resto = '') => {
    if (caminho === '/' || caminho.endsWith('/') || /\.[a-z0-9]+$/i.test(caminho)) return m;
    const pagina = path.join(dist, caminho, 'index.html');
    return fs.existsSync(pagina) ? `${antes}${caminho}/${resto}"` : m;
  });
}

export function conferir(dist, arquivo, html) {
  const rel = '/' + path.relative(dist, arquivo).replace(/index\.html$/, '');
  const avisos = [];
  const titulo = decodificar(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? '');
  const descricao = decodificar(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
  const fora = (v, [min, max]) => v.length < min || v.length > max;
  if (fora(titulo, LIMITES.titulo)) avisos.push(`título com ${titulo.length} caracteres (ideal ${LIMITES.titulo.join(' a ')}): "${titulo}"`);
  if (fora(descricao, LIMITES.descricao)) avisos.push(`descrição com ${descricao.length} caracteres (ideal ${LIMITES.descricao.join(' a ')})`);
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) avisos.push(`${h1} elementos <h1> (o certo é um)`);
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(json); } catch (e) { avisos.push(`JSON-LD inválido: ${e.message}`); }
  }
  return avisos.map((a) => `${rel}: ${a}`);
}

// Links externos sem target="_blank" ou sem rel="noopener noreferrer".
export function linksExternos(dist, arquivo, html) {
  const rel = '/' + path.relative(dist, arquivo).replace(/index\.html$/, '');
  return [...html.matchAll(/<a\b[^>]*\bhref="https?:\/\/[^"]*"[^>]*>/g)].map(([tag]) => tag).filter((tag) => {
    const r = (tag.match(/\brel="([^"]*)"/)?.[1] ?? '').split(/\s+/);
    return !/\btarget="_blank"/.test(tag) || !r.includes('noopener') || !r.includes('noreferrer');
  }).map((tag) => `${rel}: link externo sem target="_blank" e rel="noopener noreferrer": ${tag.slice(0, 160)}`);
}

// Endereços do próprio site fora da forma canônica (https://felipe.venturini.me/caminho/).
const DOMINIO = /^(https?:)?\/\/(www\.)?felipe\.venturini\.me(?=[/?#]|$)/i;
function foraDaForma(url) {
  const absoluto = DOMINIO.exec(url);
  if (!absoluto && !(url.startsWith('/') && !url.startsWith('//'))) return null; // externo, âncora, mailto
  if (absoluto && !/^https:\/\/felipe\.venturini\.me$/.test(absoluto[0])) return 'use https e sem www';
  const caminho = (absoluto ? url.slice(absoluto[0].length) : url).replace(/[?#].*$/, '') || '/';
  if (!caminho.endsWith('/') && !/\.[a-z0-9]+$/i.test(caminho)) return 'falta a barra no final';
  return null;
}

export function enderecos(dist, arquivo, conteudo) {
  const rel = '/' + path.relative(dist, arquivo);
  const urls = new Set();
  if (arquivo.endsWith('.html')) {
    for (const [, u] of conteudo.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)) urls.add(u);
    for (const [, u] of conteudo.matchAll(/<link\b[^>]*rel="canonical"[^>]*href="([^"]*)"/g)) urls.add(u);
    for (const [, u] of conteudo.matchAll(/<meta property="og:url" content="([^"]*)"/g)) urls.add(u);
  }
  if (/\.(md|txt)$/.test(arquivo)) for (const [, u] of conteudo.matchAll(/\]\((\/[^)\s]*)\)/g)) urls.add(u);
  for (const [u] of conteudo.matchAll(/(https?:)?\/\/(www\.)?felipe\.venturini\.me[^\s"'<>)\]\\]*/gi)) urls.add(u.replace(/[.,;:]+$/, ''));
  return [...urls].flatMap((u) => { const p = foraDaForma(u); return p ? [`${rel}: ${p}: ${u}`] : []; });
}

function textos(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? (e.name === '_astro' ? [] : textos(p)) : /\.(xml|txt|md)$/.test(e.name) ? [p] : [];
  });
}

// Cabeçalhos que pulam nível (h1 seguido de h3, h2 seguido de h4...), na ordem do documento.
export function cabecalhos(dist, arquivo, html) {
  const rel = '/' + path.relative(dist, arquivo).replace(/index\.html$/, '');
  const erros = [];
  let anterior = 0;
  for (const [, n, resto] of html.replace(/<noscript>[\s\S]*?<\/noscript>/g, '').matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/g)) {
    const nivel = Number(n);
    if (anterior && nivel > anterior + 1) {
      const texto = resto.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().slice(0, 70);
      erros.push(`${rel}: cabeçalho pula nível, de <h${anterior}> para <h${nivel}> em "${texto}"`);
    }
    anterior = nivel;
  }
  return erros;
}

// Página sem <h2>, ou com um trecho de mais de 300 palavras sem cabeçalho (conta só o <main>).
const PALAVRAS_SEM_CABECALHO = 300;
function secoes(rel, html) {
  const main = html.match(/<main\b[\s\S]*?<\/main>/)?.[0] ?? '';
  if (!main) return [];
  const erros = [];
  if (!/<h2[\s>]/.test(main)) erros.push(`${rel}: página sem nenhum <h2>`);
  const limpo = main.replace(/<(script|style|pre)\b[\s\S]*?<\/\1>/g, ' ');
  for (const trecho of limpo.split(/<h[1-6]\b/)) {
    const palavras = trecho.replace(/<[^>]+>/g, ' ').split(/\s+/).filter((p) => /[\p{L}\p{N}]/u.test(p)).length;
    if (palavras > PALAVRAS_SEM_CABECALHO) erros.push(`${rel}: trecho com ${palavras} palavras sem cabeçalho`);
  }
  return erros;
}

export function revisar(dist, { reescrever = true } = {}) {
  const avisos = [];
  const erros = [];
  const vistos = { titulo: new Map(), descricao: new Map(), h1: new Map() };
  for (const arquivo of htmls(dist)) {
    let html = fs.readFileSync(arquivo, 'utf8');
    if (reescrever) {
      const novo = barraFinal(dist, html);
      if (novo !== html) fs.writeFileSync(arquivo, (html = novo));
    }
    erros.push(...linksExternos(dist, arquivo, html));
    erros.push(...enderecos(dist, arquivo, html));
    erros.push(...cabecalhos(dist, arquivo, html));
    // A página de erro fica fora do índice; não precisa dos limites de SEO.
    if (!arquivo.endsWith(`${path.sep}404.html`)) {
      // Título fora de 30 a 60 e descrição fora de 100 a 155 quebram o build; o resto é aviso.
      for (const a of conferir(dist, arquivo, html)) (/: (título|descrição) com /.test(a) ? erros : avisos).push(a);
      const rel = '/' + path.relative(dist, arquivo).replace(/index\.html$/, '');
      const titulo = decodificar(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? '');
      const descricao = decodificar(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
      const semNoscript = html.replace(/<noscript>[\s\S]*?<\/noscript>/g, '');
      const h1 = decodificar((semNoscript.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '').replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim());
      erros.push(...secoes(rel, semNoscript));
      // og:description e twitter:description repetem a meta description.
      for (const prop of ['og:description', 'twitter:description']) {
        const v = decodificar(html.match(new RegExp(`<meta (?:property|name)="${prop}" content="([^"]*)"`))?.[1] ?? '');
        if (v !== descricao) erros.push(`${rel}: ${prop} diferente da meta description`);
      }
      for (const [campo, valor] of [['titulo', titulo], ['descricao', descricao], ['h1', h1]]) {
        if (!valor) continue;
        const outra = vistos[campo].get(valor);
        if (outra) erros.push(`${rel}: ${{ titulo: '<title>', descricao: 'meta description', h1: '<h1>' }[campo]} repetido de ${outra}: "${valor.slice(0, 90)}"`);
        else vistos[campo].set(valor, rel);
      }
    }
  }
  for (const arquivo of textos(dist)) erros.push(...enderecos(dist, arquivo, fs.readFileSync(arquivo, 'utf8')));
  return { avisos, erros };
}

// Integração do Astro: roda no fim do build.
export const paginas = {
  name: 'paginas',
  hooks: {
    'astro:build:done': ({ dir, logger }) => {
      const { avisos, erros } = revisar(fileURLToPath(dir));
      if (avisos.length) avisos.forEach((a) => logger.warn(a));
      else logger.info('títulos, descrições, <h1> e JSON-LD dentro do esperado em todas as páginas');
      if (erros.length) {
        erros.forEach((e) => logger.error(e));
        throw new Error(`${erros.length} problema(s) de link ou de endereço (ver acima)`);
      }
      logger.info('links externos em nova aba, endereços internos na forma da canonical, cabeçalhos sem pular nível e nenhum título ou descrição repetido');
    },
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const { avisos, erros } = revisar(path.resolve('dist'), { reescrever: false });
  avisos.forEach((a) => console.warn(`aviso ${a}`));
  erros.forEach((e) => console.error(`erro ${e}`));
  console.log(avisos.length || erros.length ? `${avisos.length} aviso(s), ${erros.length} erro(s)` : 'tudo dentro do esperado');
  if (erros.length) process.exitCode = 1;
}
