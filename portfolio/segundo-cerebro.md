---
titulo: Mind++ (segundo cérebro)
descricao: "Segundo cérebro open source para Obsidian: skills de ata, pendências, resumo do dia e revisão da semana, com agentes por área. Funciona com Claude, Codex e outros agentes que leem AGENTS.md."
data: 2026-06-01
status: Laboratório aberto, open source
link: https://github.com/felipe-venturini/mind-plus-plus
ordem: 5
grupo: Laboratório aberto
tags: [produtividade, skills, open source, Obsidian]
resumo: "Segundo cérebro open source para Obsidian, que agora funciona com Claude, Codex e outros agentes."
atualizado: 2026-12-17T18:52:47-03:00
proximo: { texto: "Ver o código no GitHub", href: "https://github.com/felipe-venturini/mind-plus-plus" }
---

Um projeto open source, com licença MIT, que transforma um cofre do Obsidian num segundo cérebro operado por um agente de IA. O princípio é "a IA processa, eu confirmo": reunião vira ata e pendências, a manhã começa com um resumo e a semana termina com uma revisão. As regras são simples e inegociáveis: e-mail só em rascunho, nada é movido ou apagado sem confirmação, e o passado só entra com registro real.

Na versão 1.3.0, de 17 de dezembro de 2026, ele deixou de depender de um único agente. Funciona no app do Claude e no Claude Code, no Codex da OpenAI e em agentes que leem AGENTS.md e Agent Skills, como Cursor, GitHub Copilot e Gemini CLI. As instruções do cofre passaram para um arquivo AGENTS.md, com uma ponte de uma linha no CLAUDE.md, e quem já usava não perde nada. A integração com o Obsidian ficou mais funda: visões prontas do Obsidian Bases (reuniões, decisões, ideias e uma por cliente), propriedades tipadas, modelos de nota e tarefas no formato do Obsidian Tasks e do Dataview.

O que está no [repositório](https://github.com/felipe-venturini/mind-plus-plus) hoje: 13 skills, 68 agentes especialistas em 7 áreas, com um juiz que arbitra quando discordam, e 8 releases. Cada mudança passa por validação automática, e o release sai sozinho quando uma versão nova entra na main.

Para instalar no Claude Code, rode `claude plugins marketplace add https://github.com/felipe-venturini/mind-plus-plus.git` e depois `claude plugins install mind-plus-plus@felipe-venturini`. No Codex, `codex plugin marketplace add felipe-venturini/mind-plus-plus` e depois `codex plugin add mind-plus-plus@felipe-venturini`. O passo a passo para o app do Claude e para os outros agentes está no [README do projeto](https://github.com/felipe-venturini/mind-plus-plus#readme).
