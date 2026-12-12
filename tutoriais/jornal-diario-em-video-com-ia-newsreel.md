---
titulo: "Como criar um jornal diário em vídeo feito por IA com o newsreel: pesquisa, roteiro, voz clonada, cenas, Shorts e publicação"
tituloSeo: "Como criar um jornal diário em vídeo com IA e o newsreel"
descricao: "Passo a passo para montar com o newsreel um canal diário de notícias em vídeo feito por IA no seu computador: voz clonada, cenas, Shorts e publicação."
data: 2026-12-08T22:00:00-03:00
nivel: Intermediário
tempo: "Uma tarde para a primeira edição"
custo: "Ferramentas abertas; você paga a máquina e o plano do Claude Code"
requisitos: "Python 3.10 a 3.12, Node.js 22.19+, FFmpeg 6+, 16 GB de memória e o Claude Code"
resultado: "Um jornal diário em vídeo, com Shorts e podcast, feito por IA no seu computador"
testadoCom: "newsreel 0.2.1"
repo: https://github.com/iahojenews/newsreel
tags: [newsreel, Claude Code, vídeo, IA local, VoxCPM, Whisper, HyperFrames, YouTube, podcast]
capa: /capas/capa-tutorial-newsreel.jpg
capaAlt: "Capa do tutorial: uma onda de partículas âmbar sobre fundo escuro, com o título Um jornal diário em vídeo feito por IA"
---

