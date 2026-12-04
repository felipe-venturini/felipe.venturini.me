# Regras para agentes neste repositório

- Repositório PÚBLICO: tudo que entra fica no histórico para sempre. Antes de cada commit, conferir que não há dados internos da Sioux ou de clientes (nomes internos, números, telas, clientes, repositórios privados) nem dados pessoais. Projetos de trabalho só em linhas gerais e com o que já saiu na imprensa.
- Todo conteúdo é markdown com frontmatter (ver `src/content.config.ts`). Textos em português do Brasil.
- Artigos: `artigos/AAAA-MM-DD-slug.md`, data = dia da publicação no LinkedIn (terça, 8h30). Capa em `public/capas/` (JPG 1600x900). Todo dado citado leva o link na própria frase, preferindo a fonte primária, e o artigo termina com `## Fontes`.
- Data futura = agendado: o build diário publica no dia. `rascunho: true` esconde.
- Rodar `npm run build` antes do commit.
