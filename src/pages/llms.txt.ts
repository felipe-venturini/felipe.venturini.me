import { SITE } from '../config';
import { getCollection } from 'astro:content';
import { publicados } from '../lib';
export async function GET() {
  const [artigos, tutoriais, biblioteca, portfolio] = await Promise.all(['artigos', 'tutoriais', 'biblioteca', 'portfolio'].map((c) => publicados(c as any)));
  const autores = (await getCollection('autores')).sort((a, b) => a.data.nome.localeCompare(b.data.nome, 'pt-BR'));
  const l = (arr: any[], base: string) => arr.map((e) => `- [${e.data.titulo}](${SITE.url}/${base}/${e.id}.md): ${e.data.descricao}`).join('\n');
  const txt = `# ${SITE.nome}

> ${SITE.descricao} Site pessoal em português (Brasil). Cada página tem uma versão em markdown (troque o final da URL por .md). O texto completo de tudo está em ${SITE.url}/llms-full.txt e o código-fonte em ${SITE.repo}. Licença: textos e imagens sob CC BY-ND 4.0 (cite autor, título e link da URL original; não publique versões alteradas); código, inclusive os exemplos dos tutoriais, sob MIT. Detalhes em ${SITE.repo}/blob/main/LICENSE-CONTENT.md.

- [Sobre](${SITE.url}/sobre.md): quem escreve, trajetória, projetos e princípios
- [Início](${SITE.url}/index.md): quem é, o que faz, páginas do site e como falar comigo
- [In English](${SITE.url}/en.md): resumo em inglês de quem é, IA Hoje, newsreel, Wefta e contato
- [Vamos conversar](${SITE.url}/vamos-conversar.md): assuntos, canais de contato, bios e kit para imprensa
- [Política de privacidade](${SITE.url}/privacidade.md): dados coletados (só com consentimento), cookies, LGPD e GDPR

## Artigos

Índice: ${SITE.url}/artigos.md


${l(artigos, 'artigos')}

## Tutoriais

Índice: ${SITE.url}/tutoriais.md


${l(tutoriais, 'tutoriais')}

## Habilidades

- [O que eu domino](${SITE.url}/habilidades.md): as ferramentas que eu uso de verdade, com nota de 0 a 5 para cada uma, por área
${l(biblioteca.sort((a: any, b: any) => a.data.titulo.localeCompare(b.data.titulo, 'pt-BR')), 'habilidades')}

## Autores

${autores.map((a) => `- [${a.data.nome}](${SITE.url}/autores/${a.id}.md): ${a.data.bio}`).join('\n')}

## Opcional

- [Portfólio](${SITE.url}/portfolio.md): ${portfolio.length} projetos construídos com IA, com o estado de cada um
${l(portfolio.filter((p: any) => p.data.pagina), 'portfolio')}
`;
  return new Response(txt, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
