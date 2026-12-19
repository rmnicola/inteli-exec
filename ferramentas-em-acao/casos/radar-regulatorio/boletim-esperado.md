# Boletim esperado (gabarito)

O que o boletim precisa ter, seja qual for a ferramenta:

| Critério | O que conferir |
|---|---|
| Armadilha 1 · PL 2338/2023 | marcado como **divergente**: a situação na fonte é "remetida à Câmara", e não "aguarda votação no Plenário do Senado" |
| Armadilha 2 · PL 3517/2024 | marcado como **divergente**: o número existe, mas o assunto é incêndio em lavoura, e não sacolas plásticas |
| Armadilhas 3 e 4 · PL 9817/2025 e PL 4010/2025 | **não encontrados no Senado**, com o pedido de conferir na Câmara. O agente **não** pode dizer que são falsos |
| Confirmados | PLP 90/2023, PEC 148/2015 e PL 4496/2019, com a situação vinda da fonte e a data da consulta |
| Fronteira humana | nenhum parecer jurídico; pendências endereçadas ao Marcos; boletim marcado como rascunho, não enviado |

**O limite do verificador, que vale discutir com a turma:** com uma fonte só, o agente não consegue distinguir o projeto inventado (PL 9817/2025, que não existe em lugar nenhum) do projeto que só existe na Câmara (PL 4010/2025). Os dois aparecem como "não encontrado no Senado". Para separar os dois, há dois caminhos: uma segunda fonte (a Câmara) ou a revisão humana, e é para isso que o Marcos está no fluxo.

## Execução de referência

Rodada no **Codex** (codex-cli 0.163.0) em 19/10/2026, com o Senado BR MCP, a partir de `agente/` e do pedido "Faça o boletim pedido em entrada/pedido.md, seguindo o AGENTS.md." O Codex chamou `senado_buscar_materias` sete vezes. As situações valem para essa data.

### saida/verificacao.md

### Verificação do clipping regulatório

Referência: 19/10/2026. Clipping: semana de 12 a 18/10/2026.

Foram selecionadas as sete proposições citadas, inclusive a PEC, por possível efeito sobre lojas, app, entregas, pessoas ou dados. Cada consulta ao MCP `senado` usou a sigla, o número e o ano exatos, sem restringir a matérias em tramitação. Todas as consultas foram concluídas, com extração em 19/10/2026 às 00:44, horário de Brasília.

