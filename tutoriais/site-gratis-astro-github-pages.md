---
titulo: "Como criar um site grátis com Astro e GitHub Pages, adaptando um pronto ou do zero, com SEO, GEO, LGPD e GA4"
tituloSeo: "Como criar um site grátis com Astro e GitHub Pages"
descricao: "Passo a passo para publicar um blog grátis com Astro e GitHub Pages, adaptando um site pronto ou do zero, com SEO, GEO, LGPD e Google Analytics 4."
data: 2026-12-04T01:00:00-03:00
nivel: Iniciante
tempo: "Uma tarde no caminho pronto; mais no caminho do zero"
custo: "Grátis; domínio próprio é opcional"
requisitos: "Conta no GitHub, Git, Node.js 22+ e um editor de texto"
resultado: "Um site com blog, SEO, GEO, LGPD e GA4, publicado de graça"
testadoCom: "Astro 7.4 e Node.js 22"
repo: https://github.com/felipe-venturini/felipe.venturini.me
tags: [Astro, GitHub Pages, markdown, SEO, GEO, llms.txt, LGPD, GA4]
capa: /capas/capa-tutorial-site-gratis.jpg
capaAlt: "Capa do tutorial: partículas âmbar sobre fundo escuro, com o título Um site grátis com Astro e GitHub Pages"
---

Neste tutorial você vai colocar no ar um site com blog, sem pagar hospedagem. Todo o conteúdo fica em arquivos markdown num repositório do GitHub, e cada `git push` publica o site sozinho.

## O que você terá no final

- um site estático gerado pelo [Astro](https://astro.build), hospedado de graça no [GitHub Pages](https://docs.github.com/pt/pages/getting-started-with-github-pages/what-is-github-pages);
- textos escritos em markdown, sem painel e sem banco de dados;
- publicação automática a cada commit, e textos agendados que entram no ar sozinhos no dia;
- SEO e GEO prontos: título, descrição, URL canônica, Open Graph, sitemap com data de atualização, RSS, dados estruturados (autor, site, artigo e trilha de navegação), `robots.txt` aberto aos crawlers de IA, `llms.txt` e uma versão em markdown de cada texto;
- privacidade em dia com a LGPD e o GDPR: política de privacidade, banner de cookies com Aceitar e Recusar e o Google Consent Mode v2;
- Google Analytics 4 medindo a jornada inteira com os nomes de evento padrão do GA4, e só depois do aceite.

**Quanto custa:** nada. O GitHub Pages é gratuito para repositórios públicos, o [GitHub Actions não cobra minutos em repositórios públicos](https://docs.github.com/pt/billing/concepts/product-billing/github-actions) e o Google Analytics 4 é gratuito. Um domínio próprio é opcional: sem ele, o site fica em `seu-usuario.github.io`.

## Escolha seu caminho

- **A) Baixar e adaptar (mais rápido).** Você parte do código deste site, que é aberto, troca os dados e publica. Leva menos de uma hora.
- **B) Construir do zero (para entender cada peça).** Você cria um projeto Astro vazio e escreve cada arquivo, em versão mínima. Leva uma tarde e, no fim, você sabe o que cada parte faz.

Os passos 1 e 2 valem para os dois caminhos. Depois, siga o passo 3 (caminho A) ou o passo 4 (caminho B). Do passo 5 em diante, é tudo comum de novo.

## 1. O que você precisa

