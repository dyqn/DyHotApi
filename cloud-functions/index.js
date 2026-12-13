// EdgeOne Pages Node Function —— 根路径入口（Handler 模式）
// [[default]].js 是 catch-all，匹配一个或多个路径段，但不覆盖根路径 "/"，
// 因此单独提供 index.js 处理站点根地址，避免访问项目域名时返回 404。
// 与 catch-all 一样使用具名导出 onRequest 走 Handler 模式。
import app from "../dist/app.js";

export async function onRequest(context) {
  return app.fetch(context.request, context.env ?? {});
}
