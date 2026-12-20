import { config } from "../config.js";
import { stringify, parse } from "flatted";
import logger from "./logger.js";
import NodeCache from "node-cache";
import Redis from "ioredis";
import { getRequestEnv } from "./requestContext.js";

// EdgeOne KV 的最小接口（平台注入的绑定对象）
interface KVBinding {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
  delete(key: string): Promise<void>;
}

// 从当前请求上下文里取 KV 绑定；未绑定或未开启时返回 undefined
const getKV = (): KVBinding | undefined => {
  if (!config.USE_KV) return undefined;
  const binding = getRequestEnv()[config.KV_BINDING] as KVBinding | undefined;
  if (binding && typeof binding.get === "function" && typeof binding.put === "function") {
    return binding;
  }
  return undefined;
};

interface CacheData {
  updateTime: string;
  data: unknown;
}

// init NodeCache
const cache = new NodeCache({
  // 缓存过期时间（ 秒 ）
  stdTTL: config.CACHE_TTL,
  // 定期检查过期缓存（ 秒 ）
  checkperiod: 600,
  // 克隆变量
  useClones: false,
  // 最大键值对
  maxKeys: 100,
});

// init Redis client
const redis = new Redis({
  host: config.REDIS_HOST,
  port: config.REDIS_PORT,
  password: config.REDIS_PASSWORD,
  db: config.REDIS_DB,
  maxRetriesPerRequest: 5,
  // 重试策略：最小延迟 50ms，最大延迟 2s
  retryStrategy: (times) => Math.min(times * 50, 2000),
  // 仅在第一次建立连接
  lazyConnect: true,
});

// Redis 是否可用
let isRedisAvailable: boolean = false;
let isRedisTried: boolean = false;

// Redis 连接状态
const ensureRedisConnection = async () => {
  // Serverless 下使用 KV 共享缓存，跳过本地 Redis 连接尝试
  if (config.SERVERLESS) return;
  if (isRedisTried) return;
  try {
    if (redis.status !== "ready" && redis.status !== "connecting") await redis.connect();
    isRedisAvailable = true;
    isRedisTried = true;
    logger.info("📦 [Redis] connected successfully.");
  } catch (error) {
    isRedisAvailable = false;
    isRedisTried = true;
    logger.error(
      `📦 [Redis] connection failed: ${error instanceof Error ? error.message : "Unknown error"}`,
    );
  }
};

// Redis 事件监听
redis.on("error", (err) => {
  if (!isRedisTried) {
    isRedisAvailable = false;
    isRedisTried = true;
    logger.error(
      `📦 [Redis] connection failed: ${err instanceof Error ? err.message : "Unknown error"}`,
    );
  }
});

// NodeCache 事件监听
cache.on("expired", (key) => {
  logger.info(`⏳ [NodeCache] Key "${key}" has expired.`);
});

cache.on("del", (key) => {
  logger.info(`🗑️ [NodeCache] Key "${key}" has been deleted.`);
});

/**
 * 从缓存中获取数据
 * @param key 缓存键
 * @returns 缓存数据
 */
export const getCache = async (key: string): Promise<CacheData | undefined> => {
  // EdgeOne KV：跨实例共享，命中即返回，避免冷启动全量回源
  const kv = getKV();
  if (kv) {
    try {
      const raw = await kv.get(key);
      if (raw) return parse(raw) as CacheData;
    } catch (error) {
      logger.error(
        `📦 [KV] get error: ${error instanceof Error ? error.message : "Unknown error"}`,
      );
    }
  }
  await ensureRedisConnection();
  if (isRedisAvailable) {
    try {
      const redisResult = await redis.get(key);
      if (redisResult) return parse(redisResult);
    } catch (error) {
      logger.error(
        `📦 [Redis] get error: ${error instanceof Error ? error.message : "Unknown error"}`,
      );
    }
  }
  return cache.get(key);
};

/**
 * 将数据写入缓存
 * @param key 缓存键
 * @param value 缓存值
 * @param ttl 缓存过期时间（ 秒 ）
 * @returns 是否写入成功
 */
export const setCache = async (
  key: string,
  value: CacheData,
  ttl: number = config.CACHE_TTL,
): Promise<boolean> => {
  // EdgeOne KV：跨实例共享，设置 TTL 自动过期
  const kv = getKV();
  if (kv && !Buffer.isBuffer(value?.data)) {
    try {
      await kv.put(key, stringify(value), { expirationTtl: ttl });
      logger.info(`💾 [KV] ${key} has been cached`);
    } catch (error) {
      logger.error(
        `📦 [KV] set error: ${error instanceof Error ? error.message : "Unknown error"}`,
      );
    }
  }
  // 尝试写入 Redis
  if (isRedisAvailable && !Buffer.isBuffer(value?.data)) {
    try {
      await redis.set(key, stringify(value), "EX", ttl);
      if (logger) logger.info(`💾 [REDIS] ${key} has been cached`);
    } catch (error) {
      logger.error(
        `📦 [Redis] set error: ${error instanceof Error ? error.message : "Unknown error"}`,
      );
    }
  }
  const success = cache.set(key, value, ttl);
  if (logger) logger.info(`💾 [NodeCache] ${key} has been cached`);
  return success;
};

/**
 * 从缓存中删除数据
 * @param key 缓存键
 * @returns 是否删除成功
 */
export const delCache = async (key: string): Promise<boolean> => {
  const kv = getKV();
  if (kv) {
    try {
      await kv.delete(key);
      logger.info(`🗑️ [KV] ${key} has been deleted`);
    } catch (error) {
      logger.error(
        `📦 [KV] delete error: ${error instanceof Error ? error.message : "Unknown error"}`,
      );
    }
  }
  let redisSuccess = true;
  try {
    await redis.del(key);
    logger.info(`🗑️ [REDIS] ${key} has been deleted from Redis`);
  } catch (error) {
    redisSuccess = false;
    logger.error(
      `📦 [Redis] del error: ${error instanceof Error ? error.message : "Unknown error"}`,
    );
  }
  // 尝试删除 NodeCache
  const nodeCacheSuccess = cache.del(key) > 0;
  if (logger) logger.info(`🗑️ [CACHE] ${key} has been deleted from NodeCache`);
  return redisSuccess && nodeCacheSuccess;
};
