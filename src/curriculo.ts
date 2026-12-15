// Currículo do Sobre: tudo sai de src/data/curriculo.json (o mesmo arquivo que gera o PDF), mais
// imprensa (ia-hoje.json e imprensa.json), cursos (certificados.ts) e competências (dominio.json).
// A página (Curriculo.astro) e a versão .md (sobre.md.ts, llms-full) leem daqui, na mesma ordem.
import cv from './data/curriculo.json';
import iaHoje from './data/ia-hoje.json';
import outras from './data/imprensa.json';
import dominio from './data/dominio.json';
import { certificados } from './certificados';
import { dataBR } from './lib';

export const cabecalho = cv.cabecalho;
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
export const mesAno = (d: string | null) => (d === null ? 'atual' : d.length === 4 ? d : `${MESES[+d.slice(5, 7) - 1]}/${d.slice(0, 4)}`);
export const periodo = (ini: string, fim: string | null) => `${mesAno(ini)} a ${mesAno(fim)}`;

export const experiencia = cv.experiencia.map((e) => ({
  ...e, url: (e as { url?: string }).url, periodo: periodo(e.inicio, e.fim),
  cargos: e.cargos.map((c) => ({ ...c, periodo: periodo(c.inicio, c.fim) })),
}));
export const leitura = cv.leitura;
export const frentes = cv.frentes;
export const formacao = cv.formacao.map((f) => ({ ...f, periodo: `${f.inicio} a ${f.fim}` }));
export const projetos = cv.projetos;
export const publicacoes = (cv.publicacoes as { titulo: string; veiculo: string; veiculoUrl: string; data: string; url: string; nota?: string }[]).map((p) => ({ ...p, quando: dataBR(new Date(`${p.data}T12:00:00-03:00`)), ano: +p.data.slice(0, 4), dominio: new URL(p.url).hostname.replace(/^www\./, '') }))
  .sort((a, b) => b.data.localeCompare(a.data));

// Competências: notas 5 e 4 de dominio.json, por categoria, nota 5 primeiro.
type ItemDominio = { id: string; nome: string; nota: number; frase: string };
export const competencias = (dominio.categorias as { id: string; nome: string; itens: ItemDominio[] }[])
  .map((c) => ({ nome: c.nome, itens: c.itens.filter((i) => i.nota >= 4).sort((a, b) => b.nota - a.nota) }))
  .filter((c) => c.itens.length);

// Imprensa e participações, da mais recente para a mais antiga.
const desc = <T extends { chave: string }>(a: T, b: T) => b.chave.localeCompare(a.chave);
export const imprensa = [
  ...[...iaHoje.imprensa, ...outras.outras].filter((m) => m.confirmada && m.data).map((m) => ({
    chave: m.data, ano: +m.data.slice(0, 4), titulo: m.veiculo, url: m.url as string | undefined,
    quando: dataBR(new Date(`${m.data}T12:00:00-03:00`)), data: m.data,
    texto: m.angulo.charAt(0).toUpperCase() + m.angulo.slice(1) + (/[”.]$/.test(m.angulo) ? '' : '.'),
    dominio: new URL(m.url).hostname.replace(/^www\./, ''),
    extra: (m as { extra?: { rotulo: string; url: string } }).extra,
  })),
  ...cv.participacoes.map((p) => ({ chave: p.data, ano: +p.data.slice(0, 4), titulo: p.titulo, url: undefined, quando: p.local ?? p.data, data: p.data, texto: p.texto, dominio: '', extra: undefined })),
].sort(desc);
export const cursos = certificados.map((c) => ({ ...c, chave: c.data, ano: +c.data.slice(0, 4) })).sort(desc);
export const porAno = <T extends { ano: number }>(itens: T[]) =>
  itens.reduce<{ ano: number; itens: T[] }[]>((g, i) => {
    const u = g[g.length - 1];
    if (u && u.ano === i.ano) u.itens.push(i); else g.push({ ano: i.ano, itens: [i] });
    return g;
  }, []);

// Links em markdown e negrito dentro dos textos: viram HTML com title na página.
const escapa = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const mdHtml = (s: string) => escapa(s)
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, t, u) => `<a href="${u}" title="${t}">${t}</a>`);
const abs = (s: string, site: string) => s.replace(/\]\(\//g, `](${site}/`);

// Versão markdown das seções do currículo, na ordem da página (o resumo e o fim vêm do sobre.md).
export const curriculoMd = (site: string) => {
  const b: string[] = [];
  b.push(`## Experiência profissional\n\n${leitura}\n\n${experiencia.map((e) => `### ${e.url ? `[${e.empresa}](${e.url})` : e.empresa} (${e.periodo})\n\n${e.cargos.map((c) => `- **${c.cargo}** (${c.periodo})${c.bullets.length ? `: ${c.bullets.map((x) => abs(x, site)).join(' ')}` : ''}`).join('\n')}`).join('\n\n')}`);
  b.push(`## Competências\n\n${frentes.map((f) => `- ${abs(f, site)}`).join('\n')}\n\nFerramentas com nota 5 e 4 na minha autoavaliação (de 0 a 5; nota 5 em negrito):\n\n${competencias.map((c) => `- **${c.nome}:** ${c.itens.map((i) => (i.nota === 5 ? `**[${i.nome}](${site}/habilidades/#${i.id})**` : `[${i.nome}](${site}/habilidades/#${i.id})`)).join(', ')}`).join('\n')}\n\nTudo, com notas de 0 a 5: ${site}/habilidades/`);
  if (formacao.length) b.push(`## Formação acadêmica\n\n${formacao.map((f) => `- **${f.curso}**, ${f.instituicao} (${f.periodo}).`).join('\n')}`);
  b.push(`## Cursos e certificações\n\n${porAno(cursos).map((g) => `### ${g.ano}\n\n${g.itens.map((c) => `- **${c.titulo}**, ${c.instituicao} (${c.tipo}, ${c.carga}, ${c.dataBR})${c.validacao ? `: [validar ${c.validador}](${c.validacao})` : ''}${c.pdfUrl ? ` · [PDF](${site}${c.pdfUrl})` : ''}`).join('\n')}`).join('\n\n')}`);
  b.push(`## Imprensa e participações\n\n${porAno(imprensa).map((g) => `### ${g.ano}\n\n${g.itens.map((m) => `- ${m.url ? `[${m.titulo}](${m.url})` : `**${m.titulo}**`}, ${m.quando}: ${m.texto}${m.extra ? ` [${m.extra.rotulo}](${m.extra.url})` : ''}`).join('\n')}`).join('\n\n')}`);
  if (publicacoes.length) b.push(`## Artigos e publicações\n\n${publicacoes.map((p) => `- [${p.titulo}](${p.url}), ${p.veiculo}, ${p.quando}.${p.nota ? ` ${p.nota}` : ''}`).join('\n')}`);
  b.push(`## Projetos próprios\n\n${projetos.map((p) => `- **[${p.nome}](${p.href.startsWith('http') ? p.href : site + p.href})** (${p.status.charAt(0).toLowerCase() + p.status.slice(1)}): ${p.texto}`).join('\n')}`);
  return b.join('\n\n') + '\n';
};
