// ERP da Cervejaria Mandacaru (fictícia), para a masterclass de Finanças e Gente (Inteli Exec).
//
// Um Worker da Cloudflare com as mesmas duas camadas do servidor da Companhia Horizonte:
//   1. /api/...  uma API REST comum, como a de um ERP (JSON);
//   2. /mcp      um servidor MCP que descreve essa API para a IA e repassa cada chamada.
// Os custos de novembro são os mesmos da planilha custos-industriais-nov-2026.xlsx (masterclass-ambev/skill-copilot).
// O ERP só tem leitura: nenhuma ferramenta grava nada.

// ---------------------------------------------------------------- dados

const FABRICAS = [
  { id: "litoral", nome: "Fábrica Litoral", capacidade_hl_mes: 150000 },
  { id: "sertao", nome: "Fábrica Sertão", capacidade_hl_mes: 90000 },
  { id: "agreste", nome: "Fábrica Agreste", capacidade_hl_mes: 65000 },
];

const PACOTES = {
  energia: { nome: "Energia elétrica", unidade: "MWh" },
  malte: { nome: "Malte", unidade: "t" },
  latas: { nome: "Latas", unidade: "mil un." },
  manutencao: { nome: "Manutenção", unidade: "OS" },
  frete: { nome: "Frete primário", unidade: "viagem" },
};

// [volume_orcado, preco_orcado, volume_realizado, preco_realizado] por mês, fábrica e pacote.
const CUSTOS = {
  "2026-10": {
    litoral: { energia: [4150, 610, 4120, 612], malte: [2080, 2850, 2065, 2848], latas: [51500, 410, 51200, 409], manutencao: [380, 1900, 372, 1915], frete: [1630, 1450, 1622, 1455] },
    sertao: { energia: [2570, 590, 2555, 594], malte: [1290, 2850, 1281, 2852], latas: [30700, 410, 30500, 411], manutencao: [240, 1900, 244, 1890], frete: [970, 1520, 975, 1518] },
    agreste: { energia: [1880, 600, 1874, 602], malte: [940, 2850, 935, 2851], latas: [22300, 410, 22150, 410], manutencao: [170, 1900, 165, 1905], frete: [715, 1500, 712, 1503] },
  },
  "2026-11": {
    litoral: { energia: [4200, 610, 4310, 622], malte: [2100, 2850, 2290, 2845], latas: [52000, 410, 54800, 398], manutencao: [380, 1900, 455, 2140], frete: [1650, 1450, 1710, 1462] },
    sertao: { energia: [2600, 590, 2580, 702], malte: [1300, 2850, 1270, 2860], latas: [31000, 410, 30400, 412], manutencao: [240, 1900, 236, 1880], frete: [980, 1520, 1010, 1515] },
    agreste: { energia: [1900, 600, 1880, 605], malte: [950, 2850, 940, 2855], latas: [22500, 410, 22100, 409], manutencao: [170, 1900, 168, 1910], frete: [720, 1500, 735, 1790] },
  },
};

// Produção em hectolitros: [orçado, realizado].
const PRODUCAO = {
  "2026-10": { litoral: [124000, 123100], sertao: [76000, 75600], agreste: [55500, 55200] },
  "2026-11": { litoral: [125000, 136000], sertao: [76000, 74500], agreste: [56000, 55300] },
};

// Contratos de fornecimento: o que o ERP sabe sobre preço. A manutenção da Litoral não tem nada aqui, de propósito.
const CONTRATOS = [
  { fabrica: "sertao", pacote: "energia", fornecedor: "Comercializadora Vento Norte (fictícia)", modalidade: "mercado livre",
    vigencia: "2024-11-01 a 2026-10-31", preco_contratado: "R$ 590,00/MWh",
    observacao: "Contrato venceu em 31/10/2026 sem renovação. Desde 01/11/2026 a fábrica compra no mercado regulado (cativo), com tarifa da distribuidora e bandeira tarifária vermelha patamar 1 em novembro." },
  { fabrica: "litoral", pacote: "energia", fornecedor: "Comercializadora Vento Norte (fictícia)", modalidade: "mercado livre",
    vigencia: "2025-01-01 a 2027-12-31", preco_contratado: "R$ 610,00/MWh com reajuste anual pelo IPCA",
    observacao: "Reajuste anual aplicado em 01/11/2026." },
  { fabrica: "agreste", pacote: "frete", fornecedor: "TransSertão Logística (fictícia)", modalidade: "frete por viagem",
    vigencia: "2026-01-01 a 2026-12-31", preco_contratado: "R$ 1.500,00/viagem",
    observacao: "Cláusula de gatilho do diesel: variação acima de 10% no preço médio do diesel reajusta a viagem. Gatilho acionado pela transportadora em 01/11/2026, com reajuste de 19,3%, aceito pelo suprimentos em 04/11/2026." },
  { fabrica: "todas", pacote: "malte", fornecedor: "Maltaria Planalto (fictícia)", modalidade: "preço fixo por tonelada",
    vigencia: "2026-01-01 a 2026-12-31", preco_contratado: "R$ 2.850,00/t",
    observacao: "Preço fixo no ano; pequenas diferenças vêm do frete de entrega por lote." },
  { fabrica: "todas", pacote: "latas", fornecedor: "Lataria Atlântico (fictícia)", modalidade: "preço por mil latas, com desconto por volume",
    vigencia: "2026-01-01 a 2026-12-31", preco_contratado: "R$ 410,00/mil latas; R$ 398,00 acima de 54 mil latas/mês por fábrica",
    observacao: "" },
];

