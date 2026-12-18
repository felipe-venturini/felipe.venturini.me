import { defineCollection, reference } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
import { comHora } from './datas.mjs';
import { CATEGORIAS, VEREDITOS } from './config';

const base = {
  titulo: z.string(),
  // Opcional: título para a aba e os buscadores (30 a 60 caracteres) quando o título passa disso.
  tituloSeo: z.string().optional(),
  descricao: z.string(),
  // Aceita "2026-12-08" (vira 8h30 de Brasília) ou data com hora e fuso: 2026-12-08T08:30:00-03:00.
  data: z.preprocess(comHora, z.date()),
  atualizado: z.preprocess(comHora, z.date().optional()),
  tags: z.array(z.string()).default([]),
  rascunho: z.boolean().default(false),
};

// Autoria: o usuário do GitHub de quem escreveu, que precisa existir em autores/ (o build falha se não existir).
// Sem o campo, o texto é do dono do site.
const AUTOR_PADRAO = 'felipe-venturini';
const autor = { autor: z.preprocess((v) => v ?? AUTOR_PADRAO, reference('autores')) };

const artigos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './artigos', generateId: ({ entry }) => entry.replace(/^\d{4}-\d{2}-\d{2}-/, '').replace(/\.md$/, '') }),
  schema: z.object({ ...base, ...autor, capa: z.string().optional(), capaAlt: z.string().optional(), serie: z.string().optional() }),
});

const tutoriais = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './tutoriais' }),
  schema: z.object({ ...base, ...autor, nivel: z.string().optional(), repo: z.string().url().optional(),
    // Ficha do cartão e do topo: quanto tempo, quanto custa, o que precisa, o que você terá e com que versão foi testado.
    tempo: z.string().optional(), custo: z.string().optional(), requisitos: z.string().optional(),
    resultado: z.string().optional(), testadoCom: z.string().optional(), capa: z.string().optional(), capaAlt: z.string().optional() }),
});

const biblioteca = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './biblioteca' }),
  schema: z.object({ ...base, categoria: z.enum(CATEGORIAS), link: z.string().url().optional(),
    // Template de aprendizado: veredito (vazio até eu decidir), desde quando uso, verbetes relacionados (ids),
    // data da última revisão e pendências (todo) onde ainda falta saber como ou onde usei.
    veredito: z.enum(VEREDITOS).optional(), desde: z.string().optional(), relacoes: z.array(z.string()).default([]),
    revisado: z.preprocess(comHora, z.date().optional()), todo: z.array(z.string()).default([]) }),
});

const portfolio = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './portfolio' }),
  schema: z.object({ ...base, status: z.string(), link: z.string().url().optional(), ordem: z.number().default(99),
    // Repositório do código, quando o link principal é o site do projeto (vira codeRepository no JSON-LD).
    repo: z.string().url().optional(),
    // Estado do projeto (um <h2> por grupo na página do portfólio).
    grupo: z.enum(['No ar', 'Laboratório aberto', 'Em uso no dia a dia', 'Em construção', 'Em pausa', 'Trabalho']),
    // grupo Trabalho: caso do trabalho na Sioux, em linhas gerais; tem página própria, mas fica fora da lista de laboratórios.
    // true: o projeto tem página própria em /portfolio/<arquivo>/ com o texto completo.
    pagina: z.boolean().default(false),
    // Imagem de compartilhamento da página do projeto (1600x900, gerada por scripts/capa).
    capa: z.string().optional(), capaAlt: z.string().optional(),
    // Uma linha para o cartão do mapa de projetos (sem o campo, usa a descrição).
    resumo: z.string().optional(),
    // Tipo do schema.org da página do projeto (o author aponta sempre para o @id da pessoa).
    schema: z.enum(['CreativeWork', 'SoftwareSourceCode', 'PodcastSeries', 'WebSite']).default('CreativeWork'),
    // O próximo passo de quem visita o cartão: um link com texto curto.
    proximo: z.object({ texto: z.string(), href: z.string() }).optional() }),
});

// Um arquivo por autor; o nome do arquivo é o usuário do GitHub (autores/felipe-venturini.md).
const autores = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './autores' }),
  schema: z.object({
    nome: z.string(),
    github: z.string().regex(/^[A-Za-z0-9-]+$/, 'use só o usuário do GitHub, sem a URL'),
    linkedin: z.string().url().optional(),
    x: z.string().url().optional(),
    instagram: z.string().url().optional(),
    facebook: z.string().url().optional(),
    site: z.string().url().optional(),
    bio: z.string(),
  }),
});

export const collections = { artigos, tutoriais, biblioteca, portfolio, autores };
