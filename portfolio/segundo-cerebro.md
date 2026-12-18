---
titulo: Alembra (segundo cérebro)
descricao: "Alembra, antes chamado Mind++: segundo cérebro open source para Obsidian, com skills de ata, pendências, resumo do dia e revisão da semana e agentes por área. Funciona com Claude, Codex e outros agentes que leem AGENTS.md."
data: 2026-06-01
status: Laboratório aberto, open source
link: https://felipe-venturini.github.io/alembra/
ordem: 5
grupo: Laboratório aberto
tags: [produtividade, skills, open source, Obsidian]
resumo: "Segundo cérebro open source para Obsidian, antes chamado Mind++. Funciona com Claude, Codex e outros agentes."
atualizado: 2026-12-17T22:22:54-03:00
proximo: { texto: "Ver o código no GitHub", href: "https://github.com/felipe-venturini/alembra" }
---

Um projeto open source, com licença MIT, que transforma um cofre do Obsidian num segundo cérebro operado por um agente de IA. O princípio é "a IA processa, eu confirmo": reunião vira ata e pendências, a manhã começa com um resumo e a semana termina com uma revisão. As regras são simples e inegociáveis: e-mail só em rascunho, nada é movido ou apagado sem confirmação, e o passado só entra com registro real.

Até a versão 1.3.0 ele se chamava Mind++. Na versão 2.0.0, de 17 de dezembro de 2026, passou a se chamar Alembra: mesmo plugin, mesmas skills e agentes, mesmo formato de cofre. Quem já usava não precisa mudar nenhuma nota, e a instalação migra sozinha. Ganhou também um [site próprio](https://felipe-venturini.github.io/alembra/) em 11 idiomas, escrito para quem não é técnico.

Na 1.3.0 ele deixou de depender de um único agente. Funciona no app do Claude e no Claude Code, no Codex da OpenAI e em agentes que leem AGENTS.md e Agent Skills, como Cursor, GitHub Copilot e Gemini CLI. A integração com o Obsidian é funda: visões prontas do Obsidian Bases (reuniões, decisões, ideias e uma por cliente), propriedades tipadas, modelos de nota e tarefas no formato do Obsidian Tasks e do Dataview.

O que está no [repositório](https://github.com/felipe-venturini/alembra) hoje: 13 skills, 68 agentes especialistas em 7 áreas, com um juiz que arbitra quando discordam, e 9 releases. Cada mudança passa por validação automática, e o release sai sozinho quando uma versão nova entra na main.

Para instalar no Claude Code, rode `claude plugins marketplace add https://github.com/felipe-venturini/alembra.git` e depois `claude plugins install alembra@felipe-venturini`. No Codex, `codex plugin marketplace add felipe-venturini/alembra` e depois `codex plugin add alembra@felipe-venturini`. O passo a passo para o app do Claude e para os outros agentes está no [site do projeto](https://felipe-venturini.github.io/alembra/).
