// EdgeOne Pages Node.js Function 入口（catch-all）
// 构建流程：平台先执行 build command（tsc）生成 dist/，再由 esbuild 从本文件打包，
// 因此这里引用编译后的 dist/app.js；app.tsx 在 SERVERLESS 模式下会跳过本地静态文件服务。
import app from "../dist/app.js";

// Handler 模式：context.request 为标准 Request，app.fetch 返回标准 Response。
// 第二个参数透传平台环境变量，供 c.env 使用。
export default function onRequest(context) {
  return app.fetch(context.request, context.env ?? {});
}
