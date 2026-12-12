---
titulo: "Ninguém me ensinou a usar IA. Então eu aprendi errando em público."
tituloSeo: "Ninguém me ensinou a usar IA: aprendi errando em público"
descricao: "Só 26,5% de quem usa IA no Brasil recebeu treinamento. Como eu aprendi publicando todo dia, errando em público e transformando cada erro em regra escrita."
data: 2026-12-15T08:30:00-03:00
capa: /capas/capa-artigo-15-12.jpg
capaAlt: "Capa do artigo: partículas âmbar dispersas se organizando em linhas retas sobre fundo escuro, com o título Ninguém me ensinou a usar IA"
tags: [aprendizado, IA Hoje, método, dados, carreira]
serie: Bastidores com IA
---

Fim de ano é época de avaliação de desempenho, de plano de desenvolvimento e daquela pergunta: "o que você aprendeu este ano?".

Se a pergunta for sobre IA, os números do Brasil são curiosos. 75% dos profissionais brasileiros usaram IA no trabalho nos últimos 12 meses, acima da média global de 64% ([PwC, via SBT News](https://sbtnews.sbt.com.br/noticia/economia/retrospectiva-2026-a-ia-no-trabalho-e-o-que-vem-em-2027)). Mas, numa [pesquisa da Serasa Experian](https://sbtnews.sbt.com.br/noticia/economia/retrospectiva-2026-a-ia-no-trabalho-e-o-que-vem-em-2027), só 26,5% de quem usa IA recebeu algum treinamento ou orientação. Quase um terço não recebeu preparo nenhum.

Ou seja: a maioria está aprendendo sozinha. Eu também.

E não é por falta de curso. É que o que eu queria fazer não estava em curso nenhum. Não existia aula de "como fazer uma IA produzir um jornal inteiro de madrugada num notebook". Então eu fui aprender do único jeito que encontrei: construindo algo de verdade, com gente assistindo.

## Por que "em público"

Porque o erro só ensina quando alguém vê. O [IA Hoje](https://www.iahoje.news/) começou como um podcast diário, só em áudio. Hoje é um jornal em vídeo, com episódio, Shorts, YouTube, TikTok e Substack, produzido inteiro por IA.

Eu poderia ter feito tudo isso numa pasta no meu computador, sem ninguém ver. Teria errado menos em público. E teria aprendido muito menos.

Publicar todo dia muda três coisas:

- **O erro aparece rápido.** Não dá para fingir que está bom quando um vídeo está no ar.
- **O erro tem consequência.** Visualização, comentário, retenção. É feedback de verdade, não opinião de quem quer ser gentil.
- **O erro precisa de resposta.** Não basta perceber. Tem que corrigir antes da edição da noite seguinte.

## Os erros que mais me ensinaram

Os erros que mais me ensinaram foram os que viraram regra escrita no dia seguinte. Quatro deles vieram do IA Hoje.

**Um episódio saiu do ar.** A narração foi publicada com palavras embaralhadas. Ninguém tinha conferido o que a voz sintética realmente disse. A lição não foi "tomar mais cuidado". Foi criar uma etapa em que outra IA, o [Whisper](/habilidades/#whisper), escuta cada fala e compara com o roteiro. Se não bate, regrava. Se não bate depois de quatro tentativas, não publica.

**O roteiro parecia redação escolar.** O texto estava certo, mas ninguém fala daquele jeito. Frases longas, parênteses, "entretanto". Aprendi que texto para ouvir é outra coisa, e virou regra: no máximo 24 palavras por frase.

**O vídeo era um slide.** Numa edição, 61 de 72 cenas eram só texto na tela. Hoje cada fala tem uma animação presa à palavra dita naquele instante, e nenhum trecho passa de 3,6 segundos parado.

**Eu quis mudar tudo a cada número.** Um título foi mal, eu queria trocar o formato inteiro. Aprendi a ter paciência: abaixo de mil impressões, nenhum resultado vira conclusão.

## O mesmo método, fora do IA Hoje

O método não vale só para o jornal: este site foi construído do mesmo jeito, com a IA fazendo e eu conferindo em público, e os erros dele também viraram regra.

- **O texto tinha cara de IA.** Os primeiros rascunhos estavam cheios de travessão, um sinal que o brasileiro não usa no dia a dia e que denuncia texto gerado. Virou uma linha no arquivo de instruções que toda sessão lê: nada de travessão, em nenhum texto.
- **O tutorial era um relato.** Pedi um passo a passo e recebi a história de como o site foi feito. Virou regra: tutorial é para o leitor reproduzir, relato é artigo. O resultado é o [tutorial de como criar um site grátis com Astro e GitHub Pages](/tutoriais/site-gratis-astro-github-pages/).
- **O build passou e o site quebrou.** Uma mudança pequena fez as partículas da página inicial sumirem, e o build não reclamou de nada. Só apareceu porque abri no navegador. É a mesma lição da narração embaralhada: [confiar na medição, não no relato](/sobre/#princípios).

## Nenhum projeto nasce perfeito

Fora da tela, nos projetos de dados, a lição é a mesma. Todo fluxo de dados que eu vi funcionar começou feio: uma planilha exportada à mão, um cruzamento feito no fim do dia, um número que só uma pessoa sabia de onde vinha. O erro não é começar assim. O erro é parar aí, ou achar que precisava começar pronto.

O desenho que eu já vi se repetir muitas vezes tem quatro etapas. Os nomes mudam; as etapas, quase nunca.

1. **Dados soltos e cruzamento manual.** Funciona, mas depende de uma pessoa e erra sem avisar. O valor desta fase é mostrar qual pergunta importa.
2. **Cruzamento automatizado.** As exportações continuam manuais, mas o cruzamento vira regra escrita. O erro deixa de ser de digitação e passa a ser de regra, muito mais fácil de achar.
3. **Extração automatizada.** As fontes passam a ser lidas sozinhas, num horário fixo. Aparece um problema novo: a fonte muda sem avisar, e o fluxo precisa perceber.
4. **Fluxo ELT completo.** Extrair, carregar e transformar viram uma linha só, com testes em cada passagem, até o painel onde as pessoas decidem. O trabalho deixa de ser fazer o número e passa a ser cuidar do fluxo que faz o número.

Nenhuma dessas etapas é a errada. Cada uma é a certa para o momento do projeto, e cada uma é imperfeita de um jeito diferente. É o mesmo ciclo do IA Hoje: publicar, errar, escrever a regra, subir um degrau.

## A IA que segura o que aparece

Quando se fala em IA, a imagem que vem é a do chat que responde perguntas. Essa é a IA generativa, e ela tem lugar: resumir, explicar, escrever a primeira versão de uma consulta ou de um roteiro.

Mas o que mais mudou o meu dia a dia foi outra coisa: a IA especialista. Um modelo que faz uma tarefa só, sempre do mesmo jeito, e é medido pelo quanto erra. O Whisper conferindo a narração é isso. Num fluxo de dados, é o classificador que reconhece um tipo de falha ou percebe que o formato de uma fonte mudou.

A IA generativa ajuda a construir; a especialista ajuda o que foi construído a ficar de pé. O painel bonito e o vídeo no ar são a parte visível. O que faz tudo continuar certo amanhã é a checagem que barra um dado incompleto e a regra que nasceu de um erro e nunca mais deixou ele passar. A IA não é o que aparece. É o que segura o que aparece.

## O método que sobrou

O método que sobrou cabe em cinco passos. Não é tutorial, mas é o que eu repetiria se começasse hoje:

1. **Escolha um projeto com plateia.** Pode ser pequeno. O importante é que alguém veja o resultado.
2. **Transforme cada erro numa regra escrita.** Não "vou prestar mais atenção", mas "isso agora é conferido automaticamente". É a prática que eu mais repito: [cada erro vira uma regra escrita](/sobre/#princípios).
3. **Corrija a causa, nunca afrouxe o limite.** Se a regra está reprovando, o problema está no trabalho, não na regra.
4. **Meça antes de mudar.** Opinião forte com dado fraco é o jeito mais rápido de andar em círculo.
5. **Escreva o que a IA não pode fazer.** Os limites são tão parte do aprendizado quanto as capacidades.

Esta newsletter, aliás, é o passo 1 de novo: mais um projeto com plateia. E o [site onde ela fica](/portfolio/) também, com o código aberto no GitHub para quem quiser ver cada erro corrigido.

## O que isso diz sobre 2027

Para 2027, o que conta é a capacidade de aprender, não a ferramenta. A [Korn Ferry](https://sbtnews.sbt.com.br/noticia/economia/retrospectiva-2026-a-ia-no-trabalho-e-o-que-vem-em-2027) ouviu mais de 1.300 líderes para o Talent Trends 2027. A habilidade mais pedida não é "saber IA". É adaptabilidade, seguida de pensamento crítico. Fluência em IA aparece no fim da lista.

Faz sentido. Ferramenta muda a cada mês. O que fica é a capacidade de testar, errar, medir e ajustar rápido.

Olhando para os projetos que funcionaram, no jornal e nos dados, três qualidades aparecem sempre, e nenhuma depende de ferramenta:

- **Pensamento estruturado:** saber em que etapa o projeto está e qual é a próxima, sem pular para o desenho final.
- **Ceticismo treinado:** desconfiar do número que parece bom demais e conferir antes de mostrar. A IA processa; eu confirmo.
- **Visão de sistema:** enxergar o fluxo inteiro, da fonte à decisão, e saber que um ajuste numa ponta muda a outra.

Todas ficam mais fortes a cada erro que vira regra escrita.

E tem um dado que me chamou atenção: só 15% dos brasileiros dizem que usar IA bem está entre os comportamentos mais valorizados no trabalho. Talvez porque ainda é difícil enxergar esse aprendizado. Ele acontece sozinho, de madrugada, numa pasta que ninguém vê.

Por isso acho que aprender em público vale a pena. Não para se mostrar, mas para que o aprendizado deixe rastro.

**E você: o que aprendeu sobre IA em 2026 que nenhum curso te ensinou?**

## Fontes

- [SBT News: retrospectiva 2026, a IA no trabalho e o que vem em 2027 (PwC Hopes and Fears 2026, Serasa Experian, Korn Ferry Talent Trends 2027)](https://sbtnews.sbt.com.br/noticia/economia/retrospectiva-2026-a-ia-no-trabalho-e-o-que-vem-em-2027)
- [Bain: uso de IA chega a 95% das empresas no Brasil](https://www.bain.com/pt-br/insights/uso-de-ia-chega-a-95-das-empresas-no-brasil/)
