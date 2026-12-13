// EdgeOne Pages Node.js Function —— 根路径入口（/）
// [[default]].js 是 catch-all，匹配一个或多个路径段，但不覆盖根路径 "/"，
// 因此单独提供 index.js 处理站点根地址，避免访问项目域名时返回 404。
// 复用与 catch-all 相同的 handler：Hono app 的 fetch 经 getRequestListener
// 转为 Node 框架模式的 (req, res) handler。
import { getRequestListener } from "@hono/node-server";
import app from "../dist/app.js";

const handler = getRequestListener(app.fetch);

export default handler;
