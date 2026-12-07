# Como contribuir

Obrigado pelo interesse. Este é o site pessoal de uma pessoa, então as regras dependem do que você quer mudar.

## Código: pull requests são bem-vindos

Correções e melhorias em `src/`, `astro.config.mjs`, `.github/` e arquivos de configuração (acessibilidade, desempenho, SEO, bugs) são bem-vindas.

1. Faça um fork e crie uma branch a partir da `main`.
2. Rode o site: `npm install` e `npm run dev` (Node.js 22 ou mais novo).
3. Antes de abrir o pull request, rode `npm run build` e confira que termina sem erro.
4. Descreva no pull request o que muda e como você testou. O modelo do pull request já traz a lista.

Ao contribuir com código, você concorda que ele seja distribuído sob a [licença MIT](LICENSE).

## Artigos e tutoriais de convidados: proponha por pull request

Quer publicar um artigo ou um tutorial aqui? O caminho é um pull request com o texto e o seu perfil de autor.

1. Faça um fork e crie uma branch a partir da `main`.
2. Crie o seu arquivo de autor em `autores/`. O nome do arquivo é o seu usuário do GitHub, por exemplo `autores/seu-usuario.md`:

   ```md
   ---
   nome: Seu Nome
   github: seu-usuario
   linkedin: https://www.linkedin.com/in/seu-perfil
   site: https://seu-site.com
   bio: Uma ou duas frases sobre quem você é e o que você constrói.
   ---
   ```

   `linkedin`, `x`, `instagram`, `facebook` e `site` são opcionais (URL completa). Você ganha uma página em `/autores/seu-usuario` com a bio e os seus textos.
3. Escreva o texto em markdown, com `autor: seu-usuario` no frontmatter:
   - **Artigo:** `artigos/AAAA-MM-DD-slug.md`. Relato de algo que você construiu ou viveu, com cada dado citado linkado à fonte (de preferência a primária) e uma seção `## Fontes` no final.
   - **Tutorial:** `tutoriais/slug.md`. Passo a passo para o leitor reproduzir, com título "Como fazer X", seções numeradas na ordem de execução, comandos exatos em blocos de código e uma seção "Se algo der errado".
4. Siga as regras de escrita do [CLAUDE.md](CLAUDE.md): português do Brasil, sem travessão nem meia-risca como pausa, sem dados pessoais ou internos de empresas.
5. Rode `npm run build` (o build falha se o `autor` não existir em `autores/`) e abra o pull request marcando **Proposta de texto** no modelo.

Eu reviso, peço ajustes se precisar e defino a data de publicação. O texto entra com a sua assinatura e o link para o seu GitHub, sob [CC BY-ND 4.0](LICENSE-CONTENT.md), com atribuição a você.

## Textos do Felipe: só correções, via issue

Os artigos, tutoriais e demais textos assinados por Felipe Venturini são autorais e não aceitam pull requests que os alterem. Se encontrou um erro (um dado errado, um link quebrado, um passo do tutorial que não funciona), abra uma issue com o modelo **Correção de conteúdo**, apontando o trecho e a fonte. A correção é feita pelo autor do texto, e o crédito fica na issue.

## Segurança

Não abra issue pública para vulnerabilidades. Veja [SECURITY.md](SECURITY.md).

## Conduta

Este projeto segue o [Código de Conduta](CODE_OF_CONDUCT.md). Ao participar, você concorda em respeitá-lo.

## Regras do repositório

O repositório é público: não envie dados pessoais nem informações de terceiros. As regras completas de conteúdo estão em [CLAUDE.md](CLAUDE.md).
