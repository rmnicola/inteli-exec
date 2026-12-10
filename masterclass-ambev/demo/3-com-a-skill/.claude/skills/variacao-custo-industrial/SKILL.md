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

Um **Artifact do Claude**, compartilhável, com uma página só, na identidade visual do Inteli (`identidade-inteli.md`, nesta pasta). Conciso e visual, para ler em 30 segundos:

1. No alto, **quanto**: o total orçado, o realizado e o desvio em reais e em %.
2. Um gráfico de barras com os desvios relevantes, separando efeito preço e efeito volume.
3. Para cada desvio relevante, um cartão com **quanto** e **por quê**: o dado do ERP que explica, ou, sem dado, a pergunta para o dono do pacote.

Na conversa, responda só com o link do artefato e uma frase de resumo.

## Regras

- Causa só com dado do ERP. Sem dado, a causa é pergunta, nunca afirmação.
- Valores em reais, no formato brasileiro (R$ 1.234.567,89).
