// EdgeOne Pages Node Function —— catch-all 入口（Handler 模式）
// 构建流程：平台先执行 build command（tsc）生成 dist/，再由 esbuild 从本文件打包。
//
// 关键：EdgeOne 通过「具名导出 onRequest / onRequestGet」识别为 Handler 模式。
//   - 用 export default function onRequest(){} → 被误判为框架模式 → stdin_default is not defined
//   - 用 export default <表达式>            → 不像框架实例 → 路由不注册 → 404
//   - 用 export async function onRequest(){} → 正确识别为 Handler 模式（本文件写法）
// context.request 是标准 Web Request，app.fetch 返回标准 Response。
import app from "../dist/app.js";

export async function onRequest(context) {
  return app.fetch(context.request, context.env ?? {});
}
