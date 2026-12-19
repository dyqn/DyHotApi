import { config } from "../config.js";
import { getCache, setCache, delCache } from "./cache.js";
import logger from "./logger.js";

interface FetchJsonOptions {
  url: string;
  method?: "GET" | "POST";
  headers?: Record<string, string>;
  body?: string;
  noCache: boolean;
  ttl?: number;
  responseType?: "json" | "text";
  timeout?: number;
  // 实际请求前动态生成请求头（如雪球需先取 cookie），缓存命中时不会调用
  resolveHeaders?: () => Record<string, string> | Promise<Record<string, string>>;
}

// 官方榜单接口对 axios 的请求指纹可能返回 400，统一用 Node 原生 fetch。
// 缓存复用项目现有工具，行为与 utils/getData.ts 保持一致。
export const fetchJson = async <T>(
  options: FetchJsonOptions,
): Promise<{ fromCache: boolean; updateTime: string; data: T }> => {
  const {
    url,
    method = "GET",
    headers,
    body,
    noCache,
    ttl = 600,
    responseType = "json",
    timeout = config.REQUEST_TIMEOUT,
    resolveHeaders,
  } = options;

  if (noCache) await delCache(url);
  else {
    const cached = await getCache(url);
    if (cached) {
      return { fromCache: true, updateTime: cached.updateTime, data: cached.data as T };
    }
  }

  // 官方源偶发网络抖动，失败后重试一次
  for (let attempt = 1; attempt <= 2; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeout);
    try {
      logger.info(`🌐 [${method}] ${url}`);
      const dynamicHeaders = resolveHeaders ? await resolveHeaders() : {};
      const response = await fetch(url, {
        method,
        headers: { ...headers, ...dynamicHeaders },
        body,
        signal: controller.signal,
      });
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      const data = (responseType === "text" ? await response.text() : await response.json()) as T;
      const updateTime = new Date().toISOString();
      await setCache(url, { data, updateTime }, ttl);
      logger.info(`✅ [${response.status}] ${url} request was successful`);
      return { fromCache: false, updateTime, data };
    } catch (error) {
      if (attempt === 2) throw error;
      logger.info(`🔄 retry ${url}`);
    } finally {
      clearTimeout(timer);
    }
  }
  throw new Error(`Request failed: ${url}`);
};
