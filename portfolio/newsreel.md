---
titulo: newsreel (laboratório aberto)
tituloSeo: "newsreel: laboratório aberto de vídeo e áudio com IA"
descricao: "newsreel, laboratório open source e local-first para produzir posts, vídeos longos, Shorts e podcasts com IA na própria máquina. O IA Hoje roda nele."
resumo: "Laboratório aberto: a ferramenta open source por trás do IA Hoje, para rodar na sua máquina."
data: 2026-12-08T22:00:00-03:00
atualizado: 2026-12-11
status: Laboratório aberto, open source
grupo: Laboratório aberto
schema: SoftwareSourceCode
ordem: 2
pagina: true
link: https://github.com/iahojenews/newsreel
proximo: { texto: "Testar a demo em 5 minutos", href: "https://github.com/iahojenews/newsreel#run-the-demo-in-5-minutes" }
tags: [open source, vídeo, podcast, IA local]
capa: /capas/capa-projeto-newsreel.jpg
capaAlt: "Capa do projeto newsreel: um caminho de partículas âmbar que sobe sobre fundo escuro"
---

## Em que pé está

O newsreel é um laboratório aberto, com código sob licença MIT. Ele nasceu do fluxo do [IA Hoje](/portfolio/ia-hoje/), que roda nele todos os dias, e foi aberto para qualquer pessoa testar. Se um dia virar produto, ótimo; hoje o compromisso é com o código aberto e com quem quiser experimentar.

É uma plataforma local-first: um post com artigo e fontes, um vídeo longo em 16:9, Shorts verticais e um episódio de podcast saem da sua máquina. A geração de áudio dos textos e a edição e criação dos vídeos rodam na própria máquina, com modelos e ferramentas abertas. A única licença paga é a do [Claude Code](/habilidades/claude-code/), que opera tudo.

## O que ele faz

- **Um pacote em Python** que faz o trabalho mecânico e bloqueia o que costuma dar errado: fato fora do dia coberto, palavra que a voz sintética embaralhou, cena parada, texto fora do quadro, link sem fonte.
- **Uma skill para o Claude Code** que conduz o agente da instalação à publicação. Você pede "produza a edição de hoje" e a skill diz o que fazer em cada etapa.
- **Idioma como configuração:** português, inglês ou espanhol.
- **Publicação opcional por API:** por padrão, ela acontece no seu navegador, nas contas em que você já está logado.

## Três portas para começar

- **Demo curta.** Renderiza em poucos minutos um Short publicado de verdade, sem baixar o modelo de voz. O comando está no começo do [README](https://github.com/iahojenews/newsreel#run-the-demo-in-5-minutes).
- **Tutorial.** O [passo a passo do newsreel](/tutoriais/jornal-diario-em-video-com-ia-newsreel/) vai da demo à primeira edição agendada.
- **Código.** O repositório está no [GitHub](https://github.com/iahojenews/newsreel) e o pacote no [PyPI](https://pypi.org/project/newsreel/).

## Além de notícias

Hoje o fluxo foi pensado para notícias do dia, porque é isso que o IA Hoje faz. A pauta, porém, é configuração: os temas e a janela de cobertura ficam num arquivo. É por aí que dá para testar outros formatos, como curiosidades de um assunto, temas em alta da semana ou um formato seu. Se você testar, conte como foi numa issue.

## Para onde vai

O caminho está aberto nas [issues do GitHub](https://github.com/iahojenews/newsreel/issues): medir o que o IA Hoje entrega hoje, fechar o ciclo de métricas, uma interface local para configurar o canal sem editar arquivo, rodar o modelo de linguagem na própria máquina, distribuir para mais plataformas, experimentar e aprender com os episódios passados, e generalizar a plataforma para outros formatos além de notícias.

São ideias em aberto, sem data prometida. É laboratório, e cada passo só anda quando o anterior se prova no ar. Se você testar e encontrar um problema, ou tiver uma ideia de formato, [abra uma issue](https://github.com/iahojenews/newsreel/issues): é lá que o caminho se decide.
