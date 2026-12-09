---
name: variacao-custo-industrial
description: Analisa a variação entre o orçado e o realizado dos custos industriais da Cervejaria Mandacaru, por fábrica e por pacote, com os dados do ERP. Use quando pedirem para analisar, explicar ou comentar o orçado contra o realizado, o fechamento do mês ou os desvios de custo.
---

# Variação de custo industrial

## Fonte

Só o ERP, pelo servidor `erp`: `consultar_custos`, `consultar_producao` e `consultar_contratos`. Não use outra fonte e não suponha valores.

## Passos

1. Traga os custos do mês pedido com `consultar_custos` (se o mês não for dito, use 2026-11).
2. Calcule com Python, nunca de cabeça, para cada fábrica e pacote:
   - orçado = volume_orcado × preco_orcado; realizado = volume_realizado × preco_realizado;
   - variação = realizado − orçado, em reais e em %;
   - efeito volume = (volume_realizado − volume_orcado) × preco_orcado;
   - efeito preço = (preco_realizado − preco_orcado) × volume_realizado.
   Confira que efeito volume + efeito preço = variação.
3. Marque como **desvio relevante** a linha com variação acima de 5% **e** acima de R$ 50 mil, para mais ou para menos.
4. Para cada desvio relevante, busque a explicação no ERP:
   - se o desvio é de **volume**, compare com a produção da fábrica (`consultar_producao`): o custo por hectolitro mudou?
   - se o desvio é de **preço**, procure o contrato do pacote (`consultar_contratos`).

## Saída

1. Uma tabela com os desvios relevantes, do maior para o menor: fábrica, pacote, variação (R$ e %), efeito preço, efeito volume.
2. Para cada desvio, uma linha: **o que o ERP explica**, citando o dado (produção, contrato), ou **sem explicação no ERP**.
3. Uma lista curta de perguntas para o dono de cada pacote sem explicação.

## Regras

- Causa só com dado do ERP. Sem dado, a causa é pergunta, nunca afirmação.
- Valores em reais, no formato brasileiro (R$ 1.234.567,89).
