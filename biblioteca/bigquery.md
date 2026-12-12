---
titulo: BigQuery
descricao: "Uso para guardar e cruzar grandes volumes de dados com SQL."
data: 2026-12-04T01:00:00-03:00
categoria: "BI e dados"
tags: [dados, SQL, análise, ELT]
link: https://cloud.google.com/bigquery
veredito: domino
desde: "2022"
revisado: 2026-12-11
relacoes: [google-analytics]
---

## O que é

O armazém de dados do Google Cloud: consulta bilhões de linhas com SQL, sem servidor para administrar, e cobra pelo que cada consulta lê.

## Como eu uso

É a base de toda arquitetura de dados que eu monto. Os dados chegam brutos, por API ou conector, e só depois são transformados por modelos versionados, que padronizam nomes, moedas, fusos e métricas. O dado final fica pronto para o painel e para a análise.

## Onde já usei

Na arquitetura de dados de performance, de 2022 a 2025, ligando mídia, analytics e vendas numa tabela única por dia, canal e campanha. O caso, em linhas gerais, está no [Portfólio](/portfolio/).

## O que aprendi

- Guardar o dado bruto antes de transformar: é o que permite refazer qualquer cálculo quando a regra muda.
- Uma definição escrita por métrica vale mais que qualquer painel bonito.
- Custo é design: particionar e filtrar por data muda a conta no fim do mês.

## Alternativas

Snowflake, Amazon Redshift e Databricks fazem o mesmo papel. Para volumes pequenos, um PostgreSQL resolve.
