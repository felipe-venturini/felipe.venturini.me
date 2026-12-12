import { semLinksFuturos } from '../datas.mjs';
import fs from 'node:fs';
import { SITE } from '../config';
import dados from '../data/dominio.json';
// Versão .md do Sobre: o sobre.md com o bloco "O que eu domino" (nota 5) logo antes de Trajetória, como na página.
export const GET = () => {
  const md = fs.readFileSync('sobre.md', 'utf8');
  const itens = dados.categorias.flatMap((c: any) => c.itens).filter((i: any) => i.nota === 5);
  const bloco = `## O que eu domino\n\nAs ferramentas que eu uso todo dia e ensino, com nota 5 de 5 na minha autoavaliação:\n\n${itens.map((i: any) => `- [${i.nome}](${SITE.url}/habilidades/#${i.id}): ${i.frase}`).join('\n')}\n\nTudo o que eu domino, com notas de 0 a 5: ${SITE.url}/habilidades/\n\n`;
  const texto = md.includes('## Trajetória') ? md.replace('## Trajetória', bloco + '## Trajetória') : md + '\n' + bloco;
  return new Response(semLinksFuturos(texto), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
