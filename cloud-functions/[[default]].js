// EdgeOne Pages Node.js Function 入口（catch-all，框架模式）
// 构建流程：平台先执行 build command（tsc）生成 dist/，再由 esbuild 从本文件打包。
//
// 关键：EdgeOne 以「框架模式」运行 [[default]].js —— 它启动一个 Node HTTP Server，
// 并把本文件的「默认导出」当作 (req, res) handler 调用（打包产物中的 stdin_default）。
// 因此默认导出必须是一个表达式（getRequestListener(...)），不能写成
// `export default function onRequest(){}` 函数声明 —— 后者经 esbuild 打包后
// 不会生成 stdin_default 变量，运行时会报 "stdin_default is not defined"。
//
// Hono 的 app.fetch 是 Web 标准 (request) => Response，
// getRequestListener 将其转换为 Node 的 (incoming, outgoing) handler。
import { getRequestListener } from "@hono/node-server";
import app from "../dist/app.js";

export default getRequestListener(app.fetch);
