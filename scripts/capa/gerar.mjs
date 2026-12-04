// Gera as capas dos artigos (JPG 1600x900) a partir do molde capa.html, com o Chrome sem janela.
// Uso: node scripts/capa/gerar.mjs            (gera todas as capas de capas.json)
//      node scripts/capa/gerar.mjs 15-12      (só as que tiverem "15-12" no nome do arquivo)
// Precisa do Google Chrome instalado. Outro caminho: CHROME=/caminho/do/chrome node scripts/capa/gerar.mjs
import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const aqui = dirname(fileURLToPath(import.meta.url));
const raiz = resolve(aqui, '../..');
const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
if (!existsSync(chrome)) throw new Error(`Chrome não encontrado em ${chrome}. Use CHROME=/caminho/do/chrome.`);

const filtro = process.argv[2];
const capas = JSON.parse(readFileSync(join(aqui, 'capas.json'), 'utf8')).filter((c) => !filtro || c.arquivo.includes(filtro));

for (const c of capas) {
  const url = pathToFileURL(join(aqui, 'capa.html'));
  for (const k of ['titulo', 'destaque', 'data', 'tema']) if (c[k]) url.searchParams.set(k, c[k]);
  const png = join(tmpdir(), `capa-${process.pid}.png`);
  execFileSync(chrome, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
    '--force-device-scale-factor=1', '--window-size=1600,900', '--virtual-time-budget=4000',
    `--screenshot=${png}`, url.href,
  ], { stdio: 'ignore' });
  const jpg = join(raiz, 'public/capas', c.arquivo);
  // sips já vem no macOS e converte para JPG com qualidade 86.
  execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '86', png, '--out', jpg], { stdio: 'ignore' });
  rmSync(png, { force: true });
  console.log(`ok  public/capas/${c.arquivo}`);
}