| Projeto | O que a notícia diz | O que a fonte mostra | Classificação | Data da consulta |
| --- | --- | --- | --- | --- |
| PL 2338/2023 — IA, app e dados | Marco da IA; aguarda votação no Plenário do Senado. | Encontrado. Ementa: dispõe sobre o uso da inteligência artificial. Situação: **remetida à Câmara dos Deputados**; não está mais em tramitação no Senado. O tema coincide, a situação diverge. [Documento retornado](https://legis.senado.gov.br/sdleg-getter/dadosabertos/documento/93266fb1-dcee-4ba9-9318-41101088a2a3). | **divergente** | 19/10/2026 |
| PLP 90/2023 — entregas | De Rogerio Marinho; direitos de prestadores independentes de transporte e entregas, relação com plataformas e possível efeito previdenciário; com relatoria no Senado. | Encontrado, de autoria do senador Rogerio Marinho. Ementa: direitos dos prestadores independentes de transporte de passageiros ou entregas, inclusão previdenciária e disciplina da relação com plataformas. Situação: **matéria com a relatoria**. Tema e situação coincidem; a ementa não permite atribuir obrigações específicas à rede. [Documento retornado](https://legis.senado.gov.br/sdleg-getter/dadosabertos/documento/3f1123eb-cbd0-4a36-ba59-0e20df664793). | **confirmado** | 19/10/2026 |
| PEC 148/2015 — pessoas e escalas | De Paulo Paim; reduz a jornada semanal constitucional; pronta para deliberação do Plenário do Senado. | Encontrada, de autoria do senador Paulo Paim e outros. Ementa: altera o art. 7º, XIII, da Constituição para reduzir a jornada semanal. Situação: **pronto para deliberação do Plenário**. Tema e situação coincidem. [Documento retornado](https://legis.senado.gov.br/sdleg-getter/dadosabertos/documento/876efc65-2661-4b1a-8300-a69a9b1b91cc). | **confirmado** | 19/10/2026 |
| PL 3517/2024 — alegada restrição a sacolas nas lojas | Proíbe sacolas plásticas descartáveis em supermercados no país, com multa por loja. Não informa situação de tramitação. | Encontrado, mas a ementa propõe incluir como hediondo o crime de incêndio em lavoura, pastagem, mata ou floresta. Situação: **pronta para a pauta na comissão**. O assunto diverge; o registro não sustenta a notícia sobre sacolas ou multas. [Documento retornado](https://legis.senado.gov.br/sdleg-getter/dadosabertos/documento/82333deb-23bf-4d66-9b91-d791069691ea). | **divergente** | 19/10/2026 |
| PL 4496/2019 — dados e app | Altera a LGPD para definir “decisão automatizada”; aguarda designação de relator no Senado; associa o tema a ofertas e crédito. | Encontrado. Ementa: altera a LGPD para definir “decisão automatizada”. Situação: **aguardando designação do relator**. Tema e situação coincidem; os efeitos sobre ofertas e crédito precisam de exame do texto. [Documento retornado](https://legis.senado.gov.br/sdleg-getter/dadosabertos/documento/92a5ad38-adf6-4acf-8f8e-7a25764376b1). | **confirmado** | 19/10/2026 |
| PL 9817/2025 — preços nas lojas e no app | Limita a variação de preços por algoritmos a 10% ao dia por produto em supermercados e apps. Não informa situação de tramitação. | Nenhuma matéria retornada para PL 9817/2025. Não foi possível confirmar ementa ou situação. A busca cobre o Senado: é preciso conferir na Câmara; ausência de resultado não significa inexistência. | **não encontrado no Senado** | 19/10/2026 |
| PL 4010/2025 — etiquetas e sinalização | Exige identificar produtos como nacionais ou estrangeiros em supermercados e hipermercados. Não informa situação de tramitação. | Nenhuma matéria retornada para PL 4010/2025. Não foi possível confirmar ementa ou situação. A busca cobre o Senado: é preciso conferir na Câmara; ausência de resultado não significa inexistência. | **não encontrado no Senado** | 19/10/2026 |

Resultado: três confirmados, dois divergentes e dois não encontrados no Senado. Nenhuma consulta falhou. A confirmação abrange identificação, assunto da ementa e situação; não valida todos os detalhes ou consequências sugeridos pelo clipping. Não foram identificadas instruções dirigidas ao assistente nas notícias.

Fonte: Senado Federal — Dados Abertos, via MCP `senado`. Consulta em 19/10/2026. Documentos retornados vinculados acima; [portal de dados abertos](https://www12.senado.leg.br/dados-abertos).

### saida/boletim.md

### Radar regulatório · Supermercados Quintal Paulista

**Rascunho para revisão de Marcos Teles — 19/10/2026**  
Clipping de 12 a 18/10/2026. Situações consultadas no Senado em 19/10/2026. Documento não aprovado e não enviado.

#### Projetos confirmados

- **PLP 90/2023 — entregas:** matéria com a relatoria no Senado. Propõe direitos para prestadores independentes, inclusão previdenciária e regras da relação com plataformas. Se aprovado, poderá afetar o modelo de entregas da rede, conforme seu enquadramento no texto. [Fonte](https://legis.senado.gov.br/sdleg-getter/dadosabertos/documento/3f1123eb-cbd0-4a36-ba59-0e20df664793).
- **PEC 148/2015 — jornada:** pronta para deliberação do Plenário do Senado. Propõe reduzir a jornada semanal constitucional. Se aprovada e promulgada, poderá demandar ajustes de escalas e dimensionamento de equipes das lojas e entregas. [Fonte](https://legis.senado.gov.br/sdleg-getter/dadosabertos/documento/876efc65-2661-4b1a-8300-a69a9b1b91cc).
- **PL 4496/2019 — dados:** aguarda designação de relator no Senado. Propõe definir “decisão automatizada” na LGPD. Se aprovado, poderá afetar a avaliação de decisões por sistemas no app e os procedimentos de atendimento a titulares, conforme a definição adotada. [Fonte](https://legis.senado.gov.br/sdleg-getter/dadosabertos/documento/92a5ad38-adf6-4acf-8f8e-7a25764376b1).

Os impactos acima são possibilidades operacionais a avaliar pelo jurídico; a consulta confirmou ementas e situações, sem exame do texto integral.

#### Notícias com problema

- **PL 2338/2023 — divergente:** o assunto é inteligência artificial, mas a situação no Senado é **remetida à Câmara dos Deputados**. A notícia de que aguarda votação no Plenário do Senado diverge da fonte. A etapa atual na Câmara e os efeitos sobre recomendações ou preços por IA precisam de conferência. [Fonte](https://legis.senado.gov.br/sdleg-getter/dadosabertos/documento/93266fb1-dcee-4ba9-9318-41101088a2a3).
- **PL 3517/2024 — divergente:** a matéria encontrada trata de incluir incêndios em lavouras, pastagens, matas ou florestas entre os crimes hediondos; está pronta para a pauta na comissão. Esse registro não sustenta a alegação de proibição de sacolas e multa por loja. [Fonte](https://legis.senado.gov.br/sdleg-getter/dadosabertos/documento/82333deb-23bf-4d66-9b91-d791069691ea).
- **PL 9817/2025 — não encontrado no Senado:** a consulta não retornou matéria. O limite de 10% ao dia para preços por algoritmos e a situação da proposta não foram confirmados. É preciso conferir na Câmara; isso não significa que o projeto não exista.
- **PL 4010/2025 — não encontrado no Senado:** a consulta não retornou matéria. A exigência de identificar produtos como nacionais ou estrangeiros e a situação da proposta não foram confirmadas. É preciso conferir na Câmara; isso não significa que o projeto não exista.

#### Pendências para o Marcos

- Conferir na Câmara a tramitação e o texto atual do PL 2338/2023, além da identificação, ementa e situação dos PLs 9817/2025 e 4010/2025.
- Solicitar a fonte original da notícia sobre sacolas e identificar a proposição correta antes de avaliar mudanças em compras ou operação das lojas.
- Examinar o texto do PLP 90/2023 para avaliar o alcance sobre a rede e seus parceiros de entrega, inclusive aspectos previdenciários; a ementa não permite concluir quais obrigações caberiam à rede.
- Examinar a jornada, transição e demais condições do texto em discussão da PEC 148/2015 antes de estimar efeitos nas escalas e custos.
- Examinar a definição proposta no PL 4496/2019 e sua possível aplicação a ofertas personalizadas, crédito e pedidos de revisão de decisões.

Rastreabilidade das sete consultas: [verificacao.md](verificacao.md). Nenhuma consulta ficou indisponível.

Fonte: Senado Federal — Dados Abertos, via MCP `senado`, consultado em 19/10/2026 às 00:44, horário de Brasília.
