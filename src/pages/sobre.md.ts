import { semLinksFuturos } from '../datas.mjs';
import { SITE } from '../config';
import { sobreMd } from '../curriculo-md';
// Versão .md do Sobre, na ordem da página: cabeçalho, resumo, seções do currículo e o fim do sobre.md.
export const GET = () => new Response(semLinksFuturos(sobreMd(SITE)), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
