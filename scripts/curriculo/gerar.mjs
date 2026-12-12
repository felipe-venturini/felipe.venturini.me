// Gera public/curriculo-felipe-venturini.pdf a partir de curriculo.html (A4, sem cabeçalho do navegador),
// preenchendo o modelo com os mesmos dados do site, para o currículo não desatualizar:
//   abertura do sobre.md · contato do src/config.ts · números do src/data/ia-hoje.json ·
//   habilidades (nota 4 ou mais) do src/data/dominio.json · caso de mídia só se a página do portfólio estiver publicada.
// Uso: npm run curriculo. Usa o Google Chrome instalado (modo headless); sem ele, tenta o Playwright.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';

const raiz = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const ler = (f) => fs.readFileSync(path.join(raiz, f), 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const semMd = (s) => s.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const mesAno = (iso) => { const [a, m] = iso.split('-'); return `${MESES[+m - 1]}/${a}`; };
const dataBR = (iso) => iso.split('-').reverse().join('/');

// Abertura: as duas frases do sobre.md que começam em "Domino".
const sobre = ler('sobre.md').replace(/^---[\s\S]*?---\s*/, '');
const intro = semMd(sobre.split('\n').find((l) => l.includes('Domino')) ?? '');
const frase = intro.slice(intro.indexOf('Domino')).split(/(?<=\.)\s/).slice(0, 2).join(' ');

// Contato: lido do src/config.ts (sem telefone).
const config = ler('src/config.ts');
const campo = (n) => config.match(new RegExp(`\\b${n}:\\s*'([^']*)'`))?.[1] ?? '';
const semProto = (u) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
const contato = ['São Paulo, Brasil',
  campo('url') && `<a href="${campo('url')}/">${semProto(campo('url'))}</a>`,
  campo('email') && `<a href="mailto:${campo('email')}">${campo('email')}</a>`,
  campo('linkedin') && `<a href="${campo('linkedin')}">${semProto(campo('linkedin'))}</a>`,
  campo('github') && `<a href="${campo('github')}">${semProto(campo('github'))}</a>`,
].filter(Boolean).join(' · ');

// IA Hoje: datas e números da fonte única.
const ia = JSON.parse(ler('src/data/ia-hoje.json'));
const iaHoje = `<strong>IA Hoje</strong> (no ar desde ${mesAno(ia.noArDesde)}${ia.emVideoDesde ? `, em vídeo desde ${mesAno(ia.emVideoDesde)}` : ''}): `
  + `laboratório público de produção de vídeo e áudio com IA. Jornal diário ${esc(ia.automacao)}, no ${ia.canais.join(', ').replace(/, ([^,]*)$/, ' e $1')}. `
  + `${esc(ia.videosPublicados.replace(/^c/, 'C'))} vídeos, ${ia.youtube.visualizacoes} visualizações e ${ia.youtube.horasAssistidas} horas assistidas no YouTube (até ${dataBR(ia.numerosAte)}). Construído e realizado com a Sioux.`;
const imprensa = ia.imprensa.filter((i) => i.confirmada && i.data).slice(0, 3)
  .map((i) => `<li>${esc(i.veiculo)}, ${dataBR(i.data)}: ${esc(i.curto ?? i.angulo)}.</li>`).join('');

// Habilidades: nota 4 ou mais, por área; nota 5 em negrito.
const dominio = JSON.parse(ler('src/data/dominio.json'));
const habilidades = dominio.categorias.map((c) => {
  const itens = c.itens.filter((i) => i.nota >= 4).sort((a, b) => b.nota - a.nota);
  return itens.length ? `<p><b>${esc(c.nome)}:</b> ${itens.map((i) => (i.nota === 5 ? `<b>${esc(i.nome)}</b>` : esc(i.nome))).join(', ')}.</p>` : '';
}).join('');

// Caso de mídia: só com link quando a página do portfólio estiver publicada (sem rascunho: true).
const arqCaso = path.join(raiz, 'portfolio/canais-de-midia-numa-tabela.md');
const casoPublicado = fs.existsSync(arqCaso) && !/^rascunho:\s*true/m.test(fs.readFileSync(arqCaso, 'utf8'));
const caso = casoPublicado
  ? 'Caso em linhas gerais: canais de mídia numa tabela só (felipe.venturini.me/portfolio/canais-de-midia-numa-tabela/).'
  : 'Dados de vários canais de mídia numa tabela única, atualizada todo dia.';

const html = ler('scripts/curriculo/curriculo.html')
  .replace('{{FRASE}}', esc(frase)).replace('{{CONTATO}}', contato).replace('{{IA_HOJE}}', iaHoje)
  .replace('{{HABILIDADES}}', habilidades).replace('{{IMPRENSA}}', imprensa).replace('{{CASO_MIDIA}}', caso);
if (/\{\{\w+\}\}/.test(html)) throw new Error('curriculo.html: marcador sem preencher');
if (/—/.test(html)) throw new Error('currículo com travessão');

const tmp = path.join(os.tmpdir(), `curriculo-${process.pid}.html`);
fs.writeFileSync(tmp, html);
const saida = path.join(raiz, 'public/curriculo-felipe-venturini.pdf');
const chrome = ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium']
  .find((c) => fs.existsSync(c));
try {
  if (chrome) {
    execFileSync(chrome, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${saida}`, `file://${tmp}`], { stdio: 'ignore' });
  } else {
    const { chromium } = await import('playwright');
    const b = await chromium.launch();
    const p = await b.newPage();
    await p.goto(`file://${tmp}`);
    await p.pdf({ path: saida, format: 'A4', printBackground: true, preferCSSPageSize: true });
    await b.close();
  }
} finally {
  fs.rmSync(tmp, { force: true });
}
console.log(`currículo gerado: ${path.relative(raiz, saida)}`);
