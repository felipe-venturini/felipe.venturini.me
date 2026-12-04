import { SITE } from '../config';
import { publicados } from '../lib';
export async function GET() {
  const [artigos, tutoriais, biblioteca, portfolio] = await Promise.all(['artigos', 'tutoriais', 'biblioteca', 'portfolio'].map((c) => publicados(c as any)));
  const l = (arr: any[], base: string) => arr.map((e) => `- [${e.data.titulo}](${SITE.url}/${base}/${e.id}.md): ${e.data.descricao}`).join('\n');
  const txt = `# ${SITE.nome}

> ${SITE.descricao} Site pessoal em português (Brasil). Cada página tem uma versão em markdown (troque o final da URL por .md). O texto completo de tudo está em ${SITE.url}/llms-full.txt e o código-fonte em ${SITE.repo}.

- [Sobre](${SITE.url}/sobre.md): quem escreve e como este site é feito

## Artigos

${l(artigos, 'artigos')}

## Tutoriais

${l(tutoriais, 'tutoriais')}

## Opcional

- [Biblioteca](${SITE.url}/biblioteca): ${biblioteca.length} ferramentas e práticas que eu uso
- [Portfólio](${SITE.url}/portfolio): ${portfolio.length} projetos construídos com IA
`;
  return new Response(txt, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
