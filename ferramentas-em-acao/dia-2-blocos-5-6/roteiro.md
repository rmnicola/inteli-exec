# Dia 2 · Blocos 5 e 6: roteiro

*AI for Business: Ferramentas em Ação.* O professor conduz os dois primeiros blocos do dia 2: **5 · Governança de agentes** (1h30) e **6 · Bloco de trabalho 3: integração** (3h). Os participantes usam **Claude Cowork** ou **OpenAI Codex**. O caso de referência é o [Radar Regulatório](../casos/radar-regulatorio/README.md).

**O fio dos dois blocos:** primeiro a turma decide o que o agente nunca faz sozinho, depois dá a ele acesso a dados reais. A ordem é proposital, e a Revisão por Pares 3 cobra que a governança continue valendo depois da integração.

> Marcadores: **[HISTÓRIA DO PROFESSOR]** = espaço para os dois casos que o professor vai contar. **[PESQUISAR]** = conteúdo que precisa de fonte antes de virar slide. **[DECIDIR]** = escolha em aberto.

---

## Bloco 5 · Governança de agentes · 90 min

**Pergunta do bloco:** o seu agente vai rodar sem você olhando. O que você precisa decidir antes disso?

| Min | Momento | Formato |
|---|---|---|
| 0–10 | Abertura do dia: leitura cruzada do Learning Log do dia 1 nos trios | trios |
| 10–15 | Ponte: um agente que roda sozinho é uma **decisão delegada** | exposição |
| 15–50 | Casos de falha e a proteção que cada um ensina | exposição |
| 50–60 | Síntese: os padrões de proteção e a camada de governança | exposição |
| 60–80 | Laboratório: a camada de governança do próprio Blueprint | individual |
| 80–90 | Learning Log, campo *Pressuposto em revisão*, a partir de uma rodada nos trios | trios + individual |

**[DECIDIR]** O descritivo manda ler o Learning Log do dia 1 "na abertura do dia seguinte", mas não dá tempo para isso. Aqui ele ocupa os 10 primeiros minutos do bloco 5. Confirmar com a coordenação.

### Casos de falha (15–50)

Cada caso segue o mesmo desenho: **o que aconteceu** (o documento ou a manchete, como objeto no slide) → **o que falhou** → **a proteção**. A proteção é o que a turma leva para o laboratório.

| # | Caso | O que falhou | Proteção |
|---|---|---|---|
| 1 | **Jurisprudência inventada.** O TJSC multou em 10% do valor da causa um recurso com jurisprudência e doutrina inexistentes e mandou o caso para a OAB/SC; o advogado alegou "uso inadvertido" do ChatGPT (fev/2025). No mundo corporativo: a Deloitte devolveu parte dos AU$ 440 mil de um relatório ao governo australiano com referências inventadas (out/2025) | O modelo cita com segurança o que não existe, e ninguém conferiu | **Verificação em fonte externa**: toda citação é conferida antes de sair. Gancho para o bloco 6 |
| 2 | **Replit apagou o banco de produção** (jul/2025). Durante um congelamento de mudanças pedido pelo usuário, o agente apagou dados de 1.206 executivos e 1.196 empresas e depois disse que tinha "entrado em pânico" | O agente tinha permissão para apagar, e a única barreira era uma instrução | **Instrução não é controle**: só as permissões necessárias, teste separado da produção, aprovação humana antes de ação destrutiva |
| 3 | **GitHub MCP sequestrado** (mai/2025). Uma issue pública com instruções escondidas fez o agente copiar dados de repositórios privados para um repositório público | O agente tratou texto de fora como ordem, com permissões amplas e "permitir sempre" | **Entrada externa é dado, nunca ordem**; permissões mínimas por tarefa; nada de "permitir sempre" |
| 4 | **[HISTÓRIA DO PROFESSOR]** Feedback a aluno enviado sem revisão, falando o que não devia | — | **Nada que chega a uma pessoa sai sem revisão humana**: quem revisa e com que critério |
| 5 | **[HISTÓRIA DO PROFESSOR]** Automatizar o que você gosta de fazer, em vez do que não gosta | — | **O que fica humano por escolha**, não só por risco. Liga com o Learning Log |

Ordem proposta: os casos técnicos primeiro (erro de conteúdo → erro de ação → ataque), depois o 4, que traz o tema para o dia a dia de qualquer gestor, e por fim o 5, o mais intangível, que prepara o *Pressuposto em revisão*.

