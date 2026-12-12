---
titulo: IA Hoje
tituloSeo: "IA Hoje: laboratório público de vídeo e áudio com IA"
descricao: "IA Hoje, laboratório público de produção de vídeo e áudio com IA: um jornal diário 100% automatizado, da pesquisa à publicação, no ar desde 2025."
resumo: "Laboratório público: um jornal diário sobre IA, em vídeo, Shorts e podcast, 100% automatizado."
data: 2025-05-19
atualizado: 2026-12-11
status: No ar todos os dias
grupo: No ar
schema: PodcastSeries
ordem: 1
pagina: true
link: https://www.youtube.com/@iahojenews
proximo: { texto: "Ver como é feito", href: "/portfolio/ia-hoje/" }
tags: [automação, vídeo, áudio, IA local]
capa: /capas/capa-projeto-ia-hoje.jpg
capaAlt: "Capa do projeto IA Hoje: uma onda de partículas âmbar sobre fundo escuro"
---

Construído e realizado por mim e pela [Sioux](https://sioux.ag).

## O que é hoje

O IA Hoje é um jornal diário sobre inteligência artificial: um episódio em vídeo de 8 a 12 minutos e um Short por notícia, publicados no YouTube, no TikTok, no Substack e nos apps de podcast. Ninguém grava, edita ou sobe nada. Toda noite uma tarefa agendada do [Claude Code](/habilidades/claude-code/) apura, escreve, narra, anima, confere e agenda a edição num notebook.

A geração de áudio dos textos e a edição e criação dos vídeos rodam na própria máquina. A única licença paga é a do [Claude Code](/habilidades/claude-code/), que opera tudo.

Hoje o valor dele é ser uma prova diária: se uma regra de automação funciona, ela aparece no ar na manhã seguinte. Se falha, também aparece. Por isso ele é, antes de tudo, um laboratório de produção de vídeo e áudio com IA.

## Como chegou até aqui

- **Maio de 2025.** Começou como um projeto pessoal para eu acompanhar o que acontece em IA sem precisar ler tudo, e virou um podcast diário em áudio.
- **Junho e julho de 2025.** A estreia saiu na imprensa especializada (as matérias estão no fim desta página).
- **Os tropeços.** Alguns episódios ficaram só em parte das plataformas. Daí nasceu a checagem do dia seguinte, que confirma que cada edição apareceu em todos os apps.
- **Novembro de 2026.** O áudio virou episódio em vídeo com cenas animadas, e cada notícia ganhou um Short com roteiro próprio.
- **Dezembro de 2026.** O fluxo inteiro foi aberto como o [newsreel](/portfolio/newsreel/), uma ferramenta que qualquer pessoa pode rodar na própria máquina.

## Como uma edição é feita

Cada etapa tem uma trava de qualidade. Se a trava não passa, a edição não sai.

1. **Pesquisa.** Busca as notícias do dia e confirma cada fato na fonte original. *Trava: fato fora do dia coberto, da 0h às 23h59, fica de fora.*
2. **Curadoria.** Compara com todas as edições anteriores. *Trava: notícia repetida só volta com fato novo.*
3. **Roteiro.** Texto em fala de conversa, com análise própria. *Trava: nenhuma frase passa de 24 palavras, e três checagens leem o texto antes da voz.*
4. **Voz.** Narração com um modelo aberto, na placa de vídeo do notebook. *Trava: o [Whisper](/habilidades/#whisper) transcreve cada fala; abaixo de 80% de semelhança com o roteiro, regrava.*
5. **Vídeo.** Cenas animadas presas à palavra falada, gravadas quadro a quadro. *Trava: pelo menos oito tipos de cena e no máximo 3,6 segundos sem movimento.*
6. **Shorts.** Um vídeo vertical por notícia, com roteiro próprio, de 61 a 90 segundos. *Trava: a mesma conferência de voz e de cena do episódio.*
7. **Publicação.** YouTube, TikTok, Substack e, pelo feed do Substack, os apps de podcast. *Trava: validação final de tudo, data lida na tela antes de agendar e checagem nos apps no dia seguinte.*

O caminho completo, com as ferramentas de cada etapa, está no artigo [Enquanto eu durmo, uma IA produz um jornal inteiro](/artigos/enquanto-eu-durmo-uma-ia-produz-um-jornal/).

## O que aprendi rodando isso

- **Corrigir a causa, nunca afrouxar o limite.** Quando algo falha, a correção conserta a entrega do dia e a regra que causou o erro.
- **Toda trava nasce de um defeito real.** A conferência da voz existe porque um episódio foi ao ar com palavras embaralhadas e precisou sair do ar.
- **Medir antes de mudar.** Abaixo de mil impressões, nenhum resultado vira conclusão.
- **O modelo é a parte menos interessante.** Troquei a voz e o motor de vídeo; o que faz diferença são as regras, as travas e o histórico do que deu errado.
- **Decidir o que a IA não faz.** Ela não inventa fato, não digita senha e não responde a crise: isso vem para mim.

## Para ir além

- **Montar um igual:** o [passo a passo com o newsreel](/tutoriais/jornal-diario-em-video-com-ia-newsreel/) vai da demo à primeira edição agendada.
- **A ferramenta:** o [newsreel](/portfolio/newsreel/) é o fluxo do IA Hoje aberto para qualquer pessoa.
- **As peças:** voz, transcrição, cenas e render estão em [Habilidades](/habilidades/#video), com a nota de cada uma.
- **Os bastidores:** o artigo [Enquanto eu durmo, uma IA produz um jornal](/artigos/enquanto-eu-durmo-uma-ia-produz-um-jornal/) conta como tudo funciona.
