// Cursos e certificados (src/data/certificados.json). Miniatura e PDF só aparecem se o arquivo existir
// em public/certificados/ (slug.jpg, slug.png, slug.pdf): faltando, o cartão mostra só o selo da instituição.
import fs from 'node:fs';
import lista from './data/certificados.json';
export type Certificado = (typeof lista)[number] & { validacao?: string };
const existe = (arq: string) => fs.existsSync(`public/certificados/${arq}`);
// Largura e altura reais da miniatura (recortada no limite do certificado, cada uma com sua proporção).
function medidas(arq: string): { w: number; h: number } {
  const b = fs.readFileSync(`public/certificados/${arq}`);
  if (b[0] === 0x89) return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) }; // PNG
  for (let i = 2; i < b.length; ) { // JPEG: procura o marcador SOF
    const m = b[i + 1], len = b.readUInt16BE(i + 2);
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return { w: b.readUInt16BE(i + 7), h: b.readUInt16BE(i + 5) };
    i += 2 + len;
  }
  return { w: 1000, h: 706 };
}
const VALIDADORES: Record<string, string> = { Alura: 'na Alura', 'IBM SkillsBuild': 'na IBM', 'LinkedIn Learning': 'no LinkedIn' };
const fuso = { timeZone: 'America/Sao_Paulo' } as const;
const dia = (d: string) => new Date(`${d}T12:00:00-03:00`);
export const certificados = (lista as Certificado[]).map((c) => {
  const imagem = existe(`${c.slug}.jpg`) ? `/certificados/${c.slug}.jpg` : existe(`${c.slug}.png`) ? `/certificados/${c.slug}.png` : null;
  const pdf = c.pdf && existe(`${c.slug}.pdf`) ? `/certificados/${c.slug}.pdf` : null;
  const tamanho = imagem ? medidas(imagem.replace('/certificados/', '')) : null;
  const mesAno = dia(c.data).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric', ...fuso });
  const dataBR = dia(c.data).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', ...fuso });
  // Rótulo e domínio da validação: "Validar na Alura", "Validar na IBM", "Validar no LinkedIn".
  const validador = c.validacao ? (VALIDADORES[c.instituicao] ?? `na ${c.instituicao}`) : null;
  const dominioValidacao = c.validacao ? new URL(c.validacao).hostname.replace(/^(www|students\.yourlearning|cursos)\./, '') : null;
  return { ...c, imagem, tamanho, pdfUrl: pdf, mesAno, dataBR, validador, dominioValidacao };
});
const anos = certificados.map((c) => +c.data.slice(0, 4));
export const resumoCertificados = { total: certificados.length, de: Math.min(...anos), ate: Math.max(...anos) };
