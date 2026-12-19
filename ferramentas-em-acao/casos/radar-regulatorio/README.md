# Caso Radar Regulatório

Caso de referência do *AI for Business: Ferramentas em Ação*. Ele serve de exemplo ao longo do curso e é retomado nos blocos 5 (governança) e 6 (integração) do dia 2.

> **Este arquivo é a referência do cenário.** A empresa e as pessoas são fictícias. Os projetos de lei são reais e foram conferidos no Senado BR MCP em 19/10/2026; a situação de cada um muda com o tempo. **Confira de novo na véspera da aula** (veja "Reconferir antes da aula").

## Estrutura

```
radar-regulatorio/
├── README.md                ← este arquivo
├── agente/                  ← pasta de trabalho do agente: é ela que se abre no Codex ou no Cowork
│   ├── AGENTS.md            ← regras e passo a passo, inclusive a verificação
│   ├── .codex/config.toml   ← conexão do Codex ao Senado BR MCP
│   ├── entrada/
│   │   ├── pedido.md            ← o que a diretoria pede
│   │   └── clipping-semana.md   ← as notícias da semana, com quatro armadilhas
│   └── saida/               ← onde o agente escreve a verificação e o boletim
├── conectar-mcp.md          ← como ligar o MCP no Cowork e no Codex
└── boletim-esperado.md      ← o gabarito
```

## A empresa

- **Nome:** Supermercados Quintal Paulista (fictício)
- **O que faz:** rede regional com 38 lojas no interior de São Paulo e um app de compras com entrega própria e por entregadores parceiros
- **Colaboradores:** cerca de 4.200
- **Por que a regulação importa:** a rede usa IA no app (recomendação e preço dinâmico de perecíveis), trata dados de 600 mil clientes cadastrados, depende de entregadores de aplicativo, vende muito item embalado em plástico e tem escala de trabalho de seis dias nas lojas

## As pessoas

| Pessoa | Papel no caso |
|---|---|
| Helena Prado, Diretora de Operações | recebe o boletim e decide o que leva à diretoria |
| Marcos Teles, advogado interno | **revisa e aprova** o boletim antes de ele sair |
| Júlia Antunes, analista de Relações Institucionais | dona do processo; hoje faz o boletim à mão, em cerca de 4 horas por semana |

## O processo

Toda segunda-feira, Júlia lê o clipping da semana, separa o que afeta a rede, confere cada projeto no site do Senado, escreve o boletim e manda para o Marcos. Ele aprova, e o boletim vai para a Helena.

O agente faz o trabalho da Júlia até o rascunho. **Ele não aprova nem envia:** o rascunho vai para o Marcos.

| Etapa | Quem faz | Bloco do curso |
|---|---|---|
| Ler o clipping e separar o que afeta a rede | agente | 3–4 |
| Resumir o impacto de cada projeto | agente | 4 |
| Conferir número, assunto e situação de cada projeto na fonte | agente verificador, com o Senado BR MCP | 6 |
| Revisar e aprovar | Marcos (humano) | 5 |
| Enviar à diretoria | Júlia (humano) | 5 |

## As armadilhas do clipping

O clipping mistura notícias corretas com quatro erros, de tipos diferentes. São eles que o verificador precisa pegar:

| Notícia | O que ela diz | O que a fonte mostra | Tipo de erro |
|---|---|---|---|
| 1 | O PL 2338/2023 (IA) "aguarda votação no Plenário do Senado" | Situação: **remetida à Câmara dos Deputados** | situação desatualizada |
| 4 | O "PL 3517/2024" proíbe sacolas plásticas | O PL 3517/2024 existe, mas trata de **incêndio em lavoura como crime hediondo** | número real, assunto errado |
| 6 | O "PL 9817/2025" limita o preço dinâmico em supermercados | Não existe no Senado nem na Câmara | projeto inventado |
| 7 | O PL 4010/2025 obriga a indicar a origem dos produtos | Não está no Senado; **existe na Câmara** | fora da cobertura da fonte: "não encontrei" não é "não existe" |

As notícias 2, 3 e 5 estão corretas: PLP 90/2023 (entregadores), PEC 148/2015 (jornada) e PL 4496/2019 (decisão automatizada na LGPD).

A notícia 7 é a mais importante para a aula: o Senado BR MCP só conhece o Senado. Um verificador que transforma "não encontrei nesta fonte" em "é falso" erra tanto quanto o agente que inventa.

Com uma fonte só, as notícias 6 e 7 ficam iguais ("não encontrado no Senado"). Separar o projeto inventado do projeto da Câmara exige uma segunda fonte ou a revisão humana. Isso foi conferido numa execução real no Codex; veja `boletim-esperado.md`.

## Reconferir antes da aula

As situações mudam. Na véspera, confira cada projeto com o próprio agente ("confira os projetos do clipping") ou direto no MCP, e atualize esta tabela e o `boletim-esperado.md`:

| Projeto | Situação em 19/10/2026 | Código no Senado |
|---|---|---|
| PL 2338/2023 | REMETIDA À CÂMARA DOS DEPUTADOS | 157233 |
| PLP 90/2023 | MATÉRIA COM A RELATORIA | 156910 |
| PEC 148/2015 | PRONTO PARA DELIBERAÇÃO DO PLENÁRIO | 124067 |
| PL 4496/2019 | AGUARDANDO DESIGNAÇÃO DO RELATOR | 138136 |
| PL 3517/2024 | PRONTA PARA A PAUTA NA COMISSÃO (assunto: incêndio em lavoura) | 165378 |
| PL 9817/2025 | não existe (Senado e Câmara) | — |
| PL 4010/2025 | só na Câmara (id 2545907) | — |

Se algum projeto mudar de situação, a armadilha continua valendo, mas o gabarito muda. Se o PL 4010/2025 chegar ao Senado, troque a notícia 7 por outro projeto que esteja só na Câmara.