Neste tutorial você vai montar um canal de notícias em vídeo que um agente de IA produz todo dia no seu computador: pesquisa, roteiro, narração com a sua voz, cenas animadas, Shorts verticais e publicação agendada. A base é o **[newsreel](https://github.com/iahojenews/newsreel)**, um projeto aberto (licença MIT) que você baixa do GitHub e adapta ao seu tema.

O exemplo no ar é o **[IA Hoje](https://www.iahoje.news/)**, construído e realizado por Felipe Venturini e pela [Sioux](https://sioux.ag): um jornal diário sobre inteligência artificial em português, com episódio no [YouTube](https://www.youtube.com/@iahojenews) e podcast no Substack. Os bastidores dele estão no artigo [Enquanto eu durmo, uma IA produz um jornal inteiro](/artigos/enquanto-eu-durmo-uma-ia-produz-um-jornal/).

## O que você terá no final

- um episódio diário em 16:9 com cenas animadas e legendas, mais um Short vertical (61 a 90 segundos) para cada notícia;
- narração com a sua própria voz, gerada no seu computador por um modelo aberto, e conferida palavra por palavra antes de sair;
- três títulos e três miniaturas por episódio para teste A/B no YouTube;
- publicação agendada no YouTube e no TikTok, pelo seu navegador ou pelas APIs oficiais, e um podcast no Substack que chega ao Apple Podcasts, ao Spotify e ao Amazon Music;
- uma tarefa agendada que faz tudo isso sozinha, de madrugada, e para antes de publicar se alguma checagem falhar.

O roteiro sai no idioma que você escolher: português do Brasil, inglês e espanhol já vêm prontos.

## O que você precisa

| Item | Mínimo | Observação |
|---|---|---|
| Sistema | Windows 10/11, macOS 13+ ou Linux | |
| Python | 3.10 a 3.12 | o instalador cria dois ambientes: `.venv` (vídeo e Whisper) e `.venv-tts` (voz) |
| Node.js | 22.19+ | para o HyperFrames, que renderiza as cenas |
| FFmpeg | 6+ | `ffmpeg` e `ffprobe` no PATH |
| Disco | ~15 GB | modelo de voz, PyTorch e o Chrome do render |
| Memória | 16 GB | com 8 GB, feche o navegador antes de gerar a voz |
| Placa de vídeo | opcional | uma NVIDIA com CUDA deixa a voz ~5 vezes mais rápida |
| Agente | [Claude Code](/habilidades/claude-code/) (app ou terminal) | roda a skill e a rotina agendada |
| Navegador | Chrome com o [Claude in Chrome](/habilidades/#claude-in-chrome) | só para publicar e coletar métricas |

Reserve uma tarde para a primeira edição: a maior parte do tempo vai em downloads e na gravação da voz.

**Quanto custa:** as ferramentas e os modelos são gratuitos e abertos. Você paga a máquina, a energia e o plano do Claude Code que roda o agente. As APIs do YouTube e do TikTok são gratuitas dentro da cota.

## As peças do newsreel

| Parte | Ferramenta |
|---|---|
| Voz clonada da sua gravação | [VoxCPM2](/habilidades/#voxcpm) |
| Conferência da voz e legendas | [Whisper](/habilidades/#whisper) |
| Cenas e render | [HyperFrames](/habilidades/#hyperframes) com [GSAP](/habilidades/#gsap) e [Iconify](/habilidades/#iconify) |
| Áudio masterizado em -14 LUFS | [FFmpeg](/habilidades/#ffmpeg) |
| Publicação | o seu navegador (Claude in Chrome) ou as APIs do YouTube e do TikTok |
| Rotina diária | uma tarefa agendada do Claude Code |

O agente faz o trabalho editorial. O pacote `newsreel` faz a parte mecânica e **bloqueia** os erros que mais custam: fato fora do dia coberto, palavra que a voz sintética embaralhou, cena parada, texto fora do quadro e link sem fonte.

## 1. Rode a demonstração em 5 minutos

Antes de instalar tudo, confirme que o render funciona na sua máquina. A demonstração renderiza um Short real, já narrado, e por isso não baixa o modelo de voz.

```bash
git clone https://github.com/iahojenews/newsreel.git && cd newsreel
python -m venv .venv && .venv/bin/pip install -e .          # Windows: .venv\Scripts\pip install -e .
cd engine && npm ci && npx hyperframes browser ensure && cd ..
python -m newsreel demo
```

**Resultado esperado:** o arquivo `episodes/demo-openui/shorts/github/openui-short.mp4`, com cerca de 76 segundos, em 1080x1920. Leva uns 2 minutos num notebook recente. Se o `npm ci` avisar que bloqueou scripts de instalação (esbuild), ignore: não afeta o render.

Esse Short é o publicado de verdade pelo IA Hoje, por isso sai em português. O áudio e o vídeo de exemplo estão sob [CC BY-NC 4.0](https://github.com/iahojenews/newsreel/blob/main/examples/LICENSE-MEDIA.md): servem para testar, não para republicar nem para clonar a voz.

### Pela imagem Docker

Se preferir não instalar Python, Node e FFmpeg agora, o repositório traz um `docker-compose.yml`:

```bash
docker compose run --rm newsreel demo
```

A imagem cobre checagens, cenas, render, miniaturas, validação e as APIs de publicação. A geração da voz fica fora dela e roda no seu computador.

## 2. Instale tudo com o instalador

Dentro da pasta do repositório:

```bash
bash install/install.sh                                          # macOS e Linux
powershell -ExecutionPolicy Bypass -File install\install.ps1      # Windows (acrescente -Cuda com placa NVIDIA)
```

O instalador cria os ambientes `.venv` e `.venv-tts`, baixa o modelo de voz VoxCPM2 para `models/voxcpm`, instala o HyperFrames em `engine/` com o Chrome que ele usa, baixa as fontes gratuitas Sora e Manrope e cria o `config/channel.json` a partir do exemplo.

Todos os comandos rodam na raiz do repositório com o Python do `.venv`. A documentação do newsreel abrevia como `nr`. No macOS e no Linux, crie o atalho para a sessão do terminal:

```bash
alias nr=".venv/bin/python -m newsreel"
```

No Windows, o comando é `.venv\Scripts\python.exe -m newsreel`. Confira a instalação:

```bash
nr doctor
```

**Resultado esperado:** a saída termina com `"ready": true`. Cada item que falhar vem com uma dica de correção.

## 3. Configure o canal

Tudo do seu canal fica em `config/channel.json`, que não vai para o Git. O que você não preencher vem de `config/channel.example.json`. Comece por estes campos:

| Campo | Para que serve |
|---|---|
| `channel.name`, `handle` | nome que aparece na tela e no fim dos Shorts |
| `channel.language` | **idioma de entrega**: roteiro, legendas, rótulos na tela, descrição e artigo (`pt-BR`, `en-US` ou `es`) |
| `channel.timezone` | define qual é o "dia" que cada edição cobre |
| `channel.promise`, `audience` | a promessa do canal e para quem ele fala; guiam a escolha das notícias e o roteiro |
| `brand.colors`, `brand.fonts`, `brand.logo` | a sua identidade visual |
| `schedule.*` | horários de produção e de publicação |
| `platforms.*` | quais plataformas estão ligadas e como publicam |

Um começo para um canal em português:

```json
{
  "channel": {
    "name": "Meu Canal de IA",
    "handle": "@meucanal",
    "promise": "IA explicada sem jargão, todo dia",
    "language": "pt-BR",
    "timezone": "America/Sao_Paulo",
    "audience": "adultos que usam IA no trabalho e querem decidir o que vale a pena"
  },
  "schedule": {
    "produce_at": "23:00",
    "publish_episode_at": "06:00",
    "publish_shorts_at": ["09:00", "12:00", "15:00", "18:00"],
    "weekly_edition_day": "sunday"
  }
}
```

### Identidade visual

- **Cores:** `brand.colors` pede 9 cores (fundo, superfície, primária, destaque, realce, positivo, negativo, texto e texto suave). Escolha um fundo escuro e duas cores vivas com bom contraste com o texto.
- **Fontes:** qualquer `.ttf` gratuita que cubra os acentos do português, salva em `brand/fonts/`. Uma pesada para títulos e outra para texto.
- **Logo:** um SVG com fundo transparente e cor clara. Vazio, o nome do canal entra como texto.

A tabela completa de campos está no [guia de configuração](https://github.com/iahojenews/newsreel/blob/main/.claude/skills/newsreel/references/02-configure.md).

## 4. Grave a sua voz de referência

O VoxCPM2 imita a voz de uma gravação de referência. Sem ela, cada trecho sai com uma voz diferente: serve para testar, não para um canal.

1. Use **a sua própria voz** ou a de alguém que autorizou por escrito o uso em vídeos gerados por IA. Nunca clone uma figura pública, um locutor ou um personagem.
2. Grave de 10 a 20 segundos, sozinho, num cômodo sem eco, a uns 20 cm do microfone, lendo um texto corrido no tom que você quer no canal (conversa animada, não leitura em voz alta), **no idioma de entrega**.
3. Salve como WAV mono, 44,1 ou 48 kHz, em `brand/voice/reference.wav`. A pasta não vai para o Git.

**Resultado esperado:** `voice.reference_wav` aponta para esse arquivo (o exemplo já vem assim). Se a voz sair arrastada, grave de novo com mais energia; se chiar, grave num lugar mais silencioso. O campo `voice.speed` acelera ou desacelera tudo (1.0 é a velocidade gravada).

## 5. Teste a cadeia completa com a sua voz

O exemplo `examples/demo` é o mesmo processo em inglês, sem áudio. Ele passa por todas as etapas com a sua voz:

```bash
cp -r examples/demo episodes/demo          # Windows: Copy-Item -Recurse examples\demo episodes\demo
nr check-speech episodes/demo/shorts/demo/short.json
nr tts episodes/demo/shorts/demo/short.json
nr voice-check episodes/demo/shorts/demo/short.json --fix
nr captions episodes/demo/shorts/demo/short.json
nr build episodes/demo/shorts/demo/short.json
nr snapshot episodes/demo/shorts/demo/short.json --at 6
nr render episodes/demo/shorts/demo/short.json
nr thumbs episodes/demo/episode.json
```

**Resultado esperado:** `episodes/demo/shorts/demo/demo-short.mp4` (1080x1920, ~18 segundos, -14 LUFS) e as miniaturas em `episodes/demo/deliverables/`. O `nr validate ... --release` desse exemplo falha de propósito, porque um Short de verdade tem de 61 a 90 segundos.

Se este passo funcionar e uma edição real der problema depois, o problema está no roteiro ou na voz, não na instalação.

## 6. Produza a primeira edição

Abra a pasta do repositório no Claude Code e peça **"produce today's edition"** (produza a edição de hoje). O agente segue a skill em `.claude/skills/newsreel/SKILL.md`, etapa por etapa. Se preferir conduzir você mesmo, os comandos estão abaixo.

### Datas e pesquisa

A edição cobre um dia civil no fuso do canal, da 0h à 0h do dia seguinte. Rodando entre 12h e 23h59 do dia D, a cobertura é D e a edição sai em D+1; o `nr init` aplica essa regra sozinho.

```bash
nr doctor
nr init
nr history episodes/<data>/episode.json
```

Cada notícia entra com fonte, data verificada e a evidência dessa data. "Publicado ontem" não prova que aconteceu ontem. O `nr history` compara com todas as edições anteriores e bloqueia a mesma notícia, a não ser que ela traga um fato novo do dia.

### Título, miniaturas e roteiro

Antes do roteiro, o agente define o título, três variações de título e miniatura e a pergunta do comentário fixado. O roteiro é escrito para cumprir a promessa do título, em trechos (`script_turns`), cada um com o texto da voz, a emoção, a pausa, as fontes e as cenas. Antes de gastar tempo com a voz, ele precisa passar em três checagens:

```bash
nr check-speech episodes/<data>/episode.json
nr check-voice-text episodes/<data>/episode.json
nr check-depth episodes/<data>/episode.json
```

Elas conferem se o texto soa como fala, se a voz vai ler bem cada trecho e se cada notícia tem análise suficiente. Reescreva até as três passarem.

### Voz, legendas, cenas e render

```bash
nr produce episodes/<data>/episode.json
```

Um comando só gera a voz, confere cada trecho com o Whisper, alinha as legendas, monta as cenas e renderiza com o áudio em -14 LUFS. Ele para na primeira falha e diz o que corrigir. Ao rodar de novo, só os trechos alterados são sintetizados.

A conferência da voz transcreve cada trecho e compara o começo e o trecho inteiro com o roteiro: abaixo de 80% de semelhança, sintetiza de novo, até 4 vezes. Mesmo assim, **leia o campo `heard`** de cada trecho em `audio/voice-check.json`: uma palavra trocada por outra de som parecido passa na nota. Nesse caso, reescreva o trecho e rode `nr produce` de novo.

Depois, confira quadros com `nr snapshot episodes/<data>/episode.json --at <segundos>`, gere as miniaturas com `nr thumbs` e a descrição com `nr description`.

### Shorts

Cada notícia ganha um Short exclusivo, com roteiro próprio (não é um corte do episódio):

```bash
nr short-init --episode episodes/<data>/episode.json --slug news-1 --stories s-news
nr produce episodes/<data>/shorts/news-1/short.json
nr cover episodes/<data>/shorts/news-1/short.json
nr description episodes/<data>/shorts/news-1/short.json
nr validate episodes/<data>/shorts/news-1/short.json --release
```

### A trava final

```bash
nr validate episodes/<data>/episode.json --release
```

**Resultado esperado:** passa. Nada é publicado sem essa validação, e a regra do projeto é corrigir a causa, nunca afrouxar o limite.

## 7. Publique no YouTube, no TikTok e no podcast

Por padrão, a publicação acontece no **seu Chrome**, com o Claude in Chrome, nas contas em que você já está logado. O agente não digita senha nem resolve CAPTCHA.

1. Entre no YouTube Studio (no canal certo), no TikTok Studio e no Substack, se for usar.
2. Para os Shorts apontarem para o episódio, o canal precisa dos recursos intermediários do YouTube (verificação por telefone).
3. Crie as playlists no YouTube e ponha os nomes exatos em `platforms.youtube.playlists`.

### Pelas APIs, sem navegador aberto

O upload pode ir pela YouTube Data API: crie um projeto no Google Cloud, ative a API, baixe o cliente OAuth para `~/.newsreel/client_secret.json` (nunca dentro do repositório) e instale o extra:

```bash
.venv/bin/pip install -e ".[api]"
nr publish-youtube episodes/<data>/episode.json --dry-run
nr publish-youtube episodes/<data>/episode.json
```

Use `--dry-run` primeiro para ver a requisição e o custo de cota. O teste A/B, a tela final, o comentário fixado e o "vídeo relacionado" continuam no navegador, porque a API não oferece. O passo a passo completo está em [docs/youtube.md](https://github.com/iahojenews/newsreel/blob/main/docs/youtube.md); o do TikTok, em [docs/tiktok.md](https://github.com/iahojenews/newsreel/blob/main/docs/tiktok.md).

### Podcast pelo Substack

Um post no Substack leva o vídeo e o artigo com todas as fontes, e o feed RSS dele chega sozinho aos apps de podcast. A configuração é uma vez só:

1. Crie a publicação no Substack e ative a seção de podcast.
2. Copie a URL do feed RSS do podcast para `platforms.substack.rss_url`.
3. Envie esse feed uma vez ao Apple Podcasts Connect, ao Spotify for Creators e ao Amazon Music for Podcasters.

Na manhã seguinte a cada episódio, confirme que ele entrou no feed e no Apple Podcasts:

```bash
nr podcast-check episodes/<data>/episode.json
```

## 8. Agende a rotina diária

Peça ao Claude Code **"schedule the daily routine"** (agende a rotina diária). Ele cria uma tarefa agendada a partir do modelo `.claude/skills/newsreel/templates/scheduled-task.md`, que roda no horário de `schedule.produce_at` e deixa a edição agendada para `schedule.publish_episode_at`.

- **Autorização:** publicar, agendar e responder comentários só acontecem se a linha de autorização do modelo ficar no prompt da tarefa. Sem ela, a rotina para no `validate --release` e deixa tudo pronto para você publicar.
- **Permissões:** a tarefa roda sem ninguém para aprovar comandos. Libere em `.claude/settings.local.json` só o necessário (o Python do `.venv`, `node`, `ffmpeg` e as ferramentas do Chrome) e não desligue as checagens do pacote.
- **Conferência:** depois da primeira execução, leia o relatório da tarefa, o campo `distribution_pending` em `episodes/<data>/episode.json` e o YouTube Studio.

## Se algo der errado

- **A voz trava ao carregar o modelo** (no Windows, erro `0xC0000005`, 1455 ou "arquivo de paginação muito pequeno"): falta memória. Feche o navegador e outros programas pesados e nunca gere voz enquanto renderiza. No Windows, aumente o arquivo de paginação.
- **O HyperFrames não acha o Chrome:** rode `node engine/node_modules/hyperframes/bin/hyperframes.mjs browser ensure`.
- **O Whisper está lento:** na CPU, conferir 80 trechos leva uns 10 minutos. É o esperado.
- **Ícone desconhecido no build:** procure o nome em [icon-sets.iconify.design](https://icon-sets.iconify.design) (conjuntos lucide, tabler e simple-icons).
- **Um trecho falha nas 4 tentativas de voz:** troque a primeira palavra, encurte a frase ou escreva o número por extenso, e rode de novo.
- **O `validate --release` falha em algo que parece certo:** cada regra ali nasceu de um problema real. Corrija o roteiro, não o limite.
- **A cota do YouTube acabou** (`quotaExceeded`): rode o mesmo comando depois da meia-noite no horário do Pacífico ou publique pelo navegador. Nada foi registrado.

## Checklist final

- [ ] `nr doctor` termina com `"ready": true`.
- [ ] A demonstração gerou o Short de exemplo.
- [ ] `config/channel.json` tem nome, idioma, fuso, promessa, público, cores, fontes e horários.
- [ ] `brand/voice/reference.wav` é a sua voz, gravada com consentimento, no idioma de entrega.
- [ ] O teste completo gerou `demo-short.mp4` com a sua voz.
- [ ] A primeira edição passou em `nr validate --release`, e você leu o campo `heard` de cada trecho.
- [ ] As contas do YouTube, do TikTok e do Substack estão logadas no Chrome (ou as credenciais das APIs estão em `~/.newsreel/`).
- [ ] A tarefa agendada tem a linha de autorização só se você quer que ela publique sozinha.
- [ ] Os vídeos estão marcados como conteúdo gerado ou alterado por IA em cada plataforma.

O código, a skill e a documentação completa estão no [repositório do newsreel](https://github.com/iahojenews/newsreel). Para ver o resultado no ar todo dia, acompanhe o [IA Hoje](https://www.iahoje.news/).
