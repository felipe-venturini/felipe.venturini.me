# Regras para agentes neste repositório

- Repositório PÚBLICO: tudo que entra fica no histórico para sempre. Antes de cada commit, conferir que não há dados internos da Sioux ou de clientes (nomes internos, números, telas, clientes, repositórios privados) nem dados pessoais. Projetos de trabalho só em linhas gerais e com o que já saiu na imprensa.
- Todo conteúdo é markdown com frontmatter (ver `src/content.config.ts`). Textos em português do Brasil.
- Não usar travessão (—) nem meia-risca (–) como pausa em nenhum texto: conteúdo, títulos, descrições, componentes, alt e title. Reescreva com vírgula, ponto, dois-pontos ou parênteses, como um brasileiro escreveria.
- Artigos: `artigos/AAAA-MM-DD-slug.md`, data = dia da publicação no LinkedIn (terça, 8h30). Capa em `public/capas/` (JPG 1600x900), gerada com `npm run capa` a partir de `scripts/capa/capas.json`, e `capaAlt` descrevendo a imagem. Todo dado citado leva o link na própria frase, preferindo a fonte primária, e o artigo termina com `## Fontes`.
- Tutoriais: `tutoriais/slug.md`. Tutorial é passo a passo para o leitor reproduzir, não relato de como foi feito (relato é artigo). Título no formato "Como fazer X" com os termos que alguém buscaria; abre dizendo o que a pessoa terá no final e o que precisa; seções numeradas na ordem de execução; comandos e arquivos exatos em blocos de código; termina com "Se algo der errado". Se houver código de exemplo, `repo:` no frontmatter aponta para ele.
- Autoria: artigos e tutoriais têm `autor` (usuário do GitHub) no frontmatter; sem o campo, o autor é `felipe-venturini`. Cada autor tem um arquivo em `autores/usuario.md` (nome, github, linkedin e site opcionais, bio), e o build falha se o autor não existir. Textos de convidados chegam por pull request (ver CONTRIBUTING.md) e seguem as mesmas regras.
- Data futura = agendado: o build diário publica no dia. `rascunho: true` esconde.
- Rodar `npm run build` antes do commit.
