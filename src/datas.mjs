// Datas com hora e fuso, compartilhadas pelo site (src/) e pelo sitemap (astro.config.mjs).
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';

// Data sem hora no frontmatter vira 8h30 de Brasília, o horário de publicação dos artigos.
export const HORA_PADRAO = 'T08:30:00-03:00';

export function comHora(valor) {
  if (valor == null || valor === '') return undefined;
  if (typeof valor === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(valor.trim())) return new Date(valor.trim() + HORA_PADRAO);
  const d = valor instanceof Date ? valor : new Date(valor);
  // O YAML lê "2026-12-08" como meia-noite UTC: isso é "só a data", não meia-noite.
  const soData = d.getUTCHours() === 0 && d.getUTCMinutes() === 0 && d.getUTCSeconds() === 0 && d.getUTCMilliseconds() === 0;
  return soData ? new Date(d.toISOString().slice(0, 10) + HORA_PADRAO) : d;
}

const commits = new Map();
// Hora do último commit que mexeu no arquivo (no GitHub Actions, exige checkout com fetch-depth: 0).
export function ultimoCommit(arquivo) {
  if (!commits.has(arquivo)) {
    let data = null;
    try {
      const saida = execFileSync('git', ['log', '-1', '--format=%cI', '--', arquivo], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
      if (saida) data = new Date(saida);
    } catch {}
    commits.set(arquivo, data);
  }
  return commits.get(arquivo);
}

// Última modificação: o commit mais recente do arquivo; sem commit, o campo `atualizado`;
// sem ele, a própria publicação. Nunca antes da publicação (texto agendado commitado antes do dia).
export function modificado(arquivo, publicado, atualizado) {
  const d = ultimoCommit(arquivo) ?? comHora(atualizado) ?? publicado;
  return d < publicado ? publicado : d;
}

// Links internos só para o que já está publicado: um artigo agendado não pode virar 404 em outra página.
// O build diário reconstrói o site, e o link aparece sozinho no dia da publicação.
const PASTAS = ['artigos', 'tutoriais', 'biblioteca', 'portfolio'];
export function naoPublicados(agora = new Date()) {
  const fora = new Set();
  if (process.env.PREVIA) return fora; // PREVIA=1 mostra agendados (só local)
  for (const pasta of PASTAS) {
    if (!fs.existsSync(pasta)) continue;
    for (const f of fs.readdirSync(pasta).filter((f) => f.endsWith('.md'))) {
      const fm = fs.readFileSync(`${pasta}/${f}`, 'utf8').match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
      const data = comHora(fm.match(/^data:\s*['"]?([0-9T:+\-]+)/m)?.[1]);
      if (/^rascunho:\s*true/m.test(fm) || (data && data > agora)) fora.add(`/${pasta === 'biblioteca' ? 'habilidades' : pasta}/${f.replace(/^\d{4}-\d{2}-\d{2}-/, '').replace(/\.md$/, '')}`);
    }
  }
  return fora;
}

// Normaliza um href interno para /pasta/slug (sem domínio, barra final, âncora ou .md).
export const caminhoInterno = (href) =>
  String(href).replace(/^https?:\/\/felipe\.venturini\.me/, '').replace(/[?#].*$/, '').replace(/\.md$/, '').replace(/\/$/, '');

// Markdown e texto puro (versões .md e llms-full.txt): [texto](/artigos/agendado) vira só "texto".
export function semLinksFuturos(md, fora = naoPublicados()) {
  if (!fora.size) return md;
  return md.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (todo, texto, href) => (fora.has(caminhoInterno(href)) ? texto : todo));
}

// HTML vindo do markdown: o <a> para um destino não publicado vira texto comum.
export function rehypeSoPublicados() {
  return (arvore) => {
    const fora = naoPublicados();
    if (!fora.size) return;
    const visitar = (no) => {
      (no.children ?? []).forEach((filho, i) => {
        if (filho.type === 'element' && filho.tagName === 'a' && fora.has(caminhoInterno(filho.properties?.href ?? ''))) {
          no.children[i] = { type: 'element', tagName: 'span', properties: {}, children: filho.children };
        }
        visitar(no.children[i]);
      });
    };
    visitar(arvore);
  };
}
