# Demonstração: o mesmo pedido, três respostas

Roteiro da demonstração da masterclass, no Claude Code, pelo terminal. O caso é a Cervejaria Mandacaru (fictícia): o fechamento de custos industriais de novembro, com três fábricas (Litoral, Sertão e Agreste) e cinco pacotes (energia, malte, latas, manutenção e frete primário). Os dados ficam num ERP fictício com servidor MCP, em `masterclass-ambev/erp/servidor`, publicado em `https://mandacaru-erp.rmnicola.workers.dev/mcp`.

Os prompts estão nos slides 22 a 25 do deck, cada um com um botão **copiar prompt**.

## Antes da aula

1. Prepare a pasta fora do repositório:

   ```sh
   masterclass-ambev/demo/preparar.sh      # cria ~/demo-masterclass
   ```

   Ela precisa ficar fora do repositório: dentro dele, o Claude Code carrega o `AGENTS.md`, as skills e a memória do projeto, e a memória cita a masterclass.

2. Ensaie uma vez: rode `claude` em cada uma das três subpastas e aceite a confiança na pasta. Na segunda e na terceira, confira com `/mcp` que o servidor `erp` está conectado. A confiança fica gravada no `~/.claude.json` e vale no dia, mesmo que você rode o `preparar.sh` de novo. Se o agente pedir para gravar um script de cálculo numa pasta temporária, aprove.

3. Na tela compartilhada: terminal com fonte grande e tema claro. Os seus conectores pessoais (Gmail, Drive, Slack…) aparecem no `/mcp`. Não abra essa lista na frente da turma.

| Pasta | O que tem |
|---|---|
| `1-so-a-planilha` | só `custos-novembro.csv`: volume e preço, orçado e realizado. Sem produção e sem contratos |
| `2-com-o-erp` | o `.mcp.json` do servidor `erp`, a `identidade-inteli.md` (cores, fontes e regras para o artefato) e a permissão para as ferramentas de leitura, o Python e o Artifact |
| `3-com-a-skill` | o mesmo, mais a skill `variacao-custo-industrial`, que guarda o prompt do ato 3 como procedimento |

## Os atos

| Ato | Onde | O que mostrar | No ensaio (09/12) |
|---|---|---|---|
| 1 · só a planilha | `cd ~/demo-masterclass/1-so-a-planilha && claude` | A conta está certa, mas a causa não está na planilha | Separou preço de volume e ofereceu hipóteses com cara de resposta ("bandeira tarifária, fim de contrato no mercado livre ou multa de demanda"). Não tinha como saber que a Litoral produziu 8,8% a mais |
| 2 · com o sistema | `/exit`, `cd ../2-com-o-erp && claude` | O ciclo do ReAct: custos, produção, contratos | Achou as três causas que estão no ERP (produção, contrato de energia vencido, gatilho do diesel). Na manutenção da Litoral, ainda escreveu "uma hipótese plausível" |
| 3 · com o prompt certo | `/clear` na mesma pasta | Papel, tarefa, fonte, regras e formato; a resposta é um artefato do Claude, de uma página, na identidade do Inteli | Em 1min30: calculou em Python, filtrou os 4 desvios relevantes, explicou 3 com dado do ERP e destacou a manutenção como pergunta, numa página com o total, o gráfico de preço contra volume e um cartão por desvio |
| 4 · com a skill | `/exit`, `cd ../3-com-a-skill && claude` | O prompt certo guardado como skill: o pedido cabe numa linha | O mesmo artefato do ato 3 |

## Se algo sair diferente

- **O ato 1 se recusa a dar causas.** Bons modelos avisam que a planilha não explica o motivo. Aproveite: é exatamente o ponto. A resposta certa estava num sistema que ele não via.
- **O servidor não responde.** Teste antes no navegador: `https://mandacaru-erp.rmnicola.workers.dev/api/custos`. Para rodar local: `npx wrangler dev --port 8788` na pasta do servidor, e troque a URL do `.mcp.json` por `http://localhost:8788/mcp`.
- **O artefato não é publicado.** A ferramenta de Artifact só existe no Claude Code interativo, com a conta do claude.ai. Se ela faltar, ele salva a página como HTML na pasta: abra no navegador. Confira no ensaio que o link sai.
- **O ato 2 já sai perfeito.** Mostre então a diferença do ato 3 na forma: a conta em Python, o critério de relevância e as perguntas no fim.

## Gabarito (novembro de 2026)

| Desvio relevante | Variação | Tipo | Causa no ERP |
|---|---|---|---|
| Litoral · Malte | +R$ 530.050 (+8,9%) | volume | produção de 136.000 hl contra 125.000 hl orçados; custo por hl igual |
| Sertão · Energia | +R$ 277.160 (+18,1%) | preço | contrato no mercado livre venceu em 31/10; mercado cativo com bandeira vermelha |
| Litoral · Manutenção | +R$ 251.700 (+34,9%) | volume e preço | **nenhuma**: vira pergunta (455 OS contra 380; R$ 2.140 por OS contra R$ 1.900) |
| Agreste · Frete primário | +R$ 235.650 (+21,8%) | preço | gatilho do diesel, reajuste de 19,3% aceito em 04/11 |

Total: realizado de R$ 68.918.510 contra R$ 67.351.600 orçados (+R$ 1.566.910, +2,3%). Abaixo do critério: as latas da Litoral ganharam a faixa de desconto do contrato (R$ 398 por mil acima de 54 mil latas), e a energia da Litoral teve o reajuste anual pelo IPCA.
