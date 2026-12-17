import type { Express, Request, Response } from "express";
import { firm, practiceAreas, SITE_URL } from "../shared/site";

/**
 * Servidor MCP mínimo (transporte Streamable HTTP, respostas JSON, sem estado),
 * somente leitura, com os dados públicos do escritório. Descrito em
 * /.well-known/mcp/server-card.json.
 */

const PROTOCOL_VERSION = "2025-06-18";
const SERVER_INFO = { name: "msadvogados-info", title: "MS Advogados", version: "1.0.0" };

type Tool = {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  run: (args: Record<string, unknown>) => unknown;
};

const tools: Tool[] = [
  {
    name: "get_firm_info",
    description: "Retorna nome, descrição, endereço, horário e canais de contato da MS Advogados.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    run: () => ({
      name: firm.name,
      legalName: firm.legalName,
      description: firm.description,
      website: `${SITE_URL}/`,
      telephone: firm.telephone,
      email: firm.email,
      whatsapp: firm.whatsappUrl,
      address: firm.address,
      openingHours: firm.openingHoursDisplay,
      areaServed: firm.areaServed,
      sameAs: firm.sameAs,
    }),
  },
  {
    name: "list_practice_areas",
    description: "Lista as áreas de atuação do escritório com uma descrição curta de cada uma.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    run: () => practiceAreas,
  },
  {
    name: "get_contact_options",
    description:
      "Retorna os canais de contato e, se informados, monta um link de WhatsApp com mensagem pré-preenchida para o usuário agendar uma consulta. Não envia nada: o usuário precisa abrir o link.",
    inputSchema: {
      type: "object",
      properties: {
        nome: { type: "string", description: "Nome de quem quer ser atendido" },
        assunto: { type: "string", description: "Resumo do caso ou área de interesse" },
      },
      additionalProperties: false,
    },
    run: (args) => {
      const lines = ["Olá, MS Advogados. Gostaria de agendar uma consulta."];
      if (typeof args.nome === "string" && args.nome) lines.push(`Nome: ${args.nome}`);
      if (typeof args.assunto === "string" && args.assunto) lines.push(`Assunto: ${args.assunto}`);
      return {
        telephone: firm.telephone,
        email: `mailto:${firm.email}`,
        whatsappLink: `${firm.whatsappUrl}?text=${encodeURIComponent(lines.join("\n"))}`,
        openingHours: firm.openingHoursDisplay,
        contactPage: `${SITE_URL}/contato/`,
      };
    },
  },
];

type JsonRpcRequest = { jsonrpc?: string; id?: string | number | null; method?: string; params?: Record<string, unknown> };

export function handleRpc(message: JsonRpcRequest) {
  const { id, method, params } = message;
  if (id === undefined || id === null) return null; // notificação: sem resposta
  const ok = (result: unknown) => ({ jsonrpc: "2.0", id, result });
  const fail = (code: number, msg: string) => ({ jsonrpc: "2.0", id, error: { code, message: msg } });

  switch (method) {
    case "initialize":
      return ok({
        protocolVersion: PROTOCOL_VERSION,
        capabilities: { tools: { listChanged: false } },
        serverInfo: SERVER_INFO,
        instructions: "Dados públicos e somente leitura da MS Advogados. Não é consultoria jurídica.",
      });
    case "ping":
      return ok({});
    case "tools/list":
      return ok({
        tools: tools.map(({ name, description, inputSchema }) => ({
          name,
          description,
          inputSchema,
          annotations: { readOnlyHint: true, openWorldHint: false },
        })),
      });
    case "tools/call": {
      const tool = tools.find((t) => t.name === params?.name);
      if (!tool) return fail(-32602, `Ferramenta desconhecida: ${String(params?.name)}`);
      const data = tool.run((params?.arguments as Record<string, unknown>) ?? {});
      return ok({ content: [{ type: "text", text: JSON.stringify(data, null, 2) }], structuredContent: { result: data } });
    }
    default:
      return fail(-32601, `Método não suportado: ${String(method)}`);
  }
}

export function registerMcpRoutes(app: Express) {
  app.post("/mcp", (req: Request, res: Response) => {
    const body = req.body;
    if (!body || typeof body !== "object") {
      res.status(400).json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } });
      return;
    }
    const responses = (Array.isArray(body) ? body : [body]).map(handleRpc).filter((r) => r !== null);
    if (responses.length === 0) {
      res.status(202).end();
      return;
    }
    res.json(Array.isArray(body) ? responses : responses[0]);
  });
  app.get("/mcp", (_req, res) => {
    res.status(405).set("Allow", "POST").json({ error: "Use POST com JSON-RPC (MCP Streamable HTTP)." });
  });
}
