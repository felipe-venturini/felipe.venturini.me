import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
import { comHora } from './datas.mjs';
import { CATEGORIAS } from './config';

const base = {
  titulo: z.string(),
  descricao: z.string(),
  // Aceita "2026-12-08" (vira 8h30 de Brasília) ou data com hora e fuso: 2026-12-08T08:30:00-03:00.
  data: z.preprocess(comHora, z.date()),
  atualizado: z.preprocess(comHora, z.date().optional()),
  tags: z.array(z.string()).default([]),
  rascunho: z.boolean().default(false),
};

const artigos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './artigos', generateId: ({ entry }) => entry.replace(/^\d{4}-\d{2}-\d{2}-/, '').replace(/\.md$/, '') }),
  schema: z.object({ ...base, capa: z.string().optional(), capaAlt: z.string().optional(), serie: z.string().optional() }),
});

const tutoriais = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './tutoriais' }),
  schema: z.object({ ...base, nivel: z.string().optional(), repo: z.string().url().optional() }),
});

const biblioteca = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './biblioteca' }),
  schema: z.object({ ...base, categoria: z.enum(CATEGORIAS), link: z.string().url().optional() }),
});

const portfolio = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './portfolio' }),
  schema: z.object({ ...base, status: z.string(), link: z.string().url().optional(), ordem: z.number().default(99) }),
});

export const collections = { artigos, tutoriais, biblioteca, portfolio };
