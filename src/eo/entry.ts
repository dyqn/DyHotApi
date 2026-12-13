// EdgeOne Pages / ESA Cloud Functions 专用入口
// 由 scripts/build-backend.mjs 用 esbuild bundle 成自包含的 cloud-functions/*.js
//
// 关键：EdgeOne 的 bootstrap 用 http.createServer(stdin_default) 启动，
// 其中 stdin_default 是 esbuild 以 stdin 模式打包时给「字面 export default <表达式>」
// 自动生成的变量名。因此最终 bundle 必须包含字面的 `export default <标识符>`，
// 而不是 `export { x as default }` 别名形式（后者不会产生 stdin_default）。
// 这里只做具名导出，字面的 default 导出由构建脚本的 footer 注入。
import { getRequestListener } from "@hono/node-server";
import app from "../app.js";

// Handler 模式入口：context.request 为 Web Request，返回 Web Response（ESA 等平台用）
export async function onRequest(context: { request: Request; env?: Record<string, unknown> }): Promise<Response> {
  return app.fetch(context.request, context.env ?? {});
}

// 框架模式入口：Node (IncomingMessage, ServerResponse) handler
// 具名导出保持稳定，构建脚本 footer 注入 `export default eoHandler`（字面形式）
export const eoHandler = getRequestListener(app.fetch);
