---
titulo: Google Analytics
descricao: "Mede o que acontece nos sites: de onde as pessoas vêm e o que fazem."
data: 2026-12-04T01:00:00-03:00
categoria: "Analytics e medição"
tags: [analytics, site, GA4, medição]
link: https://marketingplatform.google.com/about/analytics/
veredito: domino
revisado: 2026-12-11
relacoes: [google-tag-manager, bigquery]
todo: ["desde quando uso o Google Analytics (ano)"]
---

## O que é

A ferramenta de análise do Google para sites e apps. A versão atual, GA4, mede tudo como eventos, com parâmetros que dizem o que aconteceu e onde.

## Como eu uso

Desenho o plano de medição antes de instalar qualquer coisa: quais eventos, com quais nomes e quais parâmetros. Depois configuro conversões, ligo o consentimento e exporto os dados para cruzar com mídia e CRM no [BigQuery](/habilidades/bigquery/).

## Onde já usei

Nos projetos de BI e medição de mídia, e neste site: aqui o GA4 só carrega depois do aceite, com os nomes de evento recomendados pelo Google. O passo a passo está no [tutorial do site](/tutoriais/site-gratis-astro-github-pages/).

## O que aprendi

- Os nomes de evento recomendados valem mais que nomes criativos: os relatórios prontos passam a funcionar.
- Medição sem consentimento é dívida: o banner precisa desligar de verdade, e isso se confere.
- O número do GA4 é uma visão, não a verdade: conversão de venda se confere no sistema de vendas.

## Alternativas

Plausible e Matomo, para quem quer algo mais simples ou hospedado por conta própria; Amplitude e Mixpanel, para produto.