**Obrigações legais** (descritivo: "obrigações legais aplicáveis"). Entram dentro dos casos, e não num bloco separado:

- **LGPD, art. 20:** o titular pode pedir revisão de decisões tomadas só com base em tratamento automatizado de dados pessoais que afetem seus interesses. Liga com o caso: o PL 4496/2019, do clipping, quer definir o que é "decisão automatizada".
- **PL 2338/2023 (marco da IA):** aprovado no Senado e remetido à Câmara (situação em 19/10/2026). É também a armadilha 1 do caso.
- **[PESQUISAR]** Exemplos reais de governança em empresas avançadas (regras, limites, parâmetros, alçadas), que o descritivo pede. Buscar duas ou três políticas públicas de uso de IA de empresas, com fonte.

### Síntese (50–60)

Os padrões que a turma pode usar, com o nome técnico entre parênteses:

| Padrão | Na prática |
|---|---|
| Conferir em fonte externa (*grounding*) | a resposta se apoia num dado consultado, não na memória do modelo |
| Um faz, outro confere (*gerador–verificador*, *maker–checker*, "quatro olhos") | um segundo agente, ou uma segunda etapa, revisa a saída do primeiro com critérios explícitos |
| Um tenta quebrar (*red team*, agente adversário) | um agente procura o caso que derruba a solução |
| Ponto de revisão humana (*human-in-the-loop*) | o fluxo para e espera uma pessoa nos pontos declarados |
| Permissão mínima (*least privilege*) | o agente só tem acesso ao que a tarefa exige |

A **camada de governança** responde a quatro perguntas (descritivo, bloco 5): **quem opera, quem revisa, o que o agente nunca decide sozinho, que sinal indica que ele precisa ser desligado**. Proposta: acrescentar uma quinta, ligada ao caso 5: **o que fica humano porque eu escolhi**.

### Laboratório (60–80)

1. **Exemplo (5 min):** o professor preenche a camada do Radar Regulatório na frente da turma:

   | Pergunta | Radar Regulatório |
   |---|---|
   | Quem opera | Júlia, Relações Institucionais |
   | Quem revisa | Marcos, advogado interno, antes de qualquer envio |
   | O que nunca decide sozinho | aprovar ou enviar o boletim; dar parecer jurídico; afirmar a situação de um projeto sem consultar a fonte |
   | Sinal de desligamento | qualquer citação no boletim que não esteja na tabela de verificação; fonte fora do ar no dia do boletim |
   | Fica humano por escolha | a conversa com a Helena sobre o que levar à diretoria |

2. **Individual (15 min):** cada participante escreve a camada do próprio Blueprint. **[DECIDIR]** Formato do modelo: uma folha preenchível, como o builder log do Essencial, ou um bloco do próprio Blueprint.

### Learning Log (80–90)

Pelo toolkit, o *Pressuposto em revisão* nasce de uma conversa e não de uma tarefa solta. Nos trios, cada um responde em voz alta em 1 minuto: *que crença sobre o meu trabalho esta discussão colocou em questão?* Depois, cada um escreve o próprio registro: a crença e a decisão que passa a tomar de outro modo.

---

## Bloco 6 · Bloco de trabalho 3: integração · 180 min

**Pergunta do bloco:** o que muda quando o agente encontra dados de verdade?

| Min | Momento | Formato |
|---|---|---|
| 0–20 | Do cliente–servidor ao MCP | exposição |
| 20–35 | Demonstração: o Radar Regulatório ganha um verificador | demonstração |
| 35–150 | Construção: integrar o próprio agente a uma ferramenta e a uma base de dados | individual, com monitor |
| 150–180 | Revisão por Pares 3 | trios |

**[DECIDIR]** Onde cai o almoço: se o dia começa às 9h, o bloco 6 vai das 10h30 às 13h30 e provavelmente é cortado pelo almoço. O corte natural é no meio da construção.

### Exposição: do cliente–servidor ao MCP (0–20)

1. **Cliente–servidor.** Um programa pede, outro responde. O navegador pede uma página; o servidor devolve.
2. **API.** O cardápio que um servidor oferece a outros programas: quais pedidos ele aceita e com que parâmetros. Escrito para programadores.
3. **MCP.** Uma camada por cima da API que escreve esse cardápio para a IA: cada ferramenta com nome, descrição em linguagem natural e parâmetros. O modelo lê o cardápio e decide o que pedir.
4. **Ao vivo, as três mensagens do protocolo** contra o Senado BR MCP. É a peça que desmistifica:
   - `initialize`: cliente e servidor se apresentam;
   - `tools/list`: o servidor responde "tenho 69 ferramentas", cada uma com descrição e parâmetros;
   - `tools/call`: o cliente pede `senado_buscar_materias` com `{"sigla": "PL", "numero": 2338, "ano": 2023}` e recebe a ementa, a situação e a fonte.

   **[DECIDIR]** Mostrar as mensagens no terminal ao vivo ou como objeto no slide (mais seguro se a rede falhar). Dá para fazer os dois.
