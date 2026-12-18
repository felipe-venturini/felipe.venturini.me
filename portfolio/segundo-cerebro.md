---
titulo: Alembra (segundo cérebro)
tituloSeo: "Alembra: segundo cérebro open source para Obsidian com IA"
descricao: "Alembra, antes chamado Mind++: segundo cérebro open source para Obsidian que faz ata, pendências e resumo do dia, com Claude, Codex e outros agentes."
data: 2026-06-01
status: Laboratório aberto, open source
schema: SoftwareSourceCode
pagina: true
link: https://felipe-venturini.github.io/alembra/
repo: https://github.com/felipe-venturini/alembra
ordem: 5
grupo: Laboratório aberto
tags: [produtividade, skills, open source, Obsidian]
resumo: "Segundo cérebro open source para Obsidian, antes chamado Mind++, com mais de 2.800 instalações no diretório de plugins da Claude."
atualizado: 2026-12-17T23:23:42-03:00
proximo: { texto: "Ver o código no GitHub", href: "https://github.com/felipe-venturini/alembra" }
capa: /capas/capa-projeto-alembra.jpg
capaAlt: "Capa do projeto Alembra: uma onda de partículas âmbar sobre fundo escuro, com a frase Segundo cérebro open source para Obsidian"
---

## Em que pé está

O Alembra é um projeto open source, com licença MIT, que transforma um cofre do [Obsidian](https://obsidian.md) num segundo cérebro operado por um agente de IA. Tudo fica em arquivos markdown no seu computador: sem banco de dados, sem nuvem obrigatória e sem prender você a um modelo. O princípio é "a IA processa, eu confirmo", e as regras são simples e inegociáveis: e-mail só em rascunho, nada é movido ou apagado sem confirmação, e o passado só entra com registro real.

Até a versão 1.3.0 ele se chamava Mind++. Na versão 2.0.0, de 17 de dezembro de 2026, passou a se chamar Alembra: mesmo plugin, mesmas skills e agentes, mesmo formato de cofre. Quem já usava não precisa mudar nenhuma nota, e a instalação migra sozinha. Ganhou também um [site próprio](https://felipe-venturini.github.io/alembra/) em 11 idiomas, escrito para quem não é técnico.

## O que ele faz no dia a dia

- **Reunião vira registro.** Você conta como foi a reunião ou cola a transcrição, e ele escreve a ata, separa as pendências de cada pessoa e atualiza a lista de tarefas.
- **A manhã começa com um resumo.** Agenda, tarefas atrasadas e retornos pendentes, num texto só.
- **A semana fecha com uma revisão.** Na sexta, o que foi feito, o que está em risco e o que vem a seguir.
- **Antes de cada reunião, um preparo.** As últimas conversas com aquela pessoa, o que está em aberto e os pontos para levantar.
- **Decisões ficam registradas**, com contexto e motivo, no lugar certo do cofre.
- **Perguntas são respondidas a partir das suas notas**, com o link de cada fonte.
- **E-mails de transcrição** do Gemini, do Fireflies ou do Otter viram notas organizadas, sem copiar e colar.

## 13 skills e 68 agentes

As 13 skills seguem o formato aberto Agent Skills: configuração do cofre, perfil, nova reunião, preparo de reunião, captura de ideia, nova decisão, busca no conhecimento, atualização para cliente ou projeto, resumo do dia, revisão da semana, triagem da caixa de entrada, pipeline de e-mails de reunião e acionamento de especialistas.

Os 68 agentes só leem, nunca escrevem. Três cuidam do cofre: um pesquisador para buscas longas, um auditor que aponta tarefas vencidas, clientes em silêncio e arquivos soltos, e um juiz que escolhe quais especialistas acionar e arbitra quando eles discordam. Os outros 65 são especialistas em 7 áreas:

- **Marketing** (35): BI, mídia, SEO, social, planejamento, atendimento, criação, produção e operações.
- **Tecnologia** (8): engenharia e infraestrutura.
- **Financeiro** (5): controladoria e operações.
- **RH** (5): estratégia de pessoas, parceria com as áreas, recrutamento, treinamento e cultura.
- **Jurídico** (5): consultivo e conformidade com a LGPD.
- **Departamento Pessoal** (4): folha, benefícios e administração de pessoal.
- **Administrativo** (3): facilities e escritório.

## Onde funciona

No app da Claude e no Claude Code, como plugin. No Codex da OpenAI, com os 68 agentes instalados como agentes nativos do Codex. E em agentes que leem AGENTS.md e Agent Skills, como Cursor, GitHub Copilot e Gemini CLI. As instruções do cofre ficam num arquivo AGENTS.md, com uma ponte de uma linha no CLAUDE.md, então o mesmo cofre serve para qualquer um deles. A integração com o Obsidian é funda: visões prontas do Obsidian Bases, propriedades tipadas, modelos de nota e tarefas no formato do Obsidian Tasks e do Dataview.

O plugin não envia seus dados para lugar nenhum. Os únicos serviços externos são o modelo que você escolheu e os conectores que você ligar, como Gmail e Google Calendar, sempre por opção sua.

## Adoção

Números do painel do diretório de plugins da Claude, nos 90 dias até 16/12/2026. Eles somam o período em que o projeto ainda se chamava Mind++: no diretório, ele segue listado como "Mind++ for Claude", na versão 1.2.5, porque a versão mais nova ainda não foi aceita por lá.

- **No diretório desde 23/09/2026**, disponível no Claude Code, no Cowork e nos apps da Claude.
- **2.827 instalações**, feitas por 2.721 contas: 1.778 pelo claude.ai, 764 pelo Cowork e 285 pelo Claude Code. Nenhuma desinstalação.
- **Mais de 100 organizações** com uso ativo nos últimos 30 dias.
- **97 contas ativas** nos últimos 28 dias, e 189 nos 90 dias.
- **1.092 acionamentos de skills** e 94 usos de comandos em 90 dias.
- **25,5% das contas novas** voltam a usar em até 28 dias.
- **Nenhum erro registrado:** 0% de falha em 600.362 carregamentos, nenhuma falha de instalação e nenhum erro de comando.

Instalação não é uso ativo: das 2.721 contas que instalaram, 97 usaram o plugin nos últimos 28 dias.

## Como instalar

No Claude Code, rode `claude plugins marketplace add https://github.com/felipe-venturini/alembra.git` e depois `claude plugins install alembra@felipe-venturini`. No Codex, `codex plugin marketplace add felipe-venturini/alembra` e depois `codex plugin add alembra@felipe-venturini`. No app da Claude, a instalação é pelo arquivo `.plugin` da [última versão](https://github.com/felipe-venturini/alembra/releases/latest). Depois, peça ao agente para configurar o seu segundo cérebro e ele monta o cofre.

O passo a passo de cada caminho está no [site do projeto](https://felipe-venturini.github.io/alembra/), e o código, com 9 versões publicadas e validação automática a cada mudança, está no [GitHub](https://github.com/felipe-venturini/alembra).
