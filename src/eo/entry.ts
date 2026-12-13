// EdgeOne Pages / ESA Cloud Functions 专用入口
// 由 scripts/build-backend.mjs 用 esbuild bundle 成自包含的 cloud-functions/*.js
//
// EdgeOne 框架模式的 bootstrap 有两个硬性要求：
//   1) 入口最终 bundle 必须含「字面 export default <标识符>」——esbuild 以 stdin
//      模式打包时会为它生成 stdin_default 变量，bootstrap 硬编码调用该变量。
//      别名导出 (export { x as default }) 不产生 stdin_default → 502。
//   2) default 导出必须是「框架实例」(带 .fetch 方法，如 Hono app)，bootstrap
//      调用 default.fetch(request, env) 处理请求。若导出裸 (req,res) 函数会因
//      缺少 .fetch 而报 "app.fetch is not a function"。
//
// 因此：这里具名导出 Hono app（esbuild 保留具名，不会被重命名），
// 字面 default 导出由构建脚本 footer 注入 `export default edgeApp`。
import app from "../app.js";

// Handler 模式入口（ESA 等平台）：context.request → app.fetch
export async function onRequest(context: { request: Request; env?: Record<string, unknown> }): Promise<Response> {
  return app.fetch(context.request, context.env ?? {});
}

// Hono 框架实例本身——footer 注入字面 `export default edgeApp` 指向它。
// EdgeOne 框架模式 bootstrap 调用 edgeApp.fetch(request, env) 处理请求。
export const edgeApp = app;
