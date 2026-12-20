// 定时预热：遍历所有榜单源强制抓取一遍并写入共享缓存（KV），
// 使用户访问时几乎全部命中缓存，实现秒开且零回源。
// 由 EdgeOne Cron 定时调用 /cron/refresh?secret=xxx
import type { Context } from "hono";
import { config } from "../config.js";
import { routeHandlers } from "./manifest.js";
import logger from "../utils/logger.js";

// 并发抓取的上限，避免一次性打满上游触发 WAF
const CONCURRENCY = 8;

export const refreshAll = async (c: Context) => {
  const names = Object.keys(routeHandlers);
  const results: Array<{ name: string; ok: boolean; count?: number; error?: string }> = [];

  let index = 0;
  const worker = async () => {
    while (index < names.length) {
      const name = names[index++];
      try {
        // noCache=true：清旧缓存 + 强制回源 + 写入共享缓存
        const result = await routeHandlers[name](c as never, true);
        results.push({ name, ok: true, count: result?.data?.length ?? 0 });
      } catch (error) {
        results.push({
          name,
          ok: false,
          error: error instanceof Error ? error.message.slice(0, 120) : "unknown",
        });
      }
    }
  };

  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, names.length) }, worker));

  const ok = results.filter((r) => r.ok).length;
  logger.info(`⏰ [CRON] refreshed ${ok}/${names.length} sources`);
  return {
    code: 200,
    total: names.length,
    ok,
    failed: names.length - ok,
    results,
    updateTime: new Date().toISOString(),
  };
};

// 校验密钥：配置了 CRON_SECRET 时必须匹配
export const isAuthorized = (c: Context): boolean => {
  if (!config.CRON_SECRET) return true;
  return c.req.query("secret") === config.CRON_SECRET;
};