// ---------------------------------------------------------------- camada 1: a API REST

const json = (corpo, status = 200) =>
  new Response(JSON.stringify(corpo, null, 2), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "access-control-allow-origin": "*" },
  });

const MESES = Object.keys(CUSTOS);

function linhasDeCusto(mes, fabrica, pacote) {
  const linhas = [];
  for (const f of FABRICAS) {
    if (fabrica && f.id !== fabrica) continue;
    for (const [p, [vo, po, vr, pr]] of Object.entries(CUSTOS[mes][f.id])) {
      if (pacote && p !== pacote) continue;
      linhas.push({ mes, fabrica: f.nome, pacote: PACOTES[p].nome, unidade: PACOTES[p].unidade,
        volume_orcado: vo, preco_orcado: po, volume_realizado: vr, preco_realizado: pr });
    }
  }
  return linhas;
}

async function api(request) {
  const url = new URL(request.url);
  const partes = url.pathname.replace(/^\/api\/?/, "").split("/").filter(Boolean);
  const q = (k) => (url.searchParams.get(k) || "").toLowerCase() || null;
  const mes = url.searchParams.get("mes") || "2026-11";

  if (request.method !== "GET") return json({ erro: "O ERP só aceita leitura (GET)." }, 405);
  if (partes[0] === "fabricas") return json({ fabricas: FABRICAS, pacotes: PACOTES, meses_disponiveis: MESES });
  if (partes[0] === "custos" || partes[0] === "producao") {
    if (!CUSTOS[mes]) return json({ erro: `Mês ${mes} não disponível. Meses: ${MESES.join(", ")}.` }, 404);
    const fabrica = q("fabrica"), pacote = q("pacote");
    if (fabrica && !FABRICAS.some((f) => f.id === fabrica)) return json({ erro: `Fábrica ${fabrica} não existe. Use litoral, sertao ou agreste.` }, 404);
    if (partes[0] === "producao") {
      const linhas = FABRICAS.filter((f) => !fabrica || f.id === fabrica)
        .map((f) => ({ mes, fabrica: f.nome, unidade: "hl", producao_orcada: PRODUCAO[mes][f.id][0], producao_realizada: PRODUCAO[mes][f.id][1] }));
      return json({ total: linhas.length, producao: linhas });
    }
    if (pacote && !PACOTES[pacote]) return json({ erro: `Pacote ${pacote} não existe. Use ${Object.keys(PACOTES).join(", ")}.` }, 404);
    const linhas = linhasDeCusto(mes, fabrica, pacote);
    return json({ total: linhas.length, aviso: "Valores em reais. Custo = volume × preço.", custos: linhas });
  }
  if (partes[0] === "contratos") {
    const fabrica = q("fabrica"), pacote = q("pacote");
    const lista = CONTRATOS.filter((c) => (!pacote || c.pacote === pacote) && (!fabrica || c.fabrica === fabrica || c.fabrica === "todas"))
      .map((c) => ({ ...c, fabrica: c.fabrica === "todas" ? "todas" : FABRICAS.find((f) => f.id === c.fabrica).nome, pacote: PACOTES[c.pacote].nome }));
    return json({ total: lista.length, contratos: lista, aviso: lista.length ? undefined : "Nenhum contrato cadastrado para esse filtro." });
  }
  return json({ erro: "Rota não encontrada. Veja a raiz do servidor para a lista de rotas." }, 404);
}

// ---------------------------------------------------------------- camada 2: o MCP

const FILTROS = {
  mes: { type: "string", description: "Mês no formato AAAA-MM. Disponíveis: 2026-10 e 2026-11. Padrão: 2026-11." },
  fabrica: { type: "string", enum: ["litoral", "sertao", "agreste"], description: "Fábrica (opcional)." },
  pacote: { type: "string", enum: Object.keys(PACOTES), description: "Pacote de custo (opcional)." },
};

