# felipe.venturini.me

Blog e portfólio do Felipe Venturini sobre construir com IA: bastidores, tutoriais, o que eu domino, com notas de 0 a 5, e os projetos. Todo o conteúdo é markdown, legível por pessoas e por IAs.

**Site:** <https://felipe.venturini.me> · **Índice para IAs:** <https://felipe.venturini.me/llms.txt> · **Tutorial de como reproduzir:** [Como criar um site grátis com Astro e GitHub Pages](https://felipe.venturini.me/tutoriais/site-gratis-astro-github-pages)

## O que tem aqui

| Pasta | O que tem |
| --- | --- |
| [`artigos/`](artigos) | Série *Bastidores com IA*, um artigo por semana |
| [`tutoriais/`](tutoriais) | Passo a passo para reproduzir |
| [`biblioteca/`](biblioteca) | Páginas completas das ferramentas, publicadas em /habilidades/ (a lista com notas fica em `src/data/dominio.json`) |
| [`portfolio/`](portfolio) | Projetos |
| [`sobre.md`](sobre.md), [`privacidade.md`](privacidade.md) | Sobre mim e a política de privacidade |
| [`public/`](public) | Arquivos servidos como estão: capas, ícone, `robots.txt`, `security.txt`, `humans.txt` |
| [`src/`](src) | O código do site (Astro) |

A regra: **conteúdo é markdown, código fica em `src/`**.

## Rodar localmente

Requer Node.js 22 ou mais novo.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # gera o site em dist/
```

Artigos com data futura ficam escondidos. Para vê-los antes da data, rode `PREVIA=1 npm run dev`.

## Como funciona

- **Astro** gera HTML estático a partir dos markdown. Os campos de cada tipo de conteúdo estão em [`src/content.config.ts`](src/content.config.ts).
- **Datas com hora:** `data: 2026-12-08` vira 8h30 de Brasília; também aceita `2026-12-08T08:30:00-03:00`. A data de modificação de cada página vem do último commit do arquivo ([`src/datas.mjs`](src/datas.mjs)) e vai para o `article:modified_time`, o `dateModified` e o `lastmod` do sitemap.
- **Publicação:** cada push na `main` e um build diário às 8h31 (Brasília) publicam no GitHub Pages ([`.github/workflows/publicar.yml`](.github/workflows/publicar.yml)). Itens com data futura só aparecem quando a data chega; `rascunho: true` esconde.
- **SEO e GEO:** canônica, Open Graph e Twitter Card com imagem em todas as páginas, JSON-LD (`Person`, `WebSite`, `BlogPosting`, `TechArticle`, `BreadcrumbList`), `sitemap.xml`, RSS, `robots.txt` aberto a crawlers de IA, `llms.txt`, `llms-full.txt` e uma versão `.md` de cada página.
- **Privacidade:** banner de consentimento com Google Consent Mode v2. O Google Analytics 4 só carrega depois do aceite ([`src/scripts/consentimento.ts`](src/scripts/consentimento.ts), eventos em [`src/scripts/eventos.ts`](src/scripts/eventos.ts)). Política em [`/privacidade`](https://felipe.venturini.me/privacidade).
- **Visual:** dark cinematográfico com acento âmbar. A home é um scrollytelling com um campo de partículas WebGL (three.js); as páginas internas usam GSAP + ScrollTrigger e Lenis, e respeitam `prefers-reduced-motion`.

## Licenças

- **Código** (`src/`, configuração, `.github/` e os exemplos de código dos tutoriais): [MIT](LICENSE). Pode copiar e adaptar.
- **Conteúdo** (artigos, tutoriais, textos e imagens): [CC BY-ND 4.0](https://creativecommons.org/licenses/by-nd/4.0/deed.pt-br). Pode compartilhar e citar com crédito (autor, título e link para a URL original), mas não publicar versões alteradas.

A separação completa de pastas e o modelo de citação estão em [LICENSE-CONTENT.md](LICENSE-CONTENT.md).

## Contribuir

Pull requests de código são bem-vindos. Textos autorais não aceitam alterações; erros de conteúdo são corrigidos via issue. Veja [CONTRIBUTING.md](CONTRIBUTING.md), o [Código de Conduta](CODE_OF_CONDUCT.md) e, para vulnerabilidades, [SECURITY.md](SECURITY.md).
