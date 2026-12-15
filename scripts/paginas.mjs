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
// 4. Listagens e fila (lê os .md de artigos/ e tutoriais/):
//    - quebra o build se um tutorial publicado não aparece em /tutoriais/ ou um artigo publicado não aparece em /artigos/;
//    - avisa (sem quebrar) quando há menos de 2 artigos agendados, dizendo quantos faltam para uma folga de 3 a 4.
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

// Lê data e rascunho do frontmatter de cada .md de uma pasta de conteúdo.
function fontes(pasta, id) {
  const dir = path.resolve(pasta);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((n) => n.endsWith('.md')).map((n) => {
    const fm = fs.readFileSync(path.join(dir, n), 'utf8').match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
    const data = new Date((fm.match(/^data:\s*["']?([^"'\n]+)/m)?.[1] ?? '').trim());
    return { id: id(n), data, rascunho: /^rascunho:\s*true\b/m.test(fm) };
  });
}
const FONTES = {
  artigos: () => fontes('artigos', (n) => n.replace(/^\d{4}-\d{2}-\d{2}-/, '').replace(/\.md$/, '')),
  tutoriais: () => fontes('tutoriais', (n) => n.replace(/\.md$/, '')),
};
const FOLGA = [3, 4];

// Todo artigo e tutorial publicado (data já chegou, sem rascunho; com PREVIA=1, também os agendados)
// precisa aparecer na página de listagem da coleção.
function listagens(dist) {
  const erros = [];
  const agora = process.env.PREVIA ? new Date('2100-01-01') : new Date();
  for (const [colecao, ler] of Object.entries(FONTES)) {
    const indice = path.join(dist, colecao, 'index.html');
    if (!fs.existsSync(indice)) continue;
    const html = fs.readFileSync(indice, 'utf8');
    for (const f of ler()) {
      if (f.rascunho || !(f.data <= agora)) continue;
      if (!html.includes(`href="/${colecao}/${f.id}/"`)) erros.push(`/${colecao}/: ${colecao === 'artigos' ? 'artigo' : 'tutorial'} publicado "${f.id}" não aparece na listagem`);
    }
  }
  return erros;
}

// Fila de publicação: artigos com data futura que não são rascunho.
export function fila() {
  const agora = new Date();
  const agendados = FONTES.artigos().filter((f) => !f.rascunho && f.data > agora).sort((a, b) => a.data - b.data);
  const avisos = [];
  if (agendados.length < 2) {
    const [min, max] = FOLGA.map((n) => n - agendados.length);
    avisos.push(`fila de artigos: só ${agendados.length} agendado(s); faltam ${min} a ${max} para uma folga de ${FOLGA[0]} a ${FOLGA[1]}`);
  }
  return { agendados, avisos };
}

// Verbetes antigos da Biblioteca que só redirecionam (src/data/redirecionamentos.json): nenhum link do site deve passar por eles.
const REDIRECIONAMENTOS = (() => {
  try { return JSON.parse(fs.readFileSync(path.resolve('src/data/redirecionamentos.json'), 'utf8')).mapa ?? {}; } catch { return {}; }
})();
const ehRedirecionamento = (html) => /<meta http-equiv="refresh"/i.test(html);

// Página de redirecionamento: refresh 0, canonical e link visível para o mesmo destino, noindex, e o destino existe (âncora inclusa).
function redirecionamento(dist, rel, html) {
  const erros = [];
  const para = html.match(/<meta http-equiv="refresh" content="0; url=([^"]+)"/)?.[1];
  if (!para) return [`${rel}: redirecionamento sem refresh 0`];
  if (!/<meta name="robots" content="noindex/.test(html)) erros.push(`${rel}: redirecionamento sem noindex`);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1] ?? '';
  if (!decodeURIComponent(canonical).endsWith(para)) erros.push(`${rel}: canonical do redirecionamento (${canonical}) diferente do destino ${para}`);
  if (!html.includes(`<a href="${para}"`)) erros.push(`${rel}: redirecionamento sem link visível para ${para}`);
  const [caminho, ancora] = para.split('#');
  const alvo = path.join(dist, caminho.endsWith('/') ? `${caminho}index.html` : caminho);
  if (!fs.existsSync(alvo)) erros.push(`${rel}: redirecionamento para página que não existe: ${para}`);
  else if (ancora && !fs.readFileSync(alvo, 'utf8').includes(`id="${ancora}"`)) erros.push(`${rel}: redirecionamento para âncora que não existe: ${para}`);
  return erros;
}

// Qualidade de cada página: link interno quebrado, página sem descrição e imagem sem alt.
function qualidade(dist, rel, html) {
  const erros = [];
  if (!/<meta name="description" content="[^"]+"/.test(html)) erros.push(`${rel}: página sem meta description`);
  for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\salt="/.test(m[0])) erros.push(`${rel}: imagem sem alt: ${m[0].slice(0, 90)}`);
  const semCodigo = html.replace(/<(pre|code|script)\b[\s\S]*?<\/\1>/g, '');
  for (const m of semCodigo.matchAll(/<a\b[^>]*\shref="(\/[^"#?]*)/g)) {
    const alvo = decodeURIComponent(m[1]);
    if (alvo.startsWith('//')) continue;
    const arquivo = path.join(dist, alvo.endsWith('/') ? `${alvo}index.html` : alvo);
    if (!fs.existsSync(arquivo)) erros.push(`${rel}: link interno quebrado: ${alvo}`);
    else if (REDIRECIONAMENTOS[alvo]) erros.push(`${rel}: link para página que só redireciona: ${alvo} (use ${REDIRECIONAMENTOS[alvo]})`);
  }
  return erros;
}

// Projetos do portfólio precisam de estado e data; verbetes com pendência (todo) viram aviso.
function fontesConteudo() {
  const erros = [], avisos = [];
  const ler = (pasta) => fs.existsSync(pasta) ? fs.readdirSync(pasta).filter((n) => n.endsWith('.md')).map((n) => [n, fs.readFileSync(path.join(pasta, n), 'utf8').match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '']) : [];
  for (const [n, fm] of ler('portfolio')) {
    if (!/^status:\s*\S/m.test(fm)) erros.push(`portfolio/${n}: projeto sem status`);
    if (!/^data:\s*\S/m.test(fm)) erros.push(`portfolio/${n}: projeto sem data`);
  }
  for (const [n, fm] of ler('biblioteca')) {
    const todo = fm.match(/^todo:\s*\[(.+)\]/m)?.[1];
    if (todo) avisos.push(`pendência em biblioteca/${n}: ${todo.replace(/"/g, '')}`);
  }
  // O que eu domino (src/data/dominio.json): nota de 0 a 5 em passos de meia estrela, ids únicos,
  // itens com página própria precisam do verbete em biblioteca/, e as notas ainda não confirmadas viram aviso.
  const arqDominio = path.resolve('src/data/dominio.json');
  if (fs.existsSync(arqDominio)) {
    const dominio = JSON.parse(fs.readFileSync(arqDominio, 'utf8'));
    const ids = new Set();
    for (const c of dominio.categorias ?? []) for (const i of c.itens ?? []) {
      if (ids.has(i.id)) erros.push(`dominio.json: item repetido: ${i.id}`);
      ids.add(i.id);
      if (typeof i.nota !== 'number' || i.nota < 0 || i.nota > 5 || (i.nota * 2) % 1) erros.push(`dominio.json: nota inválida em ${i.id}: ${i.nota} (use 0 a 5, de meia em meia)`);
      if (!i.nome || !i.frase) erros.push(`dominio.json: ${i.id} sem nome ou frase`);
      if (i.pagina && !fs.existsSync(path.join('biblioteca', `${i.id}.md`))) erros.push(`dominio.json: ${i.id} marcado com página própria, mas biblioteca/${i.id}.md não existe`);
    }
    // Sem cadeia: o destino de um redirecionamento nunca é outro endereço que também redireciona.
    for (const [de, para] of Object.entries(REDIRECIONAMENTOS)) {
      const destino = para.replace(/#.*$/, '');
      if (REDIRECIONAMENTOS[destino]) erros.push(`redirecionamentos.json: ${de} aponta para ${para}, que também redireciona (aponte direto para ${REDIRECIONAMENTOS[destino]})`);
    }
    // "confirmada": true marca a nota que o Felipe já validou; com rascunho, as demais são sugestão.
    const itens = (dominio.categorias ?? []).flatMap((c) => c.itens ?? []);
    for (const i of itens) if ('confirmada' in i && typeof i.confirmada !== 'boolean') erros.push(`dominio.json: confirmada em ${i.id} deve ser true ou false`);
    const sugeridas = itens.filter((i) => !i.confirmada).length;
    if (dominio.rascunho && sugeridas) avisos.push(`dominio.json: ${sugeridas} de ${itens.length} notas de O que eu domino ainda são sugestão (marque confirmada: true em cada uma, ou troque rascunho para false quando confirmar todas)`);
  }
  // Currículo em PDF: gerado dos mesmos dados do site (npm run curriculo). Se alguma fonte mudou depois do PDF, avisa.
  const pdf = path.resolve('public/curriculo-felipe-venturini.pdf');
  if (fs.existsSync(pdf)) {
    const fontesCv = ['sobre.md', 'src/data/curriculo.json', 'src/config.ts', 'src/data/ia-hoje.json', 'src/data/dominio.json', 'scripts/curriculo/curriculo.html', 'scripts/curriculo/gerar.mjs', 'portfolio/canais-de-midia-numa-tabela.md'];
    const velhas = fontesCv.filter((f) => fs.existsSync(f) && fs.statSync(f).mtimeMs > fs.statSync(pdf).mtimeMs + 1000);
    if (velhas.length) avisos.push(`currículo em PDF desatualizado (mudou depois dele: ${velhas.join(', ')}); rode npm run curriculo`);
  }
  return { erros, avisos };
}

// Contraste do texto pequeno (tokens de cor do CSS contra o fundo, mínimo 4,5:1) e foco visível.
function acessibilidadeCss() {
  const erros = [];
  const css = fs.readFileSync(path.resolve('src/styles.css'), 'utf8');
  const token = (n) => css.match(new RegExp(`--${n}:\\s*(#[0-9a-fA-F]{6})`))?.[1];
  const lum = (hex) => { const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const fundo = token('bg');
  for (const n of ['ink', 'ink-dim', 'ink-muted', 'amber']) {
    const cor = token(n);
    if (!cor || !fundo) continue;
    const [a, b] = [lum(cor), lum(fundo)].sort((x, y) => y - x);
    const razao = (a + 0.05) / (b + 0.05);
    if (razao < 4.5) erros.push(`contraste: --${n} (${cor}) sobre --bg tem ${razao.toFixed(2)}:1, abaixo de 4,5:1`);
  }
  if (!/:focus-visible\s*\{[^}]*outline/.test(css)) erros.push('foco: falta uma regra :focus-visible com outline em src/styles.css');
  return erros;
}

const SITE = 'https://felipe.venturini.me';

// Trilha de navegação (BreadcrumbList) no JSON-LD: toda página indexável tem uma, menos a home (a raiz e /en/).
// ListItem com position 1, 2, 3..., name preenchido, item com URL do próprio site que existe no build, na forma
// da canonical, e o último item é a própria página.
export function trilha(dist, arquivo, html) {
  const rel = '/' + path.relative(dist, arquivo).replace(/index\.html$/, '');
  if (/<meta name="robots" content="[^"]*noindex/.test(html) || rel === '/' || rel === '/en/' || arquivo.endsWith(`${path.sep}404.html`)) return [];
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  const listas = [];
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    let o; try { o = JSON.parse(json); } catch { continue; }
    const andar = (x) => { if (Array.isArray(x)) return x.forEach(andar); if (x && typeof x === 'object') { if (x['@type'] === 'BreadcrumbList') listas.push(x); Object.values(x).forEach(andar); } };
    andar(o);
  }
  if (!listas.length) return [`${rel}: sem BreadcrumbList no JSON-LD`];
  if (listas.length > 1) return [`${rel}: ${listas.length} BreadcrumbList no JSON-LD (o certo é uma)`];
  const erros = [];
  const itens = listas[0].itemListElement ?? [];
  if (itens.length < 2) erros.push(`${rel}: BreadcrumbList com menos de 2 itens`);
  itens.forEach((x, i) => {
    if (x['@type'] !== 'ListItem') erros.push(`${rel}: item ${i + 1} da trilha não é ListItem`);
    if (x.position !== i + 1) erros.push(`${rel}: item ${i + 1} da trilha com position ${x.position}`);
    if (!String(x.name ?? '').trim()) erros.push(`${rel}: item ${i + 1} da trilha sem name`);
    const u = typeof x.item === 'string' ? x.item : x.item?.['@id'];
    if (!u) { if (i < itens.length - 1) erros.push(`${rel}: item ${i + 1} da trilha sem URL`); return; }
    if (!u.startsWith(`${SITE}/`) || !u.endsWith('/')) erros.push(`${rel}: item ${i + 1} da trilha fora da forma da canonical: ${u}`);
    else if (!fs.existsSync(path.join(dist, decodeURIComponent(u.slice(SITE.length)), 'index.html'))) erros.push(`${rel}: item ${i + 1} da trilha aponta para página que não existe: ${u}`);
    if (i === itens.length - 1 && canonical && u !== canonical) erros.push(`${rel}: último item da trilha (${u}) diferente da canonical (${canonical})`);
  });
  return erros;
}

// Links que abrem em nova guia: aria-label com o texto do link e o aviso "abre em nova guia";
// seta ↗ solta dentro do link vira decorativa (aria-hidden). Links com aria-label próprio ficam como estão.
const decodificarTexto = (t) => t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
export function novaGuia(html) {
  return html.replace(/<a\b([^>]*\btarget="_blank"[^>]*)>([\s\S]*?)<\/a>/g, (m, attrs, dentro) => {
    const guardados = [];
    let corpo = dentro.replace(/<span aria-hidden="true">[\s\S]*?<\/span>/g, (x) => `\u0000${guardados.push(x) - 1}\u0000`);
    corpo = corpo.replace(/\s?[↗](?![^<]*>)/g, (x) => `${x.startsWith(' ') ? ' ' : ''}<span aria-hidden="true">↗</span>`);
    corpo = corpo.replace(/\u0000(\d+)\u0000/g, (_, i) => guardados[+i]);
    if (/\baria-label=/.test(attrs) || /\bdata-en=/.test(attrs)) return `<a${attrs}>${corpo}</a>`;
    const texto = decodificarTexto(corpo.replace(/<span aria-hidden="true">[\s\S]*?<\/span>/g, '').replace(/<[^>]+>/g, ' ')).replace(/[↗→↓]/g, '').replace(/\s+/g, ' ').trim();
    if (!texto) return `<a${attrs}>${corpo}</a>`;
    const rotulo = `${texto} (abre em nova guia)`.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
    return `<a${attrs} aria-label="${rotulo}">${corpo}</a>`;
  });
}

export function revisar(dist, { reescrever = true } = {}) {
  const avisos = [];
  const erros = [];
  const vistos = { titulo: new Map(), descricao: new Map(), h1: new Map() };
  for (const arquivo of htmls(dist)) {
    let html = fs.readFileSync(arquivo, 'utf8');
    if (ehRedirecionamento(html)) {
      erros.push(...redirecionamento(dist, '/' + path.relative(dist, arquivo).replace(/index\.html$/, ''), html));
      continue;
    }
    if (reescrever) {
      // email_off: a ofuscação de e-mail da Cloudflare troca o endereço por um script; sem JavaScript ele some.
      // Os comentários pedem para ela deixar o e-mail como texto real (e o mailto: funcionando).
      const semOfuscar = (h) => h.includes('<!--email_off-->') ? h : h.replace(/<body([^>]*)>/, '<body$1><!--email_off-->').replace(/<\/body>/, '<!--/email_off--></body>');
      const novo = semOfuscar(novaGuia(barraFinal(dist, html)));
      if (novo !== html) fs.writeFileSync(arquivo, (html = novo));
    }
    erros.push(...linksExternos(dist, arquivo, html));
    erros.push(...enderecos(dist, arquivo, html));
    erros.push(...cabecalhos(dist, arquivo, html));
    erros.push(...trilha(dist, arquivo, html));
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
      erros.push(...qualidade(dist, rel, html));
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
  erros.push(...listagens(dist));
  avisos.push(...fila().avisos);
  const fc = fontesConteudo();
  erros.push(...fc.erros, ...acessibilidadeCss());
  avisos.push(...fc.avisos);
  return { avisos, erros };
}

// Integração do Astro: roda no fim do build.
export const paginas = {
  name: 'paginas',
  hooks: {
    'astro:build:done': ({ dir, logger }) => {
      const { avisos, erros } = revisar(fileURLToPath(dir));
      const { agendados } = fila();
      logger.info(`fila de artigos: ${agendados.length} agendado(s)${agendados.length ? ` (${agendados.map((a) => a.data.toISOString().slice(0, 10)).join(', ')})` : ''}`);
      if (avisos.length) avisos.forEach((a) => logger.warn(a));
      else logger.info('títulos, descrições, <h1> e JSON-LD dentro do esperado em todas as páginas');
      if (erros.length) {
        erros.forEach((e) => logger.error(e));
        throw new Error(`${erros.length} problema(s) de link ou de endereço (ver acima)`);
      }
      logger.info('artigos e tutoriais publicados aparecem nas listagens');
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
