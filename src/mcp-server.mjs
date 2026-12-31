import { createInterface } from "node:readline";
import { executarComToken } from "./lib/nucleo.js";
// Servidor MCP em stdio, fechado por padrao: token por ambiente,
// expressao aritmetica em lista permitida, sem rede e sem arquivos.
const tokenEsperado = process.env.INTERPRETADOR_TOKEN || "";
export function tratarMensagem(msg) {
  if (!msg || msg.jsonrpc !== "2.0") return { jsonrpc: "2.0", id: msg?.id ?? null, error: { code: -32600, message: "jsonrpc invalido" } };
  if (msg.method === "tools/list") return { jsonrpc: "2.0", id: msg.id, result: { tools: [{ name: "executar_expressao_segura", description: "Avalia expressao aritmetica com token, sem rede e sem arquivos", inputSchema: { type: "object", properties: { expressao: { type: "string" }, token: { type: "string" } }, required: ["expressao", "token"] } }] } };
  if (msg.method === "tools/call") {
    const args = msg.params?.arguments || {};
    const r = executarComToken(args.expressao, args.token, tokenEsperado);
    return { jsonrpc: "2.0", id: msg.id, result: { content: [{ type: "text", text: JSON.stringify(r) }], isError: !r.executado } };
  }
  return { jsonrpc: "2.0", id: msg.id, error: { code: -32601, message: "metodo nao suportado" } };
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const rl = createInterface({ input: process.stdin });
  rl.on("line", (linha) => { try { process.stdout.write(JSON.stringify(tratarMensagem(JSON.parse(linha))) + "\n"); } catch { process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "json invalido" } }) + "\n"); } });
}
