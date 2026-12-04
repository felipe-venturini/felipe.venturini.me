# felipe.venturini.me

Blog e portfólio do Felipe Venturini sobre construir com IA. Todo o conteúdo é markdown, legível por pessoas e por IAs.

| Pasta | O que tem |
| --- | --- |
| [`artigos/`](artigos) | Série *Bastidores com IA*, um artigo por semana |
| [`tutoriais/`](tutoriais) | O passo a passo de como eu fiz |
| [`biblioteca/`](biblioteca) | Ferramentas e práticas que eu uso |
| [`portfolio/`](portfolio) | Projetos |
| [`sobre.md`](sobre.md) | Sobre mim |

Site: <https://felipe.venturini.me> · Índice para IAs: <https://felipe.venturini.me/llms.txt>

## Visual

Dark cinematográfico com acento âmbar. A home é um scrollytelling com um campo de partículas WebGL (three.js) que o scroll esculpe nas formas da história; as páginas internas usam GSAP + ScrollTrigger (títulos em cascata, reveals, fio de leitura), Lenis (scroll suave) e respeitam `prefers-reduced-motion`.

## Rodar localmente

```sh
npm install
npm run dev
```

Publicação: cada push na `main` e um build diário às 8h31 (Brasília) publicam no GitHub Pages. Itens com data futura só aparecem quando a data chega.