- Uma conta no [GitHub](https://github.com).
- [Git](https://git-scm.com/downloads) instalado.
- [Node.js](https://nodejs.org) 22 ou mais novo (o deploy usa a 22).
- Um editor de texto. Qualquer um serve, porque o conteúdo é markdown.
- Uma conta no [Google Analytics](https://analytics.google.com), para a medição (passo 6).

Para conferir se está tudo instalado, rode no terminal:

```bash
git --version
node --version
```

## 2. Como as peças se encaixam

```text
artigos/*.md  →  Astro (npm run build)  →  HTML estático em dist/  →  GitHub Pages
                         ↑
            GitHub Actions roda o build a cada commit
```

1. **Você escreve em markdown.** Cada texto é um arquivo `.md` com um cabeçalho (o *frontmatter*) que diz título, descrição e data.
2. **O Astro gera o site.** No build, ele lê os arquivos `.md`, aplica o layout e escreve páginas HTML prontas na pasta `dist/`. Junto saem o sitemap, o RSS e o `llms.txt`.
3. **O GitHub Actions roda o build.** A cada commit na branch `main`, um workflow instala as dependências e roda `npm run build` numa máquina do GitHub.
4. **O GitHub Pages publica.** O resultado vai para o ar no seu endereço, com HTTPS.
5. **O navegador pede permissão antes de medir.** Um banner pergunta se a pessoa aceita os cookies de medição. Só com o aceite o Google Analytics 4 é carregado e passa a receber os eventos da navegação.

Não há servidor para manter, banco de dados nem painel de administração. O site inteiro é o repositório.

## 3. Caminho A: baixar e adaptar

### A1. Baixe o projeto

Clone o repositório e comece um histórico de git só seu:

```bash
git clone https://github.com/felipe-venturini/felipe.venturini.me.git meu-site
cd meu-site
rm -rf .git
git init
```

Sem git, também dá para usar o botão **Code → Download ZIP** na página do repositório.

### A2. Rode na sua máquina

```bash
npm install
npm run dev
```

Abra `http://localhost:4321` no navegador. Cada arquivo que você salvar aparece na hora no navegador.

Artigos com data futura ficam escondidos. Para vê-los antes de publicar, rode `PREVIA=1 npm run dev`.

### A3. Entenda a estrutura

```text
artigos/            um .md por artigo: AAAA-MM-DD-slug.md
tutoriais/          um .md por tutorial
biblioteca/         ferramentas e práticas, um .md por item
portfolio/          projetos, um .md por projeto
sobre.md            a página Sobre
privacidade.md      a política de privacidade (LGPD e GDPR)
public/             arquivos servidos como estão: capas, ícone, og.png, CNAME, robots.txt
src/config.ts       nome, descrição, URL, links do site e ID do GA4
src/content.config.ts   os campos obrigatórios de cada tipo de conteúdo
src/layouts/Base.astro  o <head> de todas as páginas (SEO e Open Graph)
src/pages/          as rotas do site, inclusive llms.txt, rss.xml, 404 e as versões .md
src/scripts/consentimento.ts     o banner de cookies
src/scripts/eventos.ts           os eventos do GA4
src/datas.mjs       datas com hora e a data de modificação vinda do git
.github/workflows/publicar.yml   o deploy automático
.github/            modelos de issue e pull request, Dependabot e CODEOWNERS
LICENSE, LICENSE-CONTENT.md      licenças do código (MIT) e do conteúdo (CC BY-ND 4.0)
README.md, CONTRIBUTING.md, SECURITY.md, CODE_OF_CONDUCT.md   arquivos de repositório aberto
```

A regra do projeto: **conteúdo é markdown, código fica em `src/`**. Para escrever, você nunca precisa abrir o código.

### A4. Troque os dados pelos seus

1. **`src/config.ts`:** nome, título, descrição, URL do site, repositório, redes sociais e, em `ga4`, o ID da sua propriedade do Google Analytics (passo 6). Esses dados alimentam o `<head>`, os dados estruturados, o RSS, o `llms.txt` e a medição.
2. **`astro.config.mjs`:** troque a constante `SITE` pela sua URL. É dela que saem as URLs do sitemap e as canônicas.
3. **`public/robots.txt`:** troque o endereço do sitemap pela sua URL.
4. **`public/CNAME`:** coloque o seu domínio, ou apague o arquivo se não for usar domínio próprio.
5. **Conteúdo:** apague os meus arquivos em `artigos/`, `tutoriais/`, `biblioteca/` e `portfolio/`, e reescreva o `sobre.md`.
6. **`privacidade.md`:** troque o nome do responsável e o canal de contato pelos seus, e a data em `atualizado`. O resto vale para qualquer site com esta mesma configuração.
7. **Imagens:** troque `public/og.png` (a imagem que aparece quando alguém compartilha um link do site, 1200x630) e o ícone `public/fv.svg`.
8. **Home:** os textos da página inicial estão no começo de `src/pages/index.astro`. As animações de partículas são opcionais: estão em `src/scripts/` e podem ser removidas sem afetar o resto.

### A5. Escreva o primeiro artigo

Crie `artigos/2026-12-08-meu-primeiro-artigo.md`. A data do nome do arquivo é só para organizar; a URL fica `/artigos/meu-primeiro-artigo`.

```markdown
---
titulo: "Como eu automatizei meu relatório semanal com IA"
descricao: "Em uma frase, o que a pessoa vai aprender ou descobrir lendo este artigo."
data: 2026-12-08
capa: /capas/relatorio-semanal.jpg
tags: [IA, automação]
---

O texto começa aqui, em markdown normal.

## Um subtítulo

Mais texto, [links](https://exemplo.com), listas, imagens e blocos de código.
```

Os campos de cada tipo de conteúdo estão em `src/content.config.ts`. Se faltar um campo obrigatório, o build falha e diz qual é, o que evita publicar uma página quebrada.

| Campo | Para que serve |
|---|---|
| `titulo` | O título da página (o `<h1>`) e, se couber em 60 caracteres, o `<title>` no Google e nas IAs |
| `tituloSeo` | Um `<title>` mais curto, de 30 a 60 caracteres, para quando o `titulo` passa disso (opcional) |
| `descricao` | A meta description (de 100 a 155 caracteres) e o resumo no `llms.txt` |
| `data` | Data de publicação. Data futura = agendado |
| `atualizado` | Data da última revisão (opcional). Vai para o sitemap e para o `dateModified` |
| `capa` | Imagem do card e do compartilhamento (1600x900, em `public/capas/`) |
| `capaAlt` | Texto alternativo da capa: descreve a imagem para quem não a vê (opcional) |
| `autor` | Usuário do GitHub de quem escreveu (opcional). Sem ele, o texto é seu. Precisa existir um arquivo com esse nome em `autores/` |
| `rascunho: true` | Esconde o arquivo, mesmo com a data já passada |

#### Autores

Cada autor tem um arquivo em `autores/`, com o usuário do GitHub como nome (`autores/seu-usuario.md`), e o campo `nome`, `github`, `bio` e, se quiser, `linkedin`, `x`, `instagram`, `facebook` e `site`. Troque o `autores/felipe-venturini.md` pelo seu e mude o autor padrão em `src/content.config.ts`. Cada texto sai com a assinatura "Por Nome", com link para o GitHub de quem escreveu, e cada autor ganha uma página em `/autores/usuario`.

#### A capa

Para fazer a capa no mesmo visual do site, sem programa de design, use o molde que vem no projeto. Acrescente o artigo em `scripts/capa/capas.json` (arquivo, tema, data, título e destaque) e rode:

```bash
npm run capa
```

O Chrome abre o molde `scripts/capa/capa.html` sem janela, tira a foto em 1600x900 e salva o JPG em `public/capas/`. Os temas prontos são `onda`, `regra` e `caminho`; para criar outro, acrescente uma função em `temas` no molde. Precisa do Google Chrome instalado e funciona no Mac (a conversão para JPG usa o `sips`, que vem no macOS).

Pronto: pule para o passo 5.

## 4. Caminho B: construir do zero

Aqui você escreve um site mínimo, só com artigos, mas com todas as peças de SEO, GEO, privacidade e medição. Cada arquivo abaixo é completo: copie, cole e troque o que estiver como `seu-usuario`, `Seu Nome`, `Meu site` ou `G-XXXXXXXXXX`.

### B1. Crie o projeto

```bash
npm create astro@latest meu-site -- --template minimal
```

Responda **sim** para instalar as dependências e para iniciar um repositório git. Depois, entre na pasta e instale os plugins de que o site vai precisar: sitemap, RSS e o processador de markdown que aceita plugins (usado no B5):

```bash
cd meu-site
npm install @astrojs/sitemap @astrojs/rss @astrojs/markdown-remark
```

Troque o conteúdo de `astro.config.mjs` por:

```js
// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://seu-usuario.github.io',
  integrations: [sitemap()],
});
```

O `site` é o endereço final do seu site. É dele que saem as URLs do sitemap, as canônicas e as do `llms.txt`. Se for usar domínio próprio, coloque o domínio aqui. No passo B5 este arquivo ganha a data de atualização de cada página no sitemap.

### B2. Defina o formato dos textos

Crie a pasta `artigos/` na raiz do projeto (ao lado de `src/`, fora dele). É ali que os textos vão morar.

Antes, crie `src/datas.mjs`, que cuida das datas. Ele resolve dois problemas: uma data sem hora no frontmatter seria lida como meia-noite UTC (21h do dia anterior em Brasília), e a data de modificação de cada página deve ser a de verdade, não a de publicação:

```js
// Datas com hora e fuso, compartilhadas pelo site (src/) e pelo sitemap (astro.config.mjs).
import { execFileSync } from 'node:child_process';

// Data sem hora no frontmatter vira 8h30 de Brasília, o horário de publicação dos artigos.
export const HORA_PADRAO = 'T08:30:00-03:00';

export function comHora(valor) {
  if (valor == null || valor === '') return undefined;
  if (typeof valor === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(valor.trim())) return new Date(valor.trim() + HORA_PADRAO);
  const d = valor instanceof Date ? valor : new Date(valor);
  // O YAML lê "2026-12-08" como meia-noite UTC: isso é "só a data", não meia-noite.
  const soData = d.getUTCHours() === 0 && d.getUTCMinutes() === 0 && d.getUTCSeconds() === 0 && d.getUTCMilliseconds() === 0;
  return soData ? new Date(d.toISOString().slice(0, 10) + HORA_PADRAO) : d;
}

const commits = new Map();
// Hora do último commit que mexeu no arquivo (no GitHub Actions, exige checkout com fetch-depth: 0).
export function ultimoCommit(arquivo) {
  if (!commits.has(arquivo)) {
    let data = null;
    try {
      const saida = execFileSync('git', ['log', '-1', '--format=%cI', '--', arquivo], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
      if (saida) data = new Date(saida);
    } catch {}
    commits.set(arquivo, data);
  }
  return commits.get(arquivo);
}

// Última modificação: o commit mais recente do arquivo; sem commit, o campo `atualizado`;
// sem ele, a própria publicação. Nunca antes da publicação (texto agendado commitado antes do dia).
export function modificado(arquivo, publicado, atualizado) {
  const d = ultimoCommit(arquivo) ?? comHora(atualizado) ?? publicado;
  return d < publicado ? publicado : d;
}
```

- `comHora` transforma `2026-12-08` em 8h30 de Brasília e aceita data com hora e fuso, como `2026-12-08T08:30:00-03:00`.
- `modificado` pega a hora do último commit do arquivo (`git log -1 --format=%cI`). Sem commit, usa o campo `atualizado` e, sem ele, a data de publicação.

Agora crie `src/content.config.ts`, que diz ao Astro onde estão os textos e quais campos cada um precisa ter:

```ts
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { comHora } from './datas.mjs';

const artigos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './artigos' }),
  schema: z.object({
    titulo: z.string(),
    descricao: z.string(),
    data: z.preprocess(comHora, z.date()),
    capa: z.string().optional(),
    rascunho: z.boolean().default(false),
  }),
});

export const collections = { artigos };
```

- `glob` pega todo arquivo `.md` dentro de `artigos/`. O nome do arquivo vira o endereço: `artigos/meu-texto.md` sai em `/artigos/meu-texto`.
- `schema` é a lista de campos. `titulo` e `descricao` são obrigatórios; `capa` é opcional; `rascunho` vale `false` se você não escrever nada.
- `z.preprocess(comHora, z.date())` transforma o texto da data numa data com hora, que dá para comparar com o momento do build.

Se um arquivo vier sem `titulo` ou sem `descricao`, o build para e avisa qual arquivo e qual campo. É assim que uma página sem título nunca chega ao ar.

### B3. Escreva o primeiro texto

Crie `artigos/meu-primeiro-texto.md`:

```markdown
---
titulo: "Como publicar um site grátis: o que aprendi no primeiro mês"
descricao: "Em uma frase, o que a pessoa vai aprender lendo este texto."
data: 2026-12-01T08:30:00-03:00
---

Comece pela resposta: em uma ou duas frases, diga o que o texto entrega.

## Um subtítulo que diz do que a seção trata

Texto em markdown normal, com [links](https://exemplo.com), listas e imagens.
```

Use aspas no `titulo` e na `descricao` sempre que tiverem dois-pontos. Sem aspas, o `:` no meio da frase quebra a leitura do frontmatter. A `data` pode ter hora e fuso, como acima, ou só o dia (`2026-12-01`), que vira 8h30 de Brasília.

### B4. Crie o layout e as páginas

São quatro arquivos: o filtro do que pode ir ao ar, o layout com o `<head>`, a página de cada artigo e a página inicial.

#### O filtro

Crie `src/lib.ts`. Todas as páginas usam esta função em vez de ler os artigos direto:

```ts
import { getCollection, type CollectionEntry } from 'astro:content';
import { modificado } from './datas.mjs';

// Só entra o que não é rascunho e cuja data já chegou.
export async function publicados() {
  const agora = new Date();
  const artigos = await getCollection('artigos', ({ data }) => !data.rascunho && data.data <= agora);
  return artigos.sort((a, b) => b.data.data.getTime() - a.data.data.getTime());
}

// Última modificação: hora do último commit do arquivo do artigo.
export const modificadoEm = (artigo: CollectionEntry<'artigos'>): Date =>
  modificado(artigo.filePath!, artigo.data.data);
```

Esse filtro é o agendamento: um artigo com data futura não gera página, não entra no sitemap nem no RSS. Ele aparece no primeiro build depois que a data chega (o passo 10 faz esse build rodar todo dia).

#### O layout

Crie `src/layouts/Base.astro`. Ele monta o `<head>` de todas as páginas, o rodapé com o link de privacidade e o banner de cookies:

```astro
---
interface Props {
  titulo: string;
  descricao: string;
  imagem?: string;
  imagemAlt?: string;
  tipo?: string;
  md?: string;
  publicado?: Date;
  modificado?: Date;
}
const { titulo, descricao, imagem = '/og.png', imagemAlt = titulo, tipo = 'website', md, publicado, modificado } = Astro.props;
const canonical = new URL(Astro.url.pathname, Astro.site);
const og = new URL(imagem, Astro.site);
// og.png tem 1200x630; as capas, 1600x900.
const [ogLargura, ogAltura] = imagem === '/og.png' ? ['1200', '630'] : ['1600', '900'];

// Google Analytics 4: troque pelo ID da sua propriedade.
const ga = {
  id: 'G-XXXXXXXXXX',
  secao: Astro.url.pathname.split('/').filter(Boolean)[0] ?? 'home',
};

// Quem escreve e qual é o site, em JSON-LD, em todas as páginas.
const autorId = new URL('/#autor', Astro.site).href;
const ldSite = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': autorId,
      name: 'Seu Nome',
      url: Astro.site?.href,
      sameAs: ['https://www.linkedin.com/in/seu-perfil', 'https://github.com/seu-usuario'],
    },
    {
      '@type': 'WebSite',
      url: Astro.site?.href,
      name: 'Meu site',
      inLanguage: 'pt-BR',
      publisher: { '@id': autorId },
      license: 'https://creativecommons.org/licenses/by-nd/4.0/deed.pt-br',
    },
  ],
};
---
<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>{titulo}</title>
    <meta name="description" content={descricao} />
    <meta name="author" content="Seu Nome" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <link rel="canonical" href={canonical} />
    <link rel="alternate" hreflang="pt-BR" href={canonical} />
    <meta property="og:title" content={titulo} />
    <meta property="og:description" content={descricao} />
    <meta property="og:type" content={tipo} />
    <meta property="og:url" content={canonical} />
    <meta property="og:image" content={og} />
    <meta property="og:image:width" content={ogLargura} />
    <meta property="og:image:height" content={ogAltura} />
    <meta property="og:image:alt" content={imagemAlt} />
    <meta property="og:locale" content="pt_BR" />
    <meta property="og:site_name" content="Meu site" />
    {publicado && <meta property="article:published_time" content={publicado.toISOString()} />}
    {modificado && <meta property="article:modified_time" content={modificado.toISOString()} />}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={titulo} />
    <meta name="twitter:description" content={descricao} />
    <meta name="twitter:image" content={og} />
    <meta name="twitter:image:alt" content={imagemAlt} />
    <link rel="alternate" type="application/rss+xml" title="RSS" href="/rss.xml" />
    <link rel="alternate" type="text/plain" title="llms.txt" href="/llms.txt" />
    {md && <link rel="alternate" type="text/markdown" href={md} />}
    <script type="application/ld+json" set:html={JSON.stringify(ldSite)} />
    <script is:inline define:vars={{ ga }}>
      // Consent Mode v2: tudo negado por padrão. O GA4 só carrega depois do aceite.
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { dataLayer.push(arguments); };
      gtag('consent', 'default', {
        analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
      });
      window.carregarGA = function () {
        if (window.gaCarregado) return;
        window.gaCarregado = true;
        gtag('consent', 'update', { analytics_storage: 'granted' });
        gtag('js', new Date());
        gtag('config', ga.id, { content_group: ga.secao, allow_google_signals: false, allow_ad_personalization_signals: false });
        const s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ga.id;
        document.head.appendChild(s);
      };
      try { if (localStorage.getItem('consentimento') === 'aceito') window.carregarGA(); } catch (e) {}
    </script>
    <slot name="head" />
  </head>
  <body>
    <main>
      <slot />
    </main>
    <footer>
      <a href="/" title="Voltar ao início">Início</a> ·
      <a href="/privacidade" title="Política de privacidade (LGPD e GDPR)">Privacidade</a> ·
      <button type="button" title="Rever a escolha sobre cookies" data-abrir-consentimento>Cookies</button>
    </footer>
    <div class="consentimento" role="dialog" aria-labelledby="consentimento-titulo" hidden>
      <p id="consentimento-titulo"><strong>Cookies de medição</strong></p>
      <p>Com a sua permissão, uso o Google Analytics para saber quais páginas são lidas. Sem anúncios. <a href="/privacidade" title="Ler a política de privacidade">Política de privacidade</a>.</p>
      <button type="button" data-consentimento="recusado">Recusar</button>
      <button type="button" data-consentimento="aceito">Aceitar</button>
    </div>
    <script>
      import '../scripts/consentimento.ts';
      import '../scripts/eventos.ts';
    </script>
    <style is:global>
      .consentimento { position: fixed; inset: auto 1rem 1rem; max-width: 28rem; margin-left: auto; padding: 1rem; background: #fff; border: 1px solid #ccc; border-radius: 8px; box-shadow: 0 8px 30px rgb(0 0 0 / .15); }
      .consentimento[hidden] { display: none; }
      .consentimento button { padding: .6rem 1.2rem; margin-right: .5rem; }
    </style>
  </body>
</html>
```

O que cada parte faz:

- **SEO:** título, descrição, URL canônica (`new URL(Astro.url.pathname, Astro.site)`, o caminho da página somado ao `site` do B1), idioma com `hreflang`, Open Graph e Twitter Card para o link aparecer com título, resumo e imagem quando for compartilhado. Toda página sai com `og:image` e `twitter:image`, com largura, altura e texto alternativo: a capa do artigo quando houver, senão o `og.png`. Nos artigos, `article:published_time` e `article:modified_time` levam hora e fuso.
- **Dados estruturados:** o JSON-LD diz, em todas as páginas, quem escreve (`Person`, com os perfis em `sameAs`), qual é o site (`WebSite`) e sob que licença está o conteúdo (passo 8). Troque `Seu Nome` e os links pelos seus.
- **Consent Mode v2:** o primeiro `<script>` nega tudo por padrão (`analytics_storage`, `ad_storage`, `ad_user_data` e `ad_personalization`) antes de qualquer outra coisa. O GA4 só é baixado quando `carregarGA()` roda, depois do aceite. Troque `G-XXXXXXXXXX` pelo ID da sua propriedade (passo 6).
- **Banner e rodapé:** o banner começa escondido e o script do B7 decide se ele aparece. O botão **Cookies** do rodapé reabre o banner para a pessoa mudar de ideia.

Coloque em `public/og.png` uma imagem de 1200x630; é ela que aparece quando alguém compartilha um link sem capa.

O layout importa dois scripts que você escreve no B7 e no B8. Crie os dois agora, vazios, para o site rodar até lá:

```bash
mkdir -p src/scripts
touch src/scripts/consentimento.ts src/scripts/eventos.ts
```

#### A página de cada artigo

Crie `src/pages/artigos/[slug].astro`. Os colchetes dizem ao Astro que o arquivo gera uma página para cada artigo:

```astro
---
import { render } from 'astro:content';
import Base from '../../layouts/Base.astro';
import { publicados, modificadoEm } from '../../lib';

export async function getStaticPaths() {
  const artigos = await publicados();
  return artigos.map((artigo) => ({ params: { slug: artigo.id }, props: { artigo } }));
}

const { artigo } = Astro.props;
const { Content } = await render(artigo);
const url = new URL(`/artigos/${artigo.id}`, Astro.site).href;
const modificado = modificadoEm(artigo);
const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BlogPosting',
      headline: artigo.data.titulo,
      description: artigo.data.descricao,
      url,
      mainEntityOfPage: url,
      datePublished: artigo.data.data.toISOString(),
      dateModified: modificado.toISOString(),
      inLanguage: 'pt-BR',
      image: new URL(artigo.data.capa ?? '/og.png', Astro.site).href,
      author: { '@id': new URL('/#autor', Astro.site).href },
      license: 'https://creativecommons.org/licenses/by-nd/4.0/deed.pt-br',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: Astro.site?.href },
        { '@type': 'ListItem', position: 2, name: artigo.data.titulo, item: url },
      ],
    },
  ],
};
---
<Base
  titulo={artigo.data.titulo}
  descricao={artigo.data.descricao}
  imagem={artigo.data.capa}
  tipo="article"
  md={`/artigos/${artigo.id}.md`}
  publicado={artigo.data.data}
  modificado={modificado}
>
  <script type="application/ld+json" slot="head" set:html={JSON.stringify(ld)} />
  <article>
    <h1>{artigo.data.titulo}</h1>
    <Content />
  </article>
</Base>
```

- `getStaticPaths` usa o filtro: só os artigos publicados viram página.
- `render()` transforma o markdown em HTML, que aparece onde está `<Content />`.
- O `ld` traz dois blocos do [schema.org](https://schema.org): o `BlogPosting`, com título, datas, imagem, autor e licença, e o `BreadcrumbList`, a trilha Início › artigo que o Google pode mostrar no resultado no lugar da URL.
- `modificadoEm` (de `src/lib.ts`) dá a hora do último commit do artigo. O mesmo valor vai para o `dateModified`, para o `article:modified_time` e, no B5, para o sitemap.

#### A página inicial

Troque o conteúdo de `src/pages/index.astro` por:

```astro
---
import Base from '../layouts/Base.astro';
import { publicados } from '../lib';

const artigos = await publicados();
---
<Base titulo="Meu site" descricao="Uma frase sobre quem você é e o que você escreve.">
  <h1>Meu site</h1>
  <ul>
    {artigos.map((a) => <li><a href={`/artigos/${a.id}`} title={`Ler: ${a.data.titulo}`}>{a.data.titulo}</a></li>)}
  </ul>
</Base>
```

Rode `npm run dev`, abra `http://localhost:4321` no navegador e clique no artigo. O visual é cru de propósito: o estilo você acrescenta depois, num `<style>` dentro do layout.

### B5. Acrescente o SEO: robots.txt, sitemap com datas, RSS e página 404

#### robots.txt

Crie `public/robots.txt`. Ele libera o site para buscadores e lista os crawlers de IA de forma explícita, para não haver dúvida de que podem ler e citar o conteúdo:

```text
User-agent: *
Allow: /

# Crawlers de IA (busca, citação e treinamento), liberados de forma explícita
User-agent: GPTBot
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: ClaudeBot
User-agent: Claude-SearchBot
User-agent: PerplexityBot
User-agent: Google-Extended
Allow: /

Sitemap: https://seu-usuario.github.io/sitemap.xml
Sitemap: https://seu-usuario.github.io/sitemap-index.xml
```

#### Sitemap com datas

O plugin do B1 já gera o `/sitemap-index.xml`. Para o Google saber quando cada página mudou, acrescente a data (`lastmod`) de cada artigo. Troque o `astro.config.mjs` por:

```js
// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import fs from 'node:fs';
import { comHora, modificado } from './src/datas.mjs';

const SITE = 'https://seu-usuario.github.io';

// lastmod do sitemap: o mesmo valor do article:modified_time (último commit do arquivo).
const datas = new Map();
for (const arquivo of fs.readdirSync('./artigos')) {
  const data = fs.readFileSync(`./artigos/${arquivo}`, 'utf8').match(/^data:\s*['"]?([0-9T:+\-]+)/m)?.[1];
  const publicado = comHora(data);
  if (publicado) datas.set(`${SITE}/artigos/${arquivo.replace(/\.md$/, '')}/`, modificado(`artigos/${arquivo}`, publicado));
}

// Todo link do markdown ganha title: o texto do link e, nos externos, o domínio.
// Link externo abre em nova aba, com noopener e noreferrer somados ao rel que já existir.
function rehypeTitulos() {
  const texto = (no) => (no.type === 'text' ? no.value : (no.children ?? []).map(texto).join(''));
  const visitar = (no) => {
    if (no.tagName === 'a' && no.properties?.href && !no.properties.title) {
      const href = String(no.properties.href);
      const rotulo = texto(no).trim() || href;
      no.properties.title = /^https?:/.test(href) ? `${rotulo} (${new URL(href).hostname.replace(/^www\./, '')})` : rotulo;
    }
    if (no.tagName === 'a' && /^https?:/.test(String(no.properties?.href ?? ''))) {
      no.properties.target = '_blank';
      const rel = [].concat(no.properties.rel ?? []).flatMap((r) => String(r).split(/\s+/)).filter(Boolean);
      no.properties.rel = [...new Set([...rel, 'noopener', 'noreferrer'])];
    }
    (no.children ?? []).forEach(visitar);
  };
  return (arvore) => visitar(arvore);
}

// Publica também /sitemap.xml, o endereço que muita ferramenta procura primeiro.
const sitemapXml = {
  name: 'sitemap-xml',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const origem = new URL('sitemap-0.xml', dir);
      if (fs.existsSync(origem)) fs.copyFileSync(origem, new URL('sitemap.xml', dir));
    },
  },
};

export default defineConfig({
  site: SITE,
  integrations: [
    sitemap({
      filter: (pagina) => !pagina.includes('/404'),
      serialize(item) {
        const data = datas.get(item.url);
        if (data) item.lastmod = data.toISOString();
        return item;
      },
    }),
    sitemapXml,
  ],
  markdown: { processor: unified({ rehypePlugins: [rehypeTitulos] }) },
});
```

O `filter` tira a página 404 do sitemap, e o `serialize` coloca em cada artigo a mesma data de modificação das páginas. O `sitemapXml` copia o sitemap para `/sitemap.xml` depois do build, porque muita ferramenta procura esse endereço primeiro; o `robots.txt` aponta para os dois. O `rehypeTitulos` é acessibilidade: dá a todo link escrito no markdown um `title` com o texto do link e, se for para outro site, o domínio, além de `target="_blank"` e `rel="noopener noreferrer"` para ele abrir em nova aba. Nos links que você escreve nos arquivos `.astro`, ponha o `title` à mão (e, nos externos, `target` e `rel`), como no layout e na página inicial, e em toda imagem um `alt` que descreva o que ela mostra.

#### RSS

Crie `src/pages/rss.xml.ts`:

```ts
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { publicados } from '../lib';

export async function GET(context: APIContext) {
  const artigos = await publicados();
  return rss({
    title: 'Meu site',
    description: 'Uma frase sobre quem você é e o que você escreve.',
    site: context.site!,
    items: artigos.map((a) => ({
      title: a.data.titulo,
      description: a.data.descricao,
      pubDate: a.data.data,
      link: `/artigos/${a.id}`,
    })),
  });
}
```

Um arquivo `.ts` dentro de `src/pages/` não gera uma página, gera um arquivo: `rss.xml.ts` vira `/rss.xml` no build.

#### Página 404

Crie `src/pages/404.astro`, para quem chegar a um endereço errado encontrar o caminho de volta em vez de sair do site. O GitHub Pages usa essa página sozinho:

```astro
---
import Base from '../layouts/Base.astro';
import { publicados } from '../lib';

const recentes = (await publicados()).slice(0, 5);
---
<Base titulo="Página não encontrada" descricao="Esta página não existe ou mudou de endereço.">
  <h1>Esta página não existe</h1>
  <p>Volte para o <a href="/" title="Voltar ao início">início</a> ou leia um texto recente:</p>
  <ul>
    {recentes.map((a) => <li><a href={`/artigos/${a.id}`} title={`Ler: ${a.data.titulo}`}>{a.data.titulo}</a></li>)}
  </ul>
</Base>
```

### B6. Acrescente o GEO: llms.txt e versões em markdown

GEO é ser encontrado, entendido e citado por IAs. Três arquivos fazem isso, todos gerados dos mesmos `.md`.

#### O índice para IAs

Crie `src/pages/llms.txt.ts`. Ele segue o formato [llms.txt](https://llmstxt.org): um título, um resumo e uma lista de links, cada um com uma descrição. Os links apontam para a versão `.md` de cada texto, que uma IA lê sem ruído de HTML:

```ts
import type { APIContext } from 'astro';
import { publicados } from '../lib';

export async function GET({ site }: APIContext) {
  const artigos = await publicados();
  const lista = artigos
    .map((a) => `- [${a.data.titulo}](${new URL(`/artigos/${a.id}.md`, site)}): ${a.data.descricao}`)
    .join('\n');
  const txt = `# Meu site

> Uma frase sobre quem você é e o que você escreve. Cada artigo tem uma versão em markdown (troque o final da URL por .md).

## Artigos

${lista}

## Opcional

- [Política de privacidade](${new URL('/privacidade', site)}): dados coletados, cookies, LGPD e GDPR
`;
  return new Response(txt, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
```

#### A versão em markdown de cada artigo

Crie `src/pages/artigos/[slug].md.ts`, ao lado do `[slug].astro`. Ele devolve o título e o texto original, sem o layout:

```ts
import type { APIContext } from 'astro';
import { publicados } from '../../lib';

export async function getStaticPaths() {
  const artigos = await publicados();
  return artigos.map((artigo) => ({ params: { slug: artigo.id }, props: { artigo } }));
}

export function GET({ props }: APIContext) {
  const { artigo } = props;
  return new Response(`# ${artigo.data.titulo}\n\n${artigo.body}`, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
}
```

Assim, `/artigos/meu-primeiro-texto` é a página para pessoas e `/artigos/meu-primeiro-texto.md` é o mesmo texto para máquinas.

#### O site inteiro num arquivo

Crie `src/pages/llms-full.txt.ts`, que junta todos os textos, para quem quiser ler tudo de uma vez:

```ts
import { publicados } from '../lib';

export async function GET() {
  const artigos = await publicados();
  const txt = artigos.map((a) => `# ${a.data.titulo}\n\n${a.body}`).join('\n\n---\n\n');
  return new Response(txt, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
```

#### Autoria (opcional, para receber textos de convidados)

Se outras pessoas vão escrever no seu site, dê a cada texto um autor com perfil. Crie a coleção `autores/`, com um arquivo por pessoa e o usuário do GitHub como nome do arquivo:

```md
---
nome: Seu Nome
github: seu-usuario
bio: Uma frase sobre quem você é.
---
```

Em `src/content.config.ts`, registre a coleção e ligue o campo `autor` dos textos a ela com `reference`. Se o autor citado não existir em `autores/`, o build falha, e um erro de digitação não vai para o ar:

```ts
import { defineCollection, reference } from 'astro:content';

const autores = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './autores' }),
  schema: z.object({ nome: z.string(), github: z.string(), bio: z.string() }),
});

// Sem o campo autor, o texto é seu.
const autor = z.preprocess((v) => v ?? 'seu-usuario', reference('autores'));
// e no schema dos artigos: z.object({ titulo: z.string(), ..., autor })

export const collections = { artigos, autores };
```

Na página do artigo, busque o autor com `getEntry` e mostre a assinatura com link para o GitHub:

```astro
---
import { getEntry } from 'astro:content';
const autor = await getEntry(artigo.data.autor);
---
<p>Por <a href={`https://github.com/${autor.data.github}`} target="_blank" rel="author noopener noreferrer">{autor.data.nome}</a></p>
```

Use o mesmo autor no JSON-LD (`author` como `Person`, com `name`, `url` e `sameAs` apontando para o GitHub), no `<meta name="author">`, na versão `.md` de cada texto e no RSS (`dc:creator`, porque o `<author>` do RSS exige e-mail). Este site faz assim e ainda tem uma página por autor em `/autores/usuario`, com a bio e os textos da pessoa.

### B7. Acrescente a privacidade: política e banner de cookies

Pela [LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm) e pelo [GDPR](https://eur-lex.europa.eu/legal-content/PT/TXT/?uri=CELEX:32016R0679), cookies de medição precisam de consentimento livre e informado: a pessoa tem que poder recusar tão fácil quanto aceita, e saber o que acontece com os dados.

#### A política

Crie `privacidade.md` na raiz do projeto. É um modelo para esta configuração (GA4 só com aceite, sem anúncios, hospedagem no GitHub); troque `Seu Nome` e o canal de contato, e revise se você acrescentar outra ferramenta:

```markdown
---
titulo: Política de privacidade
descricao: Quais dados este site coleta, para quê, por quanto tempo e como exercer seus direitos pela LGPD e pelo GDPR.
atualizado: 2026-12-04
---

**Resumo:** este site não tem cadastro nem formulário. Ele só mede a navegação com o Google Analytics se você aceitar os cookies de medição. Você muda a escolha quando quiser pelo link **Cookies**, no rodapé.

## Quem é o responsável

O controlador dos dados é **Seu Nome**. Pedidos sobre os seus dados: [seu canal de contato].

## O que é coletado, e só com o seu aceite

Pelo Google Analytics 4: páginas visitadas, origem da visita, tempo na página, rolagem, cliques em links, tipo de dispositivo, navegador e localização aproximada (país e cidade). O GA4 não registra o endereço IP. Um cookie guarda um identificador aleatório. Nome, e-mail ou outro dado que identifique você não são coletados. Sem aceite, nada é enviado.

## Para quê e com que base legal

Para saber o que é lido e melhorar o site. A base legal é o seu consentimento (LGPD, art. 7º, I; GDPR, art. 6(1)(a)), que você pode retirar a qualquer momento.

## Cookies

| Nome | Para que serve | Duração |
|---|---|---|
| `consentimento` (localStorage) | Lembrar a sua escolha | Até você limpar o navegador |
| `_ga` | Identificador aleatório do navegador | 2 anos |
| `_ga_<ID>` | Estado da sessão | 2 anos |

## Por quanto tempo e com quem

Os eventos ficam 14 meses no Google Analytics. O Google atua como operador e pode processar os dados nos Estados Unidos, com as garantias da LGPD (art. 33) e do GDPR. O GitHub, que hospeda o site, pode registrar o IP por segurança.

## Seus direitos

Pela LGPD (art. 18) e pelo GDPR (arts. 15 a 21), você pode pedir acesso, correção, eliminação e portabilidade, se opor ao tratamento e revogar o consentimento. Para revogar, clique em **Cookies** e escolha **Recusar**. Você também pode reclamar à [ANPD](https://www.gov.br/anpd) ou à autoridade de dados do seu país.
```

E a página que a exibe, `src/pages/privacidade.astro`:

```astro
---
import Base from '../layouts/Base.astro';
import { Content, frontmatter } from '../../privacidade.md';
---
<Base titulo={frontmatter.titulo} descricao={frontmatter.descricao}>
  <article>
    <h1>{frontmatter.titulo}</h1>
    <p>Atualizada em {new Date(frontmatter.atualizado).toLocaleDateString('pt-BR', { timeZone: 'UTC' })}</p>
    <Content />
  </article>
</Base>
```

#### O banner

Preencha `src/scripts/consentimento.ts`. Ele mostra o banner enquanto não houver escolha, guarda a resposta no `localStorage` e, no aceite, chama o `carregarGA()` do layout. Se a pessoa aceitar e depois recusar, ele apaga os cookies do GA e recarrega a página sem a medição:

```ts
// Mostra o banner até a pessoa escolher. A escolha fica no localStorage.
const banner = document.querySelector<HTMLElement>('.consentimento')!;
const escolha = () => { try { return localStorage.getItem('consentimento'); } catch { return null; } };

if (!escolha()) banner.hidden = false;

banner.querySelectorAll<HTMLButtonElement>('[data-consentimento]').forEach((botao) => {
  botao.addEventListener('click', () => {
    const antes = escolha();
    const agora = botao.dataset.consentimento!;
    try { localStorage.setItem('consentimento', agora); } catch {}
    banner.hidden = true;
    if (agora === 'aceito') (window as any).carregarGA();
    if (agora === 'recusado' && antes === 'aceito') {
      // Revogou: apaga os cookies do GA e recarrega a página sem ele.
      for (const c of document.cookie.split(';')) {
        const nome = c.split('=')[0].trim();
        if (!nome.startsWith('_ga')) continue;
        document.cookie = `${nome}=; Max-Age=0; path=/; domain=.${location.hostname}`;
        document.cookie = `${nome}=; Max-Age=0; path=/`;
      }
      location.reload();
    }
  });
});

document.querySelectorAll('[data-abrir-consentimento]').forEach((b) => b.addEventListener('click', () => (banner.hidden = false)));
```

Os botões **Aceitar** e **Recusar** têm o mesmo tamanho e o mesmo destaque, e nenhum cookie de medição existe antes do clique. Se o site usar fontes do Google, sirva-as do próprio site com o [Fontsource](https://fontsource.org): carregar de `fonts.googleapis.com` envia o IP de quem visita ao Google antes de qualquer consentimento.

### B8. Meça a jornada com eventos do GA4

O GA4 já registra sozinho o `page_view` de cada página, com o parâmetro `content_group` (a seção do site) definido no layout. Os outros momentos da navegação você envia em `src/scripts/eventos.ts`, usando os [nomes de evento recomendados pelo GA4](https://support.google.com/analytics/answer/9267735?hl=pt-BR) sempre que existe um:

```ts
// Eventos do GA4 com os nomes e parâmetros padrão. Sem aceite, nada é enviado.
const w = window as any;
const enviar = (evento: string, params: Record<string, unknown>) => {
  if (w.gaCarregado) w.gtag('event', evento, params);
};

// Cliques em links: conteúdo escolhido, contato, saída do site e downloads.
document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest('a');
  if (!a) return;
  const url = new URL(a.href, location.href);
  const link = { link_url: url.href, link_domain: url.hostname, link_text: a.textContent?.trim().slice(0, 100) };

  if (url.protocol === 'mailto:' || /linkedin\.com\/in\/|wa\.me/.test(url.href)) {
    const method = url.protocol === 'mailto:' ? 'email' : url.hostname.includes('linkedin') ? 'linkedin' : 'whatsapp';
    enviar('generate_lead', { method }); // sem o endereço: nada de dado pessoal
    if (url.protocol === 'mailto:') return;
  }

  if (url.origin !== location.origin) {
    enviar('click', { ...link, outbound: true });
  } else if (url.pathname.endsWith('.md') || url.pathname.endsWith('llms.txt')) {
    enviar('view_markdown', link);
  } else if (/\.(pdf|zip|csv|xlsx?|docx?)$/i.test(url.pathname)) {
    const file_name = url.pathname.split('/').pop()!;
    enviar('file_download', { ...link, file_name, file_extension: file_name.split('.').pop() });
  } else {
    const [secao, slug] = url.pathname.split('/').filter(Boolean);
    if (secao === 'artigos' && slug) enviar('select_content', { content_type: 'artigo', content_id: slug });
  }
});

// Rolagem: marcos de 25, 50, 75 e 90%.
const vistos = new Set<number>();
addEventListener('scroll', () => {
  if (!w.gaCarregado) return;
  const pct = (scrollY / (document.documentElement.scrollHeight - innerHeight)) * 100;
  for (const marco of [25, 50, 75, 90]) {
    if (pct >= marco && !vistos.has(marco)) {
      vistos.add(marco);
      enviar('scroll', { percent_scrolled: marco });
    }
  }
}, { passive: true });

// Leitura até o fim do artigo (não existe evento padrão para isso).
const fim = document.querySelector('article > :last-child');
if (fim) {
  const obs = new IntersectionObserver(([entrada]) => {
    if (!entrada.isIntersecting || !w.gaCarregado) return;
    obs.disconnect();
    enviar('read_complete', { content_id: location.pathname.split('/').filter(Boolean)[1] });
  });
  obs.observe(fim);
}
```

- Nada é enviado sem aceite: a função `enviar` confere `gaCarregado` antes.
- Nenhum parâmetro leva dado pessoal. No contato por e-mail, vai só o `method`, nunca o endereço.
- `click`, `file_download` e `scroll` usam os mesmos nomes e parâmetros da medição otimizada do GA4. Por isso, no passo 6 você desliga essas opções no painel, para não contar em dobro.

Rode `npm run build` e olhe a pasta `dist/`: lá estão `index.html`, a página do artigo, `privacidade/`, `404.html`, `artigos/meu-primeiro-texto.md`, `rss.xml`, `llms.txt`, `llms-full.txt`, `robots.txt` e `sitemap-index.xml`. A parte técnica está completa; os passos 5 e 6 explicam o que cada peça faz e o que configurar no Google Analytics.

## 5. O que já vem pronto para SEO e GEO

SEO é aparecer bem no Google. GEO (*generative engine optimization*) é ser encontrado, entendido e citado por IAs como ChatGPT, Claude e Perplexity. As duas coisas começam no mesmo lugar: páginas que uma máquina consegue ler sem esforço. Pelo caminho A ou pelo B, o seu site já tem:

### Páginas que uma máquina lê sem esforço

- **HTML estático.** O Astro transforma o markdown em páginas prontas na hora do build. Buscadores e IAs recebem o texto direto, sem precisar rodar JavaScript.
- **Um `<head>` completo em cada página:** `<title>` e `<meta name="description">` vindos do `titulo` e da `descricao`; `<link rel="canonical">`, para o Google saber qual é a URL oficial; `hreflang` com o idioma; Open Graph e Twitter Card com imagem, tamanho e texto alternativo em todas as páginas, para o link aparecer com título, resumo e imagem no LinkedIn, no WhatsApp e no X; e links para o RSS, o `llms.txt` e a versão markdown da página.

### Datas, sitemap e dados estruturados

- **Datas de verdade.** A publicação tem hora e fuso (8h30 de Brasília se você não disser outra), e a modificação é a hora do último commit do arquivo. O mesmo valor vai para o `article:modified_time`, o `dateModified` do JSON-LD e o `lastmod` do sitemap, então buscadores e IAs sabem quando o texto mudou de fato.
- **Sitemap e robots.** O plugin [`@astrojs/sitemap`](https://docs.astro.build/pt-br/guides/integrations-guide/sitemap/) gera o `sitemap-index.xml` a cada build, o site publica também `/sitemap.xml`, e o `robots.txt` aponta para os dois.
- **Dados estruturados.** Todas as páginas dizem quem escreve (`Person`, com os perfis em `sameAs`) e qual é o site (`WebSite`). Cada artigo leva `BlogPosting` com título, datas, autor e imagem, e a trilha de navegação (`BreadcrumbList`). É o que ajuda o Google a mostrar data, autor e trilha no resultado, e as IAs a saber de quem é o texto. Confira com o [teste de pesquisa aprimorada](https://search.google.com/test/rich-results) e com o [validador do schema.org](https://validator.schema.org/).
- **Um único `<h1>` por página**, que é o título dela, e **cabeçalhos sem pular nível**: depois do `<h1>` vem `<h2>`, depois `<h3>`. Numa lista de cards logo abaixo do título da página, o título de cada card é `<h2>`, não `<h3>`; o visual fica no CSS. Até o texto do `<noscript>` usa `<p>`: ferramentas de SEO contam o `<h1>` que está ali dentro também.

### Arquivos para IAs, erro 404 e acessibilidade

- **Arquivos para IAs:** `/llms.txt` com o índice de tudo, `/llms-full.txt` com o texto completo, cada artigo também em markdown, trocando o final da URL por `.md`, e um `robots.txt` que libera os crawlers de IA pelo nome.
- **Uma página 404 útil**, que leva de volta ao conteúdo em vez de perder a visita.
- **Acessibilidade:** todo link tem `title` (os do markdown ganham um automaticamente) e toda imagem tem texto alternativo. Ajuda leitores de tela e dá a buscadores e IAs mais contexto sobre cada link e imagem.

Tudo isso sai dos mesmos arquivos markdown. Você escreve uma vez e cada formato é gerado sozinho.

### Feche as contas que as ferramentas de SEO cobram

Ferramentas como o Semrush e o PageSpeed Insights apontam sempre as mesmas coisas. Estas valem para os dois caminhos:

#### Títulos, descrições e cabeçalhos

- **Título e descrição únicos.** Duas páginas com o mesmo `<title>` ou a mesma descrição competem entre si no Google, e o Semrush acusa. Em itens parecidos, diga na descrição o que cada um tem de diferente.
- **Título e descrição no tamanho certo.** O Google corta o título perto de 60 caracteres e a descrição perto de 155. Mire em 50 a 60 no título e 100 a 155 na descrição. Quando o título do texto precisa ser longo, ponha um `tituloSeo` no frontmatter e use no layout: `const t = tituloSeo ?? titulo;`. O campo entra no schema como `tituloSeo: z.string().optional()`.
- **Uma conferência no build.** No caminho A, `scripts/paginas.mjs` roda no fim de cada build e quebra o build quando um título sai de 30 a 60 caracteres, uma descrição sai de 100 a 155, um cabeçalho pula nível, uma página fica sem `<h2>`, duas páginas repetem título, descrição ou `<h1>`, ou um trecho passa de 300 palavras sem subtítulo. Também avisa quando uma página não tem exatamente um `<h1>` ou um JSON-LD não abre. Rode `npm run verificar` para conferir o `dist/` a qualquer momento. No caminho B, copie esse arquivo e registre a integração no `astro.config.mjs`: `integrations: [sitemap(), paginas]`.

#### Endereços, links e dados estruturados

- **Um endereço só para cada página.** O GitHub Pages redireciona `/artigos` para `/artigos/`, e cada redirecionamento custa uma ida e volta no celular e confunde o buscador sobre qual é o endereço oficial. Escolha a forma com barra no final e use em tudo: links internos, canonical, `og:url`, JSON-LD, sitemap, RSS e `llms.txt`. No `astro.config.mjs`, ponha `trailingSlash: 'always'` e `build: { format: 'directory' }`, e escreva os links como `/artigos/` e `/artigos/${id}/`. No caminho A, o `scripts/paginas.mjs` quebra o build se achar um endereço do site sem a barra, com `http` ou com `www`.
- **O tipo certo nos dados estruturados.** Uma página que fala de uma ferramenta não é a ferramenta. Se você marcar a página com `SoftwareApplication`, o Google cobra preço (`offers`) e nota (`aggregateRating`) que você não tem. Marque a página como `WebPage` e a ferramenta como `Thing` no campo `about`, com `name`, `description`, `url` e `sameAs` apontando para o site oficial.
- **Link externo abre em nova aba.** Todo link para outro site leva `target="_blank"` e `rel="noopener noreferrer"`: a pessoa não perde a página que estava lendo, e o site de destino não ganha acesso à sua aba nem fica sabendo de onde ela veio. Nos textos em markdown, o mesmo plugin que põe o `title` em cada link resolve isso; nos componentes, escreva os dois atributos. No caminho A, o `scripts/paginas.mjs` quebra o build se encontrar um link externo sem eles.
- **Endereços de exemplo como código, não como link.** Um link para `http://localhost:4321` vira link quebrado para quem lê e para o robô que confere o site. Escreva o endereço entre crases.

#### Velocidade no celular

- **Animação pesada depois da primeira pintura.** Bibliotecas de WebGL e de animação passam de 500 KB. Carregue com `import()` dentro de uma função que roda depois do evento `load` (no celular, no primeiro toque ou rolagem), use menos partículas em tela pequena e deixe o texto já visível no HTML, sem esperar o JavaScript. Fontes: `preload` só das duas que aparecem na primeira dobra, e uma fonte de reserva com `size-adjust` e `ascent-override` para o texto não pular quando a fonte de verdade chega.

### Escreva para ser citado

A estrutura técnica não compensa um texto vago. Uma IA que responde a uma pergunta procura um trecho que já seja a resposta, com fonte. Então:

- **comece cada seção pela frase-resposta**: a primeira frase depois do subtítulo responde à pergunta que o subtítulo faz, e o resto explica;
- **ponha o link da fonte na própria frase do dado**, de preferência a fonte primária, e não numa lista solta no fim;
- **use subtítulos (`##`) descritivos**, que digam do que a parte trata, e não títulos criativos que só fazem sentido para quem já leu;
- escreva o título com as palavras que alguém digitaria para achar o assunto, e faça a descrição dizer em uma frase o que a página entrega;
- assine com nome e data: buscadores e IAs dão mais peso a conteúdo com autoria clara.

## 6. Configure a privacidade e o Google Analytics 4

Pelo caminho A ou pelo B, o site já tem a política de privacidade em `/privacidade`, o banner de cookies e o Consent Mode v2. Sem aceite, nenhum cookie de medição é gravado e nada é enviado ao Google. Falta criar a propriedade e ajustar o painel.

1. Em [analytics.google.com](https://analytics.google.com), abra **Administrador → Criar → Propriedade**. Escolha o fuso horário e a moeda do Brasil.
2. Crie um **fluxo de dados da Web** com o endereço do site. Copie o **ID da métrica**, que começa com `G-`, e coloque no site: em `src/config.ts` (campo `ga4`) no caminho A, ou no lugar de `G-XXXXXXXXXX` no `Base.astro` no caminho B.
3. No mesmo fluxo, abra **Medição otimizada** (a engrenagem) e desligue **Rolagens**, **Cliques de saída** e **Downloads de arquivos**. O site envia esses eventos com os mesmos nomes e mais detalhes; com as duas fontes ligadas, cada um conta em dobro. Deixe **Visualizações de página** ligada.
4. Em **Administrador → Coleta e modificação de dados → Retenção de dados**, mude a retenção de eventos para **14 meses**, o prazo que a política de privacidade informa (o padrão é 2 meses).
5. Em **Administrador → Coleta de dados**, deixe os **indicadores do Google** (*Google signals*) desligados, como diz a política.
6. Em **Administrador → Exibição de dados → Eventos**, marque `generate_lead` como **evento-chave**: é o clique de contato, a conversão de um site pessoal.
7. Em **Administrador → Definições personalizadas**, crie uma dimensão personalizada com escopo de evento para cada parâmetro próprio que quiser ver nos relatórios: `content_type`, `content_id`, `method`, `percent_scrolled`, `link_url` e `outbound`; no caminho A, também `page_type`, `ui_location`, `content_tags` e `code_language`, e uma métrica personalizada para `reading_time_sec`. O `content_group` não precisa: ele já aparece como **Grupo de conteúdo**.

### Os eventos que o site envia

Estes são os eventos que o site envia. Os nomes são os [recomendados](https://support.google.com/analytics/answer/9267735?hl=pt-BR) e os da [medição otimizada](https://support.google.com/analytics/answer/9216061?hl=pt-BR) do GA4; os quatro últimos são próprios porque não há um padrão para eles. No caminho A, todos levam também `page_type` (home, lista, artigo, tutorial) e `ui_location` (menu, lista, texto, rodapé), para saber de onde veio cada clique:

| Evento | Quando | Parâmetros |
|---|---|---|
| `page_view` | Cada página aberta (automático) | `content_group`, mais `page_type` e `content_id` no caminho A |
| `scroll` | Rolou 25, 50, 75 e 90% da página | `percent_scrolled` |
| `select_content` | Clicou num artigo, tutorial ou item de lista | `content_type`, `content_id` |
| `click` | Clicou num link para outro site | `link_url`, `link_domain`, `link_text`, `outbound` |
| `file_download` | Baixou um PDF, planilha ou arquivo compactado | `file_name`, `file_extension`, `link_url` |
| `generate_lead` | Clicou para entrar em contato (e-mail, LinkedIn, WhatsApp) | `method` |
| `share` | Compartilhou um texto (caminho A) | `method`, `content_type`, `item_id` |
| `exception` | Um erro de JavaScript na página (caminho A) | `description`, `fatal` |
| `read_complete` | Chegou ao fim de um artigo | `content_id`, mais `reading_time_sec` no caminho A |
| `view_markdown` | Abriu a versão `.md` de uma página (no caminho B, também o `llms.txt`) | `link_url` |
| `view_llms_txt` | Abriu o `llms.txt` ou o `llms-full.txt` (caminho A) | `link_url`, `file_name` |
| `copy_code` | Copiou um bloco de código (caminho A) | `code_language` |

### Confira se a medição funciona

Publique o site, abra-o, aceite os cookies e navegue. Em **Relatórios → Tempo real**, a visita aparece em segundos. Para ver cada evento com os parâmetros, instale a extensão [Google Analytics Debugger](https://chromewebstore.google.com/detail/google-analytics-debugger/jnkmfdileelhofjcijamephohjechhna) e abra **Administrador → DebugView**. Depois, recuse os cookies pelo link do rodapé e confira, na aba **Rede** das ferramentas do navegador, que nenhuma requisição vai para `google-analytics.com`.

## 7. Publique no GitHub Pages

Se você seguiu o caminho B, crie o arquivo de deploy `.github/workflows/publicar.yml` (no caminho A ele já existe):

```yaml
name: Publicar site

on:
  push:
    branches: [main]
  schedule:
    # Todo dia às 8h31 de Brasília: publica artigos agendados para hoje
    - cron: '31 11 * * *'
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
        with:
          # histórico completo: a data de modificação de cada página vem do último commit do arquivo
          fetch-depth: 0
      - uses: actions/setup-node@v6
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v5
        with:
          path: dist
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v5
```

A cada push na `main`, ele instala as dependências, roda `npm run build` e publica a pasta `dist`. O `fetch-depth: 0` baixa o histórico inteiro do git; sem ele, o Actions baixa só o último commit e todas as páginas sairiam com a mesma data de modificação. É o fluxo descrito na [documentação oficial do Astro para GitHub Pages](https://docs.astro.build/pt-br/guides/deploy/github/). Agora, para os dois caminhos:

1. Crie um repositório **público** no GitHub. Dê o nome de `seu-usuario.github.io` se não for usar domínio próprio: esse nome faz o site abrir direto na raiz.
2. Envie o projeto:

   ```bash
   git add .
   git commit -m "Primeira versão do site"
   git branch -M main
   git remote add origin https://github.com/seu-usuario/seu-usuario.github.io.git
   git push -u origin main
   ```

3. No repositório, abra **Settings → Pages** e, em **Build and deployment → Source**, escolha **GitHub Actions**.
4. Acompanhe a aba **Actions**. Quando o workflow "Publicar site" terminar, o site estará no ar.

> **Atenção ao nome do repositório.** Com outro nome (por exemplo `meu-site`) e sem domínio próprio, o site fica em `seu-usuario.github.io/meu-site`. Nesse caso, acrescente `base: '/SEU-REPO'` no `astro.config.mjs` (com o nome do repositório no lugar de `SEU-REPO`) e escreva os links internos com esse prefixo, como `/SEU-REPO/artigos/...`. Sem isso, estilos, imagens e links quebram. O jeito mais simples de evitar o problema é usar o nome `seu-usuario.github.io` ou um domínio próprio.

## 8. Abra o repositório: licenças e arquivos padrão

O repositório é público, então diga o que pode ser feito com ele. Uma boa divisão para um blog é usar **duas licenças**:

- **Código sob [MIT](https://opensource.org/license/mit):** qualquer pessoa pode copiar e adaptar. Vale para `src/`, a configuração, `.github/` e os blocos de código dos tutoriais, que existem justamente para ser copiados.
- **Conteúdo sob [CC BY-ND 4.0](https://creativecommons.org/licenses/by-nd/4.0/deed.pt-br):** os textos e as imagens podem ser compartilhados e citados com crédito (nome do autor, título e link para a URL original), mas não alterados. Se preferir permitir adaptações, use a [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.pt-br).

### Os arquivos padrão do repositório

No caminho A, os arquivos abaixo já existem: troque o nome no `LICENSE`, os textos do `README.md`, o usuário do `CODEOWNERS` e os endereços do `security.txt` pelos seus. No caminho B, crie:

| Arquivo | Para que serve |
|---|---|
| `LICENSE` | O texto da licença MIT, com o seu nome e o ano. O GitHub mostra a licença no topo do repositório |
| `LICENSE-CONTENT.md` | A licença do conteúdo: quais pastas são conteúdo, quais são código, e como citar |
| `README.md` | O que é o site, como rodar, a estrutura de pastas e as licenças |
| `CONTRIBUTING.md` | O que aceita contribuição. Num blog: pull requests de código sim; texto autoral só via issue de correção |
| `SECURITY.md` | Como reportar uma vulnerabilidade em particular, pelo reporte privado do GitHub, sem expor seu e-mail |
| `CODE_OF_CONDUCT.md` | O [Contributor Covenant](https://www.contributor-covenant.org/pt-br/version/2/1/code_of_conduct/), em português |
| `.github/ISSUE_TEMPLATE/` e `.github/PULL_REQUEST_TEMPLATE.md` | Modelos que pedem as informações certas em cada issue e pull request |
| `.github/CODEOWNERS` | Quem revisa cada pull request. Uma linha basta: `* @seu-usuario` |
| `.github/dependabot.yml` | Pull requests semanais atualizando as dependências |
| `public/.well-known/security.txt` | O padrão [RFC 9116](https://www.rfc-editor.org/rfc/rfc9116): onde reportar problemas de segurança |

O `.github/dependabot.yml`, para o npm e para as Actions do workflow:

```yaml
version: 2
updates:
  - package-ecosystem: npm
    directory: /
    schedule:
      interval: weekly
  - package-ecosystem: github-actions
    directory: /
    schedule:
      interval: weekly
```

O `public/.well-known/security.txt`. Troque o usuário e o repositório, e renove o `Expires` antes de vencer (no máximo um ano):

```text
Contact: https://github.com/seu-usuario/seu-usuario.github.io/security/advisories/new
Expires: 2027-12-01T00:00:00.000Z
Preferred-Languages: pt, en
Policy: https://github.com/seu-usuario/seu-usuario.github.io/blob/main/SECURITY.md
```

### A licença no site e as proteções do GitHub

Diga a licença também no site: um link no rodapé e, no JSON-LD, o campo `license` (já está no `Base.astro` e no `[slug].astro` do caminho B). Por fim, ative no GitHub:

1. **Settings → Code security → Private vulnerability reporting:** ligue. É o que faz o link do `SECURITY.md` e do `security.txt` funcionar.
2. **Settings → Code security → Dependabot alerts** e **Dependabot security updates:** ligue.
3. **Settings → General → Features:** deixe **Issues** ligado, para as correções de conteúdo.

## 9. Use seu próprio domínio (opcional)

1. Compre um domínio em qualquer registrador.
2. No DNS do domínio:
   - para um subdomínio (`blog.seudominio.com`), crie um registro `CNAME` apontando para `seu-usuario.github.io`;
   - para o domínio raiz (`seudominio.com`), crie quatro registros `A` para `185.199.108.153`, `185.199.109.153`, `185.199.110.153` e `185.199.111.153`.
3. Crie o arquivo `public/CNAME` com o domínio, numa linha só, e coloque o mesmo domínio em **Settings → Pages → Custom domain**.
4. Troque o `site` do `astro.config.mjs` e o endereço do `public/robots.txt` pelo domínio novo.
5. Quando o GitHub validar o DNS, marque **Enforce HTTPS**. O certificado é grátis e renovado automaticamente.

Os detalhes e os endereços atualizados estão na [documentação de domínios do GitHub Pages](https://docs.github.com/pt/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## 10. Agende publicações

O site é estático, então um artigo com data futura só aparece quando o site é reconstruído. Por isso o workflow do passo 7 também roda todo dia por agendamento:

```yaml
schedule:
  - cron: '31 11 * * *'   # 11h31 UTC = 8h31 em Brasília
```

Quem decide o que entra é o filtro de `src/lib.ts`: só o que não é rascunho e cuja data já chegou. Para agendar, basta commitar o artigo com a data do dia em que ele deve sair. Para segurar um texto sem mexer na data, use `rascunho: true`.

## 11. Depois de publicar

- Para cada texto novo, crie o `.md`, faça commit e push. Em um ou dois minutos ele está no ar.
- Para corrigir um texto já publicado, edite o arquivo e faça commit. O histórico do git guarda todas as versões.
- Cole o link de um artigo no LinkedIn ou no WhatsApp para conferir título, resumo e imagem antes de divulgar.
- Uma vez por mês, abra o GA4 em **Relatórios → Engajamento → Páginas e telas** e veja quais textos são lidos até o fim (`read_complete`) e quais trazem contato (`generate_lead`). É o melhor guia do que escrever a seguir.
- Se acrescentar outra ferramenta que grava cookies ou coleta dados, atualize a política de privacidade e a data dela.

## Confira antes de divulgar

- `/sitemap-index.xml` abre e o sitemap dentro dele lista todas as páginas.
- `/llms.txt` mostra o índice, com um link e uma descrição para cada texto.
- Uma página terminada em `.md` (por exemplo `/artigos/meu-primeiro-texto.md`) devolve o texto em markdown.
- O [Teste de pesquisa aprimorada do Google](https://search.google.com/test/rich-results) reconhece os dados estruturados de um artigo.
- O site está cadastrado no [Google Search Console](https://search.google.com/search-console), com o endereço `/sitemap-index.xml` enviado em **Sitemaps**.
- Numa janela anônima, o banner aparece, e antes do clique não há cookie `_ga` nem requisição para `google-analytics.com`.
- Depois de **Aceitar**, a visita aparece em **Tempo real** no GA4, e os eventos de rolagem e clique aparecem no **DebugView**.
- O link **Cookies** do rodapé reabre o banner, e **Recusar** apaga os cookies `_ga`.
- `/privacidade` abre e tem o seu nome, o seu canal de contato e a data certa.
- `/sitemap.xml` abre, e o código-fonte de um artigo (**Ctrl+U**) mostra `og:image`, `twitter:image` e um `article:modified_time` com hora, não `T00:00`.
- `/.well-known/security.txt` abre, e o link dele leva ao formulário de reporte privado do GitHub.
- `npm run verificar` termina com "tudo dentro do esperado": títulos, descrições, um `<h1>` por página, JSON-LD válido, todo link externo abrindo em nova aba, todo endereço interno igual ao da canonical, nenhum cabeçalho pulando nível e nenhum título ou descrição repetido.
- O [PageSpeed Insights](https://pagespeed.web.dev/) no celular não acusa `Cumulative Layout Shift` acima de 0,1 nem redirecionamento na URL do artigo.
- Nenhum link sem `title` e nenhuma imagem sem `alt`: abra uma página, clique com o botão direito em **Inspecionar** e, no console, rode `document.querySelectorAll('a:not([title]), img:not([alt])').length`. O resultado deve ser `0`.

## Se algo der errado

- **O build falhou no Actions:** abra o log da etapa `npm run build`. Quase sempre é um campo obrigatório faltando no frontmatter de um `.md`; a mensagem diz o arquivo e o campo.
- **O frontmatter dá erro mesmo com todos os campos:** procure dois-pontos sem aspas no `titulo` ou na `descricao`.
- **O site abriu sem estilo e com imagens quebradas:** o repositório não se chama `seu-usuario.github.io` e falta o `base` do passo 7.
- **O artigo não apareceu:** confira se a data já chegou e se ele não está com `rascunho: true`. Para rodar o build agora, sem esperar o horário agendado, use **Actions → Publicar site → Run workflow**.
- **`npm ci` falhou no Actions:** falta o `package-lock.json` no repositório. Ele é criado pelo `npm install`; faça commit dele.
- **Nada aparece no GA4:** confira se você aceitou os cookies, se o ID `G-` é o do fluxo certo e se um bloqueador de anúncios não está barrando o Google Analytics (teste numa janela sem extensões).
- **Todas as páginas com a mesma data de modificação:** falta o `fetch-depth: 0` no `actions/checkout` do workflow (passo 7).
- **Eventos contados em dobro:** a medição otimizada continua ligada para rolagens, cliques de saída ou downloads. Desligue as três no fluxo de dados (passo 6).
- **O domínio não valida:** mudanças de DNS podem levar algumas horas para propagar. O arquivo `public/CNAME` precisa ter exatamente o mesmo domínio configurado no GitHub.
