---
name: variacao-custo-industrial
description: Analisa a variação entre o orçado e o realizado dos custos industriais por fábrica e por pacote, separando o efeito preço do efeito volume. Use quando pedirem para analisar, explicar ou comentar o orçado contra o realizado, o fechamento do mês ou os desvios de custo de uma planilha.
---

# Variação de custo industrial

## Entrada

Uma planilha com uma linha por fábrica e por pacote de custo, com estas colunas:

- `fabrica`, `pacote`, `unidade`;
- `volume_orcado`, `preco_orcado`;
- `volume_realizado`, `preco_realizado`.

Se faltar alguma coluna, diga qual falta e pare. Não suponha valores.

## Passos

1. Leia a planilha com Python (pandas). Toda conta sai do código, nunca de cabeça.
2. Para cada linha, calcule:
   - orçado = volume_orcado × preco_orcado;
   - realizado = volume_realizado × preco_realizado;
   - variação = realizado − orçado, em reais e em %;
   - efeito volume = (volume_realizado − volume_orcado) × preco_orcado;
   - efeito preço = (preco_realizado − preco_orcado) × volume_realizado.
3. Confira que efeito volume + efeito preço = variação em cada linha. Se não fechar, mostre a linha e pare.
4. Marque como **desvio relevante** a linha com variação acima de 5% **e** acima de R$ 50 mil, para mais ou para menos.

## Saída

1. Uma tabela com os desvios relevantes, do maior desfavorável para o maior favorável: fábrica, pacote, orçado, realizado, variação (R$ e %), efeito preço e efeito volume.
2. O total por fábrica, numa tabela curta.
3. Um comentário executivo de até cinco tópicos, um por desvio relevante, dizendo se ele veio de preço ou de volume.
4. Uma lista de perguntas para o dono de cada pacote com desvio relevante.

## Regras

- Use só os números da planilha. Não invente causa para um desvio: a causa é pergunta para o dono do pacote, não afirmação.
- Valores em reais, no formato brasileiro (R$ 1.234.567,89).
- Desfavorável é o realizado acima do orçado. Diga sempre a direção.
