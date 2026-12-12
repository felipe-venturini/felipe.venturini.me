import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import fs from 'node:fs';
import { comHora, modificado, ultimoCommit, rehypeSoPublicados } from './src/datas.mjs';
import { paginas } from './scripts/paginas.mjs';

const SITE = 'https://felipe.venturini.me';

// lastmod do sitemap: o mesmo valor do article:modified_time e do dateModified
// (hora do último commit do arquivo, ver src/datas.mjs).
function datas() {
  const mapa = new Map();
  const frontmatter = (arquivo) => fs.readFileSync(arquivo, 'utf8').match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
  const campo = (fm, nome) => fm.match(new RegExp(`^${nome}:\\s*['"]?([0-9T:+\\-]+)`, 'm'))?.[1];
  const registrar = (arquivo, url) => {
    const fm = frontmatter(arquivo);
    const publicado = comHora(campo(fm, 'data') ?? campo(fm, 'atualizado'));
    if (publicado) mapa.set(url, modificado(arquivo, publicado, campo(fm, 'atualizado')));
  };
  // a pasta biblioteca/ é publicada em /habilidades/
  const URL_DA_PASTA = { biblioteca: 'habilidades' };
  for (const pasta of ['artigos', 'tutoriais', 'biblioteca']) {
    if (!fs.existsSync(pasta)) continue;
    for (const f of fs.readdirSync(pasta).filter((f) => f.endsWith('.md'))) {
      registrar(`${pasta}/${f}`, `${SITE}/${URL_DA_PASTA[pasta] ?? pasta}/${f.replace(/^\d{4}-\d{2}-\d{2}-/, '').replace(/\.md$/, '')}/`);
    }
  }
  for (const pagina of ['sobre', 'privacidade', 'vamos-conversar']) if (fs.existsSync(`${pagina}.md`)) registrar(`${pagina}.md`, `${SITE}/${pagina}/`);
  for (const f of fs.readdirSync('portfolio').filter((f) => f.endsWith('.md'))) registrar(`portfolio/${f}`, `${SITE}/portfolio/${f.replace(/\.md$/, '')}/`);
  // Autores, listas, home e páginas montadas em .astro: o commit mais recente do arquivo da página ou do que ela lista.
  const agora = new Date();
  const maisRecente = (...ds) => ds.filter((d) => d && d <= agora).sort((a, b) => b - a)[0];
  const daSecao = (secao) => maisRecente(...[...mapa].filter(([u]) => u.startsWith(`${SITE}/${secao}/`)).map(([, d]) => d));
  for (const f of fs.existsSync('autores') ? fs.readdirSync('autores').filter((f) => f.endsWith('.md')) : []) {
    const d = ultimoCommit(`autores/${f}`); if (d) mapa.set(`${SITE}/autores/${f.replace(/\.md$/, '')}/`, d);
  }
  const paginas = {
    'artigos/': [ultimoCommit('src/pages/artigos/index.astro'), daSecao('artigos')],
    'tutoriais/': [ultimoCommit('src/pages/tutoriais/index.astro'), daSecao('tutoriais')],
    'portfolio/': [ultimoCommit('src/pages/portfolio/index.astro'), daSecao('portfolio')],
    'autores/': [ultimoCommit('src/pages/autores/index.astro'), daSecao('autores')],
    'habilidades/': [ultimoCommit('src/pages/habilidades/index.astro'), ultimoCommit('src/data/dominio.json')],
    'en/': [ultimoCommit('src/pages/en/index.astro'), ultimoCommit('src/data/ia-hoje.json')],
  };
  for (const [u, ds] of Object.entries(paginas)) { const d = maisRecente(...ds); if (d) mapa.set(`${SITE}/${u}`, d); }
  const home = maisRecente(ultimoCommit('src/pages/index.astro'), ultimoCommit('src/data/ia-hoje.json'), ...[...mapa.values()]);
  if (home) mapa.set(`${SITE}/`, home);
  // Fallback: o commit mais recente do site (nenhuma URL do sitemap fica sem lastmod).
  mapa.set('*', maisRecente(ultimoCommit('.'), home));
  return mapa;
}

// Além do sitemap-index.xml do plugin, publica /sitemap.xml (o endereço que muita ferramenta procura primeiro).
const sitemapXml = {
  name: 'sitemap-xml',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const origem = new URL('sitemap-0.xml', dir);
      if (fs.existsSync(origem)) fs.copyFileSync(origem, new URL('sitemap.xml', dir));
    },
  },
};
const lastmod = datas();
// Endereços antigos (Biblioteca, que virou Habilidades) que só redirecionam: fora do sitemap.
const redirecionados = Object.keys(JSON.parse(fs.readFileSync('./src/data/redirecionamentos.json', 'utf8')).mapa).map((de) => `${SITE}${de}`);

// Acessibilidade: todo link vindo do markdown ganha title (o texto do link e, nos externos,
// o domínio), e toda imagem sem texto alternativo ganha um a partir do nome do arquivo.
function rehypeTitulos() {
  const texto = (no) => no.type === 'text' ? no.value : (no.children ?? []).map(texto).join('');
  const visitar = (no) => {
    if (no.type === 'element' && no.tagName === 'a' && no.properties?.href && !no.properties.title) {
      const href = String(no.properties.href);
      const rotulo = texto(no).replace(/\s+/g, ' ').trim() || href;
      if (/^https?:\/\//.test(href)) {
        const dominio = new URL(href).hostname.replace(/^www\./, '');
        no.properties.title = `${rotulo} (${dominio})`;
      } else if (href.startsWith('mailto:')) {
        no.properties.title = `Enviar e-mail: ${rotulo}`;
      } else {
        no.properties.title = rotulo;
      }
    }
    // Link externo sempre abre em nova aba, com noopener e noreferrer somados ao rel que já existir.
    if (no.type === 'element' && no.tagName === 'a' && /^https?:\/\//.test(String(no.properties?.href ?? ''))) {
      no.properties.target = '_blank';
      const rel = [].concat(no.properties.rel ?? []).flatMap((r) => String(r).split(/\s+/)).filter(Boolean);
      no.properties.rel = [...new Set([...rel, 'noopener', 'noreferrer'])];
    }
    if (no.type === 'element' && no.tagName === 'img' && !no.properties?.alt) {
      const nome = String(no.properties?.src ?? '').split('/').pop()?.replace(/\.[a-z0-9]+$/i, '').replace(/[-_]+/g, ' ');
      no.properties.alt = nome ? `Imagem: ${nome}` : 'Imagem';
    }
    (no.children ?? []).forEach(visitar);
  };
  return (arvore) => visitar(arvore);
}

export default defineConfig({
  site: SITE,
  // Endereço único: sempre com barra no final, igual à canonical, ao sitemap e aos links internos.
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap({
    filter: (pagina) => !pagina.includes('/404') && !redirecionados.includes(pagina),
    serialize(item) {
      const d = lastmod.get(item.url) ?? lastmod.get('*');
      if (d) item.lastmod = d.toISOString();
      return item;
    },
  }), sitemapXml, paginas],
  markdown: { shikiConfig: { theme: 'github-dark' }, processor: unified({ rehypePlugins: [rehypeSoPublicados, rehypeTitulos] }) },
});
