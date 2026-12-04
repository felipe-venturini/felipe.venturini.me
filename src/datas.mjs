// Datas com hora e fuso, compartilhadas pelo site (src/) e pelo sitemap (astro.config.mjs).
import { execFileSync } from 'node:child_process';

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
