// Índices em markdown (home, artigos, tutoriais, portfólio e /en/): título, descrição e links, para leitura por pessoas e IAs.
import { SITE } from './config';
import { publicados, dataBR, dataCurta, proximoArtigo } from './lib';
import { mdResp } from './md';
import ia from './data/ia-hoje.json';

const item = (e: any, base: string) => `- [${e.data.titulo}](${SITE.url}/${base}/${e.id}/) (${dataBR(e.data.data)}, [markdown](${SITE.url}/${base}/${e.id}.md)): ${e.data.descricao}`;

export async function homeMd() {
  return mdResp(`# ${SITE.nome}

> ${SITE.posicionamento} ${SITE.url}/

Domino IA e dados: construo automação e produtos de IA em produção, ligando BI, ETL e mídia à decisão. Mostro os bastidores aqui e mantenho um laboratório de IA no ar todos os dias provando isso.

Estou aberto a conversar sobre posição em empresa e consultoria em automação com IA, BI e medição: [Vamos conversar](${SITE.url}/vamos-conversar/)${SITE.email ? ` · [${SITE.email}](mailto:${SITE.email})` : ''}.

## Páginas

- [Sobre](${SITE.url}/sobre/) ([markdown](${SITE.url}/sobre.md)): quem escreve, trajetória, projetos e princípios
- [Artigos](${SITE.url}/artigos/) ([markdown](${SITE.url}/artigos.md)): um artigo por semana, às terças, 8h30
- [Tutoriais](${SITE.url}/tutoriais/) ([markdown](${SITE.url}/tutoriais.md)): o passo a passo para repetir
- [Habilidades](${SITE.url}/habilidades/) ([markdown](${SITE.url}/habilidades.md)): o que eu domino, com nota de 0 a 5
- [Portfólio](${SITE.url}/portfolio/) ([markdown](${SITE.url}/portfolio.md)): laboratórios e projetos com IA
- [In English](${SITE.url}/en/) ([markdown](${SITE.url}/en.md)): resumo em inglês
- [Vamos conversar](${SITE.url}/vamos-conversar/) ([markdown](${SITE.url}/vamos-conversar.md)): assuntos e canais de contato

## IA Hoje em números

${ia.videosPublicados} vídeos publicados, ${ia.youtube.visualizacoes} visualizações e ${ia.youtube.horasAssistidas} horas assistidas no YouTube (${ia.fonte}, até ${dataCurta(ia.numerosAte)}).
`);
}

export async function artigosMd() {
  const a = await publicados('artigos');
  const p = await proximoArtigo();
  return mdResp(`# Artigos

> Bastidores com IA: um artigo por semana, toda terça às 8h30, sobre o que ${SITE.nome} constrói com IA. ${SITE.url}/artigos/

${p ? `Próximo artigo: ${p.texto}. ` : ''}Para acompanhar: [RSS](${SITE.url}/rss.xml) ou [LinkedIn](${SITE.linkedin}).

${a.map((e) => item(e, 'artigos')).join('\n') || 'Nenhum artigo publicado ainda.'}
`);
}

export async function tutoriaisMd() {
  const t = await publicados('tutoriais');
  return mdResp(`# Tutoriais

> O passo a passo para quem quiser repetir, com comandos e versões testadas. ${SITE.url}/tutoriais/

${t.map((e) => item(e, 'tutoriais')).join('\n') || 'Nenhum tutorial publicado ainda.'}
`);
}

export async function portfolioMd() {
  const todos = (await publicados('portfolio')).sort((a: any, b: any) => a.data.ordem - b.data.ordem);
  const linha = (i: any) => {
    const pagina = i.data.pagina ? `${SITE.url}/portfolio/${i.id}/` : i.data.link;
    const md = i.data.pagina ? ` ([markdown](${SITE.url}/portfolio/${i.id}.md))` : '';
    return `- [${i.data.titulo}](${pagina})${md}, ${i.data.status}: ${i.data.resumo ?? i.data.descricao}`;
  };
  const labs = todos.filter((i: any) => i.data.grupo !== 'Trabalho');
  const casos = todos.filter((i: any) => i.data.grupo === 'Trabalho');
  return mdResp(`# Portfólio

> Os laboratórios e projetos pessoais que ${SITE.nome} constrói com IA, com o estado real de cada um. ${SITE.url}/portfolio/

## Laboratórios e projetos pessoais

${labs.map(linha).join('\n')}
${casos.length ? `\n## Trabalho\n\n${casos.map(linha).join('\n')}\n` : ''}`);
}

export async function enMd() {
  return mdResp(`# Felipe Venturini, in English

> Head of Innovation at Sioux, in São Paulo, Brazil: AI automation and AI products in production, built on data and BI. ${SITE.url}/en/

The rest of the site is in Portuguese: [Sobre (full version)](${SITE.url}/sobre/).

- IA Hoje: a public lab for AI video and audio production, a daily news show about AI, fully automated, live since May 2025: [project page](${SITE.url}/portfolio/ia-hoje/)
- newsreel: the open source, local-first tool behind IA Hoje: https://github.com/iahojenews/newsreel
- Wefta: a context layer for agencies that work with AI, under construction: https://wefta.ai/

## Contact

For a role at a company, consulting on AI automation, BI and measurement, or press:

- LinkedIn: ${SITE.linkedin}
${SITE.email ? `- Email: ${SITE.email}\n` : ''}`);
}
