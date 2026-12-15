// Sobre em markdown (página /sobre.md e llms-full.txt): o sobre.md dividido em resumo (primeiro parágrafo)
// e fim (como eu penso, princípios, este site), com o currículo de src/curriculo.ts no meio.
import fs from 'node:fs';
import { cabecalho, curriculoMd } from './curriculo';
type Site = { url: string; email?: string; linkedin?: string; github?: string; whatsapp?: string };
export const sobreMd = (site: Site, comTitulo = true) => {
  const md = fs.readFileSync('sobre.md', 'utf8').replace(/^---[\s\S]*?---\s*/, '');
  const corte = md.indexOf('\n\n');
  const [resumo, fim] = corte > 0 ? [md.slice(0, corte).trim(), md.slice(corte).trim()] : [md.trim(), ''];
  const contatos = [site.email && `[${site.email}](mailto:${site.email})`, site.linkedin && `[LinkedIn](${site.linkedin})`, site.github && `[GitHub](${site.github})`, site.whatsapp && `[WhatsApp](${site.whatsapp})`, `[Currículo em PDF](${site.url}/curriculo-felipe-venturini.pdf)`, `[Vamos conversar](${site.url}/vamos-conversar/)`, `[English](${site.url}/en/)`].filter(Boolean).join(' · ');
  const topo = `${comTitulo ? '# Felipe Venturini\n\n' : ''}${cabecalho.cargo} · ${cabecalho.cidade}\n\n${contatos}\n\n`;
  return `${topo}## Resumo profissional\n\n${resumo}\n\n${curriculoMd(site.url)}\n${fim}\n`;
};
