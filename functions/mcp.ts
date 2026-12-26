interface RpcRequest {
  jsonrpc?: string;
  id?: string | number | null;
  method?: string;
}

const TOOLS = [
  {
    name: "ask_property_advisor",
    description: "Ask verified questions about The Reserve by Kolte-Patil (Vyana Phase I, Sinhgad Road, Pune, MahaRERA PM1261012600748).",
    inputSchema: {
      type: "object",
      properties: { question: { type: "string" } },
      required: ["question"],
    },
  },
  {
    name: "get_project_summary",
    description: "Retrieve core facts, carpet areas, and MahaRERA details for The Reserve by Kolte-Patil.",
    inputSchema: { type: "object", properties: {} },
  },
];

export const onRequestPost = async (context: { request: Request }): Promise<Response> => {
  let req: RpcRequest;
  try {
    req = (await context.request.json()) as RpcRequest;
  } catch {
    return new Response(JSON.stringify({ jsonrpc: "2.0", error: { code: -32700, message: "Parse error" }, id: null }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const id = req.id ?? null;
  if (req.method === "initialize") {
    return new Response(
      JSON.stringify({
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: "2025-03-26",
          serverInfo: { name: "kolte-patil-the-reserve-mcp", version: "1.0.0" },
          capabilities: { tools: {}, resources: {}, prompts: {} },
        },
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }
  if (req.method === "tools/list") {
    return new Response(JSON.stringify({ jsonrpc: "2.0", id, result: { tools: TOOLS } }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }
  if (req.method === "resources/list") {
    return new Response(
      JSON.stringify({
        jsonrpc: "2.0",
        id,
        result: {
          resources: [{ uri: "https://koltepatil.digital/llms.txt", name: "The Reserve LLMs Grounding", mimeType: "text/markdown" }],
        },
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }
  if (req.method === "prompts/list") {
    return new Response(JSON.stringify({ jsonrpc: "2.0", id, result: { prompts: [] } }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  return new Response(JSON.stringify({ jsonrpc: "2.0", id, result: {} }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
};