const FERRAMENTAS = [
  {
    name: "listar_fabricas",
    description: "Lista as fábricas da Cervejaria Mandacaru, os pacotes de custo industrial (com a unidade de cada um) e os meses disponíveis no ERP.",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true },
  },
  {
    name: "consultar_custos",
    description: "Consulta no ERP os custos industriais orçados e realizados por fábrica e por pacote: volume e preço unitário, orçado e realizado. O custo é volume × preço. Pode filtrar por mês, fábrica e pacote.",
    inputSchema: { type: "object", properties: { ...FILTROS } },
    annotations: { readOnlyHint: true },
  },
  {
    name: "consultar_producao",
    description: "Consulta no ERP a produção orçada e realizada de cada fábrica, em hectolitros. Use para saber se um desvio de volume acompanha a produção.",
    inputSchema: { type: "object", properties: { mes: FILTROS.mes, fabrica: FILTROS.fabrica } },
    annotations: { readOnlyHint: true },
  },
  {
    name: "consultar_contratos",
    description: "Consulta os contratos de fornecimento cadastrados no ERP (fornecedor, vigência, preço contratado e observações, como reajustes e vencimentos). Use para entender um desvio de preço.",
    inputSchema: { type: "object", properties: { fabrica: FILTROS.fabrica, pacote: FILTROS.pacote } },
    annotations: { readOnlyHint: true },
  },
];

function pedidoParaApi(origem, nome, args) {
  const base = new URL(origem);
  const busca = new URLSearchParams();
  for (const k of ["mes", "fabrica", "pacote"]) if (args[k]) busca.set(k, args[k]);
  const get = (caminho) => new Request(new URL(`${caminho}${busca.toString() ? `?${busca}` : ""}`, base), { method: "GET" });
  switch (nome) {
    case "listar_fabricas": return get("/api/fabricas");
    case "consultar_custos": return get("/api/custos");
    case "consultar_producao": return get("/api/producao");
    case "consultar_contratos": return get("/api/contratos");
    default: return null;
  }
}

const VERSOES = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
const SERVIDOR = { name: "mandacaru-erp", title: "Cervejaria Mandacaru · ERP (fictício)", version: "1.0.0" };
const INSTRUCOES = "ERP fictício da Cervejaria Mandacaru, para a masterclass de Finanças e Gente do Inteli Exec. Só leitura: custos industriais, produção e contratos de fornecimento.";

async function responder(msg, origem) {
  const { id, method, params = {} } = msg;
  const ok = (result) => ({ jsonrpc: "2.0", id, result });
  const erro = (code, message) => ({ jsonrpc: "2.0", id, error: { code, message } });

  if (id === undefined || id === null) return null;
  switch (method) {
    case "initialize": {
      const pedida = params.protocolVersion;
      return ok({
        protocolVersion: VERSOES.includes(pedida) ? pedida : "2025-06-18",
        capabilities: { tools: { listChanged: false } },
        serverInfo: SERVIDOR,
        instructions: INSTRUCOES,
      });
    }
    case "ping":
      return ok({});
    case "tools/list":
      return ok({ tools: FERRAMENTAS });
    case "tools/call": {
      const pedido = pedidoParaApi(origem, params.name, params.arguments || {});
      if (!pedido) return erro(-32602, `Ferramenta desconhecida: ${params.name}`);
      const resposta = await api(pedido);
      const texto = await resposta.text();
      return ok({ content: [{ type: "text", text: texto }], isError: !resposta.ok });
    }
    default:
      return erro(-32601, `Método não suportado: ${method}`);
  }
}

async function mcp(request) {
  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        "access-control-allow-origin": "*",
        "access-control-allow-methods": "POST, GET, DELETE, OPTIONS",
        "access-control-allow-headers": "content-type, accept, mcp-session-id, mcp-protocol-version, authorization",
      },
    });
  }
  if (request.method !== "POST") return json({ erro: "Use POST com JSON-RPC (Streamable HTTP, sem sessão)." }, 405);
  let corpo;
  try {
    corpo = await request.json();
  } catch {
    return json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "JSON inválido." } }, 400);
  }
  const origem = request.url;
  if (Array.isArray(corpo)) {
    const respostas = (await Promise.all(corpo.map((m) => responder(m, origem)))).filter(Boolean);
    return respostas.length ? json(respostas) : new Response(null, { status: 202 });
  }
  const resposta = await responder(corpo, origem);
  return resposta ? json(resposta) : new Response(null, { status: 202 });
}

// ---------------------------------------------------------------- roteamento

const PAGINA_INICIAL = `Cervejaria Mandacaru · ERP (fictício)
Masterclass de Finanças e Gente · Inteli Exec

API REST (só leitura)
  GET  /api/fabricas                                fábricas, pacotes e meses disponíveis
  GET  /api/custos?mes=2026-11&fabrica=litoral      custos orçados e realizados (filtros: mes, fabrica, pacote)
  GET  /api/producao?mes=2026-11                    produção orçada e realizada, em hectolitros
  GET  /api/contratos?pacote=energia                contratos de fornecimento (filtros: fabrica, pacote)

MCP (para a IA)
  POST /mcp

Todos os nomes e valores são fictícios.
`;

export default {
  async fetch(request) {
    const { pathname } = new URL(request.url);
    if (pathname === "/mcp" || pathname === "/mcp/") return mcp(request);
    if (pathname.startsWith("/api")) return api(request);
    if (pathname === "/") return new Response(PAGINA_INICIAL, { headers: { "content-type": "text/plain; charset=utf-8" } });
    return json({ erro: "Rota não encontrada." }, 404);
  },
};