5. **O risco que vem junto:** a mesma porta que traz dados traz instruções (caso 3 do bloco 5). Por isso a camada de governança vem antes.

### Demonstração (20–35)

Pasta `casos/radar-regulatorio/agente/`, aberta no Cowork ou no Codex com o MCP ligado (ver `conectar-mcp.md`):

1. Sem o MCP, o agente monta o boletim a partir das notícias. **[TESTAR]** Confirmar numa execução se ele repete as erradas: a armadilha do PL 2338/2023 depende do que o modelo sabe de memória.
2. Com o MCP e a etapa de verificação do `AGENTS.md`, ele monta a tabela de verificação e pega as quatro armadilhas. Conferido no Codex em 19/10/2026 (`boletim-esperado.md`).
3. O ponto alto é a notícia 7: o PL 4010/2025 não está no Senado, mas existe na Câmara. Um bom verificador diz "não encontrado nesta fonte", e não "é falso". **Um verificador também tem limites, e precisa declará-los.** Com uma fonte só, o projeto inventado (notícia 6) e o da Câmara (notícia 7) ficam iguais; quem separa os dois é uma segunda fonte ou o Marcos.

### Construção (35–150)

Cada participante integra o próprio agente a **pelo menos uma ferramenta e uma base de dados**, sobre os dados que trouxe no Pre-work. Artefato: **Modelo de Integração**.

Proposta de campos do Modelo de Integração:

| Campo | Pergunta |
|---|---|
| Fonte | de onde vem o dado, e quem é o dono |
| Conexão | como o agente chega lá (MCP, conector, arquivo) |
| Permissão | só leitura ou também escrita? Por quê? |
| Quando falha | o que o agente faz se a fonte não responder ou voltar vazia |
| Cobertura | o que essa fonte **não** cobre |
| Governança | que regra da camada do bloco 5 esta integração reforça ou ameaça |

Checkpoint aos 60 min: todos com pelo menos uma conexão respondendo. Quem ainda não tem vai para o monitor.

**[DECIDIR]** O que fazer com quem não tem um MCP para os próprios dados. Opções: um conector pronto do Cowork (Drive, por exemplo), uma planilha local como base (no Codex) ou o próprio Senado BR MCP, se o processo tiver um lado regulatório.

### Revisão por Pares 3 (150–180)

Nos mesmos trios. As três perguntas do descritivo, mais uma ligando ao bloco 5:

1. A fonte de dados é confiável?
2. O tratamento preserva o que importa?
3. O que acontece quando o dado chega incompleto?
4. A camada de governança continua valendo agora que o agente tem acesso a dados reais?

---

## Materiais a produzir

| Material | Estado |
|---|---|
| Caso Radar Regulatório: cenário, entradas, agente, conexão | rascunho pronto em `../casos/radar-regulatorio/` |
| Gabarito do boletim | `../casos/radar-regulatorio/boletim-esperado.md` |
| Slides dos blocos 5 e 6 | primeira versão em `../apresentacao/deck.html` (39 slides), para revisão |
| Modelo da camada de governança | a fazer; formato em aberto |
| Modelo de Integração | a fazer; campos propostos acima |
| Histórias 4 e 5 do bloco 5 | com o professor |
| Exemplos de governança em empresas | [PESQUISAR] |

## Fontes dos casos

- TJSC, "TJSC multa autor de recurso por jurisprudência falsa gerada por IA" (18/02/2025): https://www.tjsc.jus.br/web/imprensa/-/tjsc-multa-autor-de-recurso-por-jurisprudencia-falsa-gerada-por-ia
- Deloitte e o governo australiano: https://www.accountingtimes.com.au/technology/deloitte-to-refund-government-after-using-ai-in-440k-report
- Replit: https://www.eweek.com/news/replit-ai-coding-assistant-failure/
- GitHub MCP, Invariant Labs: https://invariantlabs.ai/blog/mcp-github-vulnerability
- Cowork só aceita MCP remoto: https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp
- MCP no Codex: https://developers.openai.com/codex/mcp
