---
titulo: "Enquanto eu durmo, uma IA produz um jornal inteiro. E aprende com os próprios erros."
tituloSeo: "Enquanto eu durmo, uma IA produz um jornal inteiro"
descricao: "Como funciona o IA Hoje, jornal diário em vídeo feito por IA num notebook entre 23h e 6h: as etapas da noite, as ferramentas e as regras que vêm dos erros."
data: 2026-12-08T08:30:00-03:00
capa: /capas/capa-artigo-ia-hoje-8-12.jpg
capaAlt: "Capa do artigo: partículas âmbar formando uma onda de voz sobre fundo escuro, com o título Enquanto eu durmo, uma IA produz um jornal inteiro"
tags: [IA Hoje, automação, IA local, Claude Code, vídeo]
serie: Bastidores com IA
---

Dezembro é o mês das retrospectivas e dos orçamentos do ano que vem. E a conversa sobre IA mudou de tom. Segundo a [Bain](https://www.bain.com/pt-br/insights/uso-de-ia-chega-a-95-das-empresas-no-brasil/), 95% das empresas brasileiras já usam IA. A pergunta deixou de ser "vale a pena testar?" e virou "o que dá para colocar de pé de verdade, e quanto isso custa?". Ao mesmo tempo, muita empresa [começou a trocar](https://www.computerweekly.com/br/reportagem/Soberania-de-IA-no-Brasil-Por-que-CIOs-estao-trocando-LLMs-globais-por-SLMs-em-2026) modelos gigantes na nuvem por modelos menores, rodando em casa.

Eu quis ver até onde dá para ir com o que cabe num notebook. O resultado é o **[IA Hoje](https://www.iahoje.news/)**.

E agora o fluxo inteiro é aberto. Ele virou o **[newsreel](https://github.com/iahojenews/newsreel)**, um repositório com licença MIT que qualquer pessoa pode baixar e adaptar ao próprio tema, e o [passo a passo para montar o seu](/tutoriais/jornal-diario-em-video-com-ia-newsreel/) está aqui no site.

## O que é

O IA Hoje é um jornal diário sobre inteligência artificial: um episódio em vídeo de 8 a 12 minutos, mais um vídeo curto para cada notícia, publicados no YouTube, no TikTok e no Substack. Ele é construído e realizado por mim e pela [Sioux](https://sioux.ag).

Ninguém grava, edita ou sobe nada. Toda noite, às 23h, uma tarefa agendada do [Claude Code](/biblioteca/claude-code/) acorda no meu notebook e faz o trabalho de uma redação inteira. Às 6h o episódio está no ar.

A edição de 1º de dezembro, por exemplo, saiu com um episódio de 9min20, quatro Shorts e quatro destinos de publicação.

## Uma noite do IA Hoje

Este é o caminho de uma edição, das 23h às 6h. Cada etapa abaixo é uma etapa do [newsreel](https://github.com/iahojenews/newsreel); se quiser reproduzir com comandos, o [tutorial](/tutoriais/jornal-diario-em-video-com-ia-newsreel/) mostra uma por uma.

### Da pauta ao roteiro

- **23h, ouvir antes de falar.** Pelo [Claude in Chrome](/biblioteca/claude-in-chrome/), com as minhas sessões já abertas, a rotina entra no YouTube Studio e no TikTok Studio, anota views, CTR, retenção e horário de cada post, e lê os comentários novos. Desses dados sai uma ou duas mudanças para a edição daquela noite.
- **Apuração.** Busca as notícias do dia, confirma cada fato na fonte original e descarta o que caiu fora da janela de 0h a 23h59. Uma notícia das 23h50 já ficou de fora por dez minutos. Regra é regra. O dia coberto é o dia do calendário, da 0h à 0h, e não "as últimas 24 horas". E publicado ontem não prova que aconteceu ontem: cada fato entra com a evidência da data.
- **Memória do que já saiu.** Antes de escolher, a rotina compara as notícias com todas as edições anteriores. A mesma notícia só volta se trouxer um fato novo do dia.
- **Embalagem antes do texto.** Título e miniatura, em três versões para teste A/B, são definidos antes do roteiro, como faz qualquer canal profissional. O roteiro é escrito para cumprir a promessa do título.
- **Roteiro em fala de conversa.** Uma história por pauta: o fato, a prova, o antes e depois, como funciona, duas ressalvas e o que fazer com isso. Pelo menos 40% de análise própria, não só resumo. Antes de gastar tempo com a voz, três checagens leem o texto: se soa como fala, se a voz vai pronunciar bem cada trecho e se cada notícia tem profundidade suficiente.

### Do roteiro ao vídeo publicado

- **Cenas palavra por palavra.** Cada frase ganha animações presas à palavra falada naquele instante. Se a cena pede uma palavra que a narração não disse, é erro, não aproximação. E o render é determinístico: o mesmo segundo do vídeo gera sempre o mesmo quadro.
- **Voz.** Um modelo aberto, o [VoxCPM](/biblioteca/voxcpm/), sintetiza a narração na placa de vídeo do notebook, uma GPU de 6 GB, imitando uma gravação de referência da minha própria voz. Cada trecho é gerado separado: mudar uma frase refaz só aquela frase. Depois, o [Whisper](/biblioteca/whisper/) escuta cada fala e compara com o roteiro. O que não bate é regravado.
- **Render.** O vídeo é montado como uma página animada, com a linha do tempo no [GSAP](/biblioteca/gsap/), e o [HyperFrames](/biblioteca/hyperframes/) grava quadro a quadro num navegador sem tela. O [FFmpeg](/biblioteca/ffmpeg/) fecha trilha, efeitos e volume no padrão das plataformas.
- **Conferência e publicação.** Cada fonte ganha um link curto no [Short.io](/biblioteca/short-io/) e uma validação final cobra tudo de uma vez. Se passar, o episódio é agendado para as 6h e os Shorts para 9h, 12h, 15h e 18h.

### Shorts, podcast e o dia seguinte

- **Shorts com roteiro próprio.** Cada notícia ganha um vídeo vertical que não é corte do episódio: tem roteiro próprio, abre com um número que é resultado do que aconteceu e dura de 61 a 90 segundos, porque, como registra o [FAQ do newsreel](https://github.com/iahojenews/newsreel/blob/main/docs/faq.md), o programa de recompensas do TikTok só paga vídeos com mais de um minuto.
- **Um post, todos os apps de podcast.** O episódio vai para o Substack com o artigo e todas as fontes. O feed RSS do Substack leva o episódio ao Apple Podcasts, ao Spotify e ao Amazon Music, e na manhã seguinte uma checagem confirma que ele apareceu.
- **Pendências com nome.** Se uma etapa externa falha (navegador fechado, login vencido, cota da API), a rotina termina o resto e registra exatamente o que ficou pendente, em vez de parar tudo.

A única peça paga é a IA que orquestra. Voz, animação, render e áudio rodam na minha máquina, com ferramentas abertas.

Nada disso foi a primeira escolha. Antes do VoxCPM, testei outras vozes abertas (Kokoro, Chatterbox e Qwen TTS) e, antes do HyperFrames, montei vídeo com o Remotion. Ficou o que soou mais natural em português e o que dava o mesmo resultado a cada render. A lista completa, com o que é cada ferramenta e como eu uso, está na [Biblioteca](/biblioteca/).

## O que deu errado (e virou regra)

Essa é a parte que mais me ensinou. Cada trava de qualidade do IA Hoje nasceu de um defeito que foi ao ar, ou quase foi.

- Um episódio foi publicado com palavras embaralhadas na narração e precisou sair do ar. Hoje cada fala é transcrita e comparada com o roteiro. Abaixo de 80% de semelhança, regrava. Depois de quatro tentativas sem sucesso, a publicação é bloqueada.
- Numa edição, 61 de 72 cenas eram só texto na tela. Agora são pelo menos oito tipos de cena diferentes e no máximo 3,6 segundos sem movimento.
- Os roteiros soavam como texto escrito, não como fala. Agora nenhuma frase passa de 24 palavras, e nada de parêntese ou ponto e vírgula.
- Um agendamento saiu com a data errada. Agora a rotina lê a data na tela antes de confirmar.
- A nota de semelhança não pega tudo: uma palavra trocada por outra de som parecido passa. Por isso, além da nota, a rotina lê o que o Whisper ouviu em cada trecho e reescreve o que mudou de sentido.
- Comparar links não basta para evitar repetição, porque a mesma notícia pode voltar com outra manchete. Por isso o histórico compara também os títulos das edições anteriores.

O princípio por trás de todas: **corrigir a causa, nunca afrouxar o limite para passar.** E cada correção que eu peço conserta duas coisas: a entrega do dia e a regra que causou o erro. A lição fica registrada num arquivo de lições, para não se repetir amanhã.

## Um sistema que aprende, com paciência

O IA Hoje mede o próprio desempenho toda noite, mas não sai mudando tudo a cada número. Abaixo de mil impressões, nenhum resultado é tratado como conclusão.

Um exemplo de hipótese em teste agora: títulos em forma de pergunta direta. As duas primeiras amostras deram CTR de 0,4% e 0,9%. É pouco para concluir qualquer coisa, e o sistema sabe disso.

Os comentários entram no mesmo ciclo. Erro apontado por alguém é conferido e corrigido. Sugestão vira pauta candidata. Crítica que se repete vira mudança obrigatória.

## O que ela não faz

Tão importante quanto o que a IA faz é o que eu decidi que ela não faz:

- Não inventa fato. Sem notícia verificada, faz uma edição menor.
- Não digita senha, não resolve CAPTCHA e não apaga vídeo publicado.
- Não dá conselho financeiro, jurídico ou de saúde.
- Comentário de crise, ofensa ou imprensa vem para mim.

## O fluxo agora é aberto: newsreel

Tudo o que está neste artigo virou o [newsreel](https://github.com/iahojenews/newsreel), com código sob licença MIT. São duas partes: um pacote em Python que faz o trabalho mecânico e bloqueia os erros acima, e uma skill para o Claude Code que conduz o agente da instalação à publicação. Você pede "produza a edição de hoje", e a skill diz a ele o que fazer em cada etapa.

Algumas escolhas que vieram direto do IA Hoje:

- **Tudo local.** Voz, transcrição e render rodam na sua máquina, com modelos abertos. As APIs de publicação são opcionais; por padrão, a publicação acontece no seu navegador, nas contas em que você já está logado.
- **O idioma é configuração.** O canal pode sair em português, inglês ou espanhol, e as regras que dependem da língua ficam em arquivos próprios.
- **Voz só com consentimento.** A referência é a sua voz ou a de alguém que autorizou por escrito, e o conteúdo é marcado como gerado por IA nas plataformas.
- **Nada sai sem passar na validação final.** E a responsabilidade editorial continua de quem publica.

Há uma demonstração que renderiza em uns 2 minutos um Short publicado de verdade, sem baixar o modelo de voz. O [tutorial](/tutoriais/jornal-diario-em-video-com-ia-newsreel/) começa por ela e vai até a rotina agendada.

## O que isso diz sobre 2027

A Bain chegou a uma conclusão que bate com o que vivi construindo o IA Hoje: a vantagem não vai estar na tecnologia, porque os modelos vão ficar acessíveis para todo mundo. Vai estar na capacidade de colocar o seu conhecimento dentro do processo.

No IA Hoje, o modelo é a parte menos interessante. Dá para trocar a voz ou o motor de vídeo, como eu troquei. O que faz diferença são as regras, as travas, o histórico do que deu errado e a disciplina de medir antes de mudar. E o meu papel mudou: deixei de fazer e passei a definir o padrão e decidir o que é inegociável.

Acho que essa é a pergunta certa para levar para o ano que vem. Não "qual IA você usa?", mas "qual processo você desenhou em volta dela?".

Quer montar o seu? O [passo a passo do newsreel](/tutoriais/jornal-diario-em-video-com-ia-newsreel/) leva do download à primeira edição agendada, e o [código está aberto no GitHub](https://github.com/iahojenews/newsreel).

**E você: se tivesse uma equipe de IA trabalhando enquanto você dorme, qual seria a primeira tarefa que entregaria para ela?**

## Fontes

- [Bain: uso de IA chega a 95% das empresas no Brasil (set/2026)](https://www.bain.com/pt-br/insights/uso-de-ia-chega-a-95-das-empresas-no-brasil/)
- [Computer Weekly: CIOs trocando LLMs globais por SLMs em 2026](https://www.computerweekly.com/br/reportagem/Soberania-de-IA-no-Brasil-Por-que-CIOs-estao-trocando-LLMs-globais-por-SLMs-em-2026)
- [newsreel: o fluxo do IA Hoje em código aberto (GitHub)](https://github.com/iahojenews/newsreel)
