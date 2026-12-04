---
titulo: Como este site é feito e publicado
descricao: Markdown num repositório público, Astro gerando HTML estático, GitHub Pages com domínio próprio e uma IA que publica toda terça.
data: 2026-12-04
nivel: Iniciante
tags: [markdown, Astro, GitHub Pages, llms.txt]
---

Este site tem uma regra: **todo conteúdo é um arquivo markdown**. Nada de painel, banco de dados ou editor online. Isso deixa o site fácil de manter, fácil de versionar e fácil para uma IA ler e escrever.

## A estrutura

```text
artigos/      um .md por artigo, com data no nome
tutoriais/    o passo a passo de como eu fiz
biblioteca/   ferramentas e práticas, um .md por item
portfolio/    projetos, um .md por projeto
sobre.md      a página Sobre
public/       capas, ícone e o CNAME do domínio
src/          o código do site (Astro)
```

Cada arquivo começa com um bloco de metadados (título, descrição, data) e depois vem o texto:

```markdown
---
titulo: Um título claro
descricao: Uma frase que resume o artigo.
data: 2026-12-08
capa: /capas/minha-capa.jpg
---

O texto do artigo, em markdown.
```

## Por que HTML estático e não um site que monta tudo no navegador

Um site que só existe depois de rodar JavaScript é mal lido por buscadores e por várias IAs. O [Astro](https://astro.build) lê os arquivos markdown e gera páginas HTML prontas na hora de publicar. O visitante recebe a página pronta, e quem lê com máquina também.

## Feito para IAs lerem

- **[/llms.txt](/llms.txt):** um índice no formato [llms.txt](https://llmstxt.org), com o link e o resumo de cada conteúdo.
- **[/llms-full.txt](/llms-full.txt):** o texto completo do site num arquivo só.
- **Versão markdown de cada página:** troque o final da URL de um artigo por `.md`.
- **RSS e sitemap** para quem acompanha do jeito tradicional.

## Publicação automática

1. Um artigo novo é um commit com um arquivo em `artigos/`.
2. O GitHub Actions roda o build do Astro e publica no [GitHub Pages](https://docs.github.com/pt/pages), de graça.
3. O domínio próprio é só um registro DNS apontando para o GitHub, com HTTPS automático.
4. Artigo com data futura fica guardado: o build roda todo dia de manhã e só publica o que já chegou na data. É assim que o artigo de terça aparece sozinho às 8h30.

## Onde a IA entra

Eu escrevo e decido. A IA pesquisa as fontes, revisa o texto, gera a capa, cria o arquivo markdown e faz o commit. Antes de publicar, ela confere uma regra fixa: nada de dados internos do meu trabalho ou de clientes. Como o repositório é público, tudo o que entra fica no histórico para sempre, então essa conferência acontece antes do commit, não depois.
