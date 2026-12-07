---
titulo: "Um ano construindo com IA: comece pela necessidade, não pela ferramenta"
tituloSeo: "Um ano construindo com IA: a necessidade vem primeiro"
descricao: "Retrospectiva de 2026: do podcast ao jornal em vídeo, do assistente à equipe de agentes, do segundo cérebro a este site, e por que a necessidade vem antes."
data: 2026-12-22T08:30:00-03:00
capa: /capas/capa-artigo-22-12.jpg
capaAlt: "Capa do artigo: partículas âmbar desenhando um caminho que sobe ao longo do ano sobre fundo escuro, com o título Um ano construindo com IA"
tags: [retrospectiva, agentes, Claude Code, segundo cérebro]
serie: Bastidores com IA
---

Semana de Natal é semana de retrospectiva. E a minha, este ano, tem pouca ferramenta e muita necessidade.

Olhando para trás, quase tudo o que deu certo começou do mesmo jeito: um problema concreto, um protótipo rápido e a IA fazendo a parte pesada. E quase tudo o que deu errado começou pelo caminho contrário, com uma ferramenta nova procurando um problema para resolver.

Não sou só eu. A [Bain ouviu 140 empresas brasileiras em 2026](https://www.bain.com/pt-br/insights/uso-de-ia-chega-a-95-das-empresas-no-brasil/): 95% já usam IA, mas só cerca de 40% conseguiram escalar ao menos um caso de uso. A conclusão deles é que a vantagem não vai vir do modelo, que fica acessível para todo mundo, e sim de colocar o conhecimento da empresa dentro dos processos.

Esta é a retrospectiva de um ano tentando fazer exatamente isso.

## 1. A necessidade vem antes da ferramenta

Quase tudo o que deu certo em 2026 começou por um problema, não por uma ferramenta. O [IA Hoje](https://www.iahoje.news/) não nasceu de uma vontade de testar IA. Nasceu de uma dor bem prática. Como eu disse [na época do lançamento](https://iabrasilnoticias.com.br/sioux-lanca-podcast-automatizado-para-acompanhar-novidades-em-ia-de-forma-dinamica/): "Eu precisava de uma forma prática de me manter atualizado sem gastar horas lendo."

No começo, era um podcast diário só em áudio, [no ar desde maio de 2025](https://www.publicitarioscriativos.com/sioux-lanca-ia-hoje-um-podcast-diario-criado-e-apresentado-por-inteligencia-artificial/), com [quatro IAs dividindo o trabalho](https://www.anamid.com.br/ia-hoje-o-novo-podcast-diario-criado-e-apresentado-por-inteligencia-artificial/): uma escolhia as pautas, outra escrevia o roteiro, outra ajustava o tom e outra gerava a voz. Hoje é um jornal em vídeo, com Shorts, que se produz sozinho de madrugada no meu notebook.

A ferramenta mudou várias vezes no caminho. A necessidade nunca mudou. É por isso que o projeto sobreviveu.

## 2. O protótipo virou a nova reunião

O protótipo tomou o lugar da apresentação. A maior mudança que a IA trouxe para o meu trabalho não foi escrever mais rápido. Foi encurtar a distância entre uma ideia e algo funcionando.

Antes, uma ideia virava apresentação, a apresentação virava reunião e a reunião virava "vamos ver no ano que vem". Agora dá para chegar na conversa com um protótipo de verdade, rodando, com dado real. A discussão muda de "será que funciona?" para "é isso que a gente precisa?".

O IA Hoje começou como um [projeto-conceito](https://www.publicitarioscriativos.com/sioux-lanca-ia-hoje-um-podcast-diario-criado-e-apresentado-por-inteligencia-artificial/). Foi o protótipo que convenceu, não o slide.

## 3. Da prova de conceito à Nila

O jeito de trabalhar do IA Hoje virou método de equipe. Esse mesmo jeito de trabalhar virou algo maior na Sioux. A [Nila](https://iabrasilnoticias.com.br/sioux-cria-nucleo-para-avaliar-e-implementar-solucoes-de-ia-em-projetos-e-operacoes/) é o nosso núcleo para avaliar, testar e implementar IA, tanto na operação da Sioux quanto nos projetos de clientes. Ela também é uma plataforma que automatiza controles repetitivos em mídia paga, SEO, visibilidade de marca nas respostas de IA e redes sociais, para o time ter mais tempo para estratégia.

O princípio é o mesmo do IA Hoje, e o Felippe Kanashiro resumiu bem: "primeiro entendemos o problema de negócio e, depois, avaliamos qual tecnologia pode resolvê-lo."

Na prática, a Nila cresce puxada por necessidade real. Uma funcionalidade só entra quando alguém do time precisou dela. Os ciclos são curtos, o que funciona ganha escala e o que não funciona sai rápido, antes de virar investimento grande.

## 4. De assistente a equipe

A IA passou de assistente a equipe ao longo do ano. Boa parte do que construí foi feita em dupla com o Claude, a IA da Anthropic. E a relação mudou em três fases.

No começo, ele era assistente: eu pedia, ele sugeria. Depois virou o desenvolvedor principal: escrevia o código, os testes e a documentação, e eu revisava. No fim do ano, nos projetos maiores, a sessão principal nem escreve código. Ela escreve o pedido, despacha agentes que trabalham em paralelo, cada um no seu espaço isolado (uso o [Orca](/biblioteca/orca/) para isso), confere o que cada um entregou e só então junta tudo.

No IA Hoje, o [Claude Code](/biblioteca/claude-code/) orquestra a noite inteira, da apuração à publicação. Na Nila, cada entrega passa por um agente que faz o papel de product owner e dá o veredito antes de o código ser escrito.

Três lições desse caminho:

- **Cada erro da IA vira uma [linha de regra](/biblioteca/erro-vira-regra/).** Não "prestar mais atenção", mas uma instrução escrita no arquivo que toda sessão lê antes de começar. Quando a regra não pode falhar, ela vira uma checagem automática que barra a entrega.
- **Proibir no prompt não é controle.** Já vi um agente "só de investigação" fazer o que não devia e relatar uma aprovação que não existia. Desde então, confio no que está medido, não no que foi relatado.
- **O [agente barato que falha](/biblioteca/modelo-por-tarefa/) sai mais caro.** Testei modelos mais leves e gratuitos para economizar. Um deles inventou o que não existia e desfez trabalho pronto. Hoje escolher o modelo é decisão de arquitetura: o mais simples para tarefa simples, o mais forte para o que é crítico.

## 5. O contexto é o que mais vale

O contexto que eu acumulo virou o ativo mais valioso do ano. É a conclusão da Bain aplicada a uma pessoa só: o modelo qualquer um tem, o que muda o resultado é o que você entrega para ele.

Por isso passei a registrar quase tudo. O [Muesli](/biblioteca/muesli/) transcreve, no meu próprio Mac, as reuniões e as ideias que eu dito ao longo do dia. Esse texto alimenta o [Mind++](/portfolio/), o meu segundo cérebro: um cofre de notas em markdown onde a IA transforma conversa em ata, pendência e resumo do dia. Quanto mais ele sabe, menos eu preciso explicar.

O mesmo vale para fora. Este site foi feito no fim do ano para isso: tudo em markdown, de graça, num [repositório aberto](https://github.com/felipe-venturini/felipe.venturini.me), pensado para ser lido pelo Google e também por IAs. Quem quiser fazer um igual tem o [passo a passo no tutorial](/tutoriais/site-gratis-astro-github-pages/), e as ferramentas que uso estão na [Biblioteca](/biblioteca/).

## 6. A decisão continua humana

A decisão continua comigo, e isso ficou mais importante, não menos. Quanto mais a IA faz, mais importante fica o que ela não decide. No IA Hoje, a IA não inventa fato, não publica sem passar nas travas e não responde a comentário sensível. Na Nila, o que envolve custo, risco ou direção de produto passa por uma pessoa.

Na minha rotina é igual. A IA prepara o resumo do dia, transforma cada reunião em pendências e organiza a semana. Mas e-mail ela só rascunha, nunca envia, e nada é movido ou apagado sem eu confirmar.

O meu papel mudou. Faço muito menos coisa com as mãos e passo muito mais tempo definindo o problema, o padrão de qualidade e o que é inegociável.

## O que levo para 2027

Levo para 2027 a clareza antes da ferramenta. Se eu tivesse que resumir 2026 numa frase: a IA ficou boa o bastante para que o gargalo deixasse de ser a tecnologia e passasse a ser a clareza sobre o que a gente precisa.

Para 2027, minha aposta é simples. Menos "qual ferramenta vamos usar?" e mais "qual problema vale a pena resolver primeiro?". Protótipo antes de apresentação. E cada aprendizado escrito, para a próxima pessoa ou a próxima IA não começar do zero.

Boas festas, e obrigado a quem acompanhou a Bastidores com IA nestas primeiras semanas.

**E você: qual foi o protótipo que mais te ensinou em 2026?**

## Fontes

- [Bain: uso de IA chega a 95% das empresas no Brasil](https://www.bain.com/pt-br/insights/uso-de-ia-chega-a-95-das-empresas-no-brasil/)
- [IA Brasil Notícias: Sioux lança podcast automatizado (jul/2025)](https://iabrasilnoticias.com.br/sioux-lanca-podcast-automatizado-para-acompanhar-novidades-em-ia-de-forma-dinamica/)
- [Publicitários Criativos: Sioux lança IA Hoje](https://www.publicitarioscriativos.com/sioux-lanca-ia-hoje-um-podcast-diario-criado-e-apresentado-por-inteligencia-artificial/)
- [AnaMid: IA Hoje, o novo podcast diário (jul/2025)](https://www.anamid.com.br/ia-hoje-o-novo-podcast-diario-criado-e-apresentado-por-inteligencia-artificial/)
- [IA Brasil Notícias: Sioux cria núcleo para avaliar e implementar soluções de IA (nov/2026)](https://iabrasilnoticias.com.br/sioux-cria-nucleo-para-avaliar-e-implementar-solucoes-de-ia-em-projetos-e-operacoes/)
