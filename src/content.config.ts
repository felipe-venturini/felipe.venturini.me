import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const base = {
  titulo: z.string(),
  descricao: z.string(),
  data: z.coerce.date(),
  tags: z.array(z.string()).default([]),
  rascunho: z.boolean().default(false),
};

const artigos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './artigos', generateId: ({ entry }) => entry.replace(/^\d{4}-\d{2}-\d{2}-/, '').replace(/\.md$/, '') }),
  schema: z.object({ ...base, capa: z.string().optional(), serie: z.string().optional() }),
});

const tutoriais = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './tutoriais' }),
  schema: z.object({ ...base, nivel: z.string().optional() }),
});

const biblioteca = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './biblioteca' }),
  schema: z.object({ ...base, categoria: z.string(), link: z.string().url().optional() }),
});

const portfolio = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './portfolio' }),
  schema: z.object({ ...base, status: z.string(), link: z.string().url().optional(), ordem: z.number().default(99) }),
});

export const collections = { artigos, tutoriais, biblioteca, portfolio };
