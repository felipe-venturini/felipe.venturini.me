import { defineCollection, reference } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
import { comHora } from './datas.mjs';
import { CATEGORIAS } from './config';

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
  schema: z.object({ ...base, ...autor, nivel: z.string().optional(), repo: z.string().url().optional() }),
});

const biblioteca = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './biblioteca' }),
  schema: z.object({ ...base, categoria: z.enum(CATEGORIAS), link: z.string().url().optional() }),
});

const portfolio = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './portfolio' }),
  schema: z.object({ ...base, status: z.string(), link: z.string().url().optional(), ordem: z.number().default(99),
    // Seção da página do portfólio (um <h2> por grupo).
    grupo: z.enum(['No ar', 'Em uso no dia a dia', 'Em construção']) }),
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
