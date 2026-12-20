// 在每次请求的异步上下文里保存 EdgeOne 传入的 env（含 KV 绑定），
// 让缓存层 cache.ts 无需改动各路由签名即可拿到当前请求的 KV。
// 基于 Node 内置 AsyncLocalStorage，Node 20 运行时原生支持。
import { AsyncLocalStorage } from "node:async_hooks";

export interface EdgeEnv {
  [key: string]: unknown;
}

const storage = new AsyncLocalStorage<EdgeEnv>();

export const runWithEnv = <T>(env: EdgeEnv, fn: () => T): T => storage.run(env, fn);

export const getRequestEnv = (): EdgeEnv => storage.getStore() ?? {};
