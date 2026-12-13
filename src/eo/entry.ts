// EdgeOne Pages / ESA Cloud Functions 专用入口
// 由 scripts/build-backend.mjs 用 esbuild bundle 成自包含的 cloud-functions/*.js
//
// EdgeOne 框架模式的 bootstrap 用 http.createServer(default_export) 启动，
// 因此默认导出必须是一个 Node (req, res) handler —— getRequestListener(app.fetch)
// 正是把 Hono 的 (request) => Response 转成该签名。
// 同时保留具名导出 onRequest，兼容按 Handler 模式识别的平台（ESA 等）。
import { getRequestListener } from "@hono/node-server";
import app from "../app.js";

// Handler 模式入口：context.request 为 Web Request，返回 Web Response
export async function onRequest(context: { request: Request; env?: Record<string, unknown> }): Promise<Response> {
  return app.fetch(context.request, context.env ?? {});
}

// 框架模式入口：Node (IncomingMessage, ServerResponse) handler
const handler = getRequestListener(app.fetch);

export default handler;
