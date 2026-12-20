import dotenv from "dotenv";

// 环境变量
dotenv.config();

export type Config = {
  PORT: number;
  DISALLOW_ROBOT: boolean;
  CACHE_TTL: number;
  REQUEST_TIMEOUT: number;
  ALLOWED_DOMAIN: string;
  ALLOWED_HOST: string;
  USE_LOG_FILE: boolean;
  RSS_MODE: boolean;
  REDIS_HOST: string;
  REDIS_PORT: number;
  REDIS_PASSWORD: string;
  REDIS_DB: number;
  ZHIHU_COOKIE: string;
  FILTER_WEIBO_ADVERTISEMENT: boolean;
  SERVERLESS: boolean;
  KV_BINDING: string;
  USE_KV: boolean;
  CRON_SECRET: string;
};

// 验证并提取环境变量
const getEnvVariable = (key: string): string | undefined => {
  const value = process.env[key];
  if (value === undefined) return undefined;
  return value;
};

// 将环境变量转换为数值
const getNumericEnvVariable = (key: string, defaultValue: number): number => {
  const value = getEnvVariable(key) ?? String(defaultValue);
  const parsedValue = parseInt(value, 10);
  if (isNaN(parsedValue)) return defaultValue;
  return parsedValue;
};

// 将环境变量转换为布尔值
const getBooleanEnvVariable = (key: string, defaultValue: boolean): boolean => {
  const value = getEnvVariable(key) ?? String(defaultValue);
  return value.toLowerCase() === "true";
};

// 创建配置对象
export const config: Config = {
  PORT: getNumericEnvVariable("PORT", 6688),
  DISALLOW_ROBOT: getBooleanEnvVariable("DISALLOW_ROBOT", true),
  CACHE_TTL: getNumericEnvVariable("CACHE_TTL", 3600),
  REQUEST_TIMEOUT: getNumericEnvVariable("REQUEST_TIMEOUT", 6000),
  ALLOWED_DOMAIN: getEnvVariable("ALLOWED_DOMAIN") || "https://hot.dyqn.com",
  ALLOWED_HOST: getEnvVariable("ALLOWED_HOST") || "dyqn.com",
  USE_LOG_FILE: getBooleanEnvVariable("USE_LOG_FILE", true),
  RSS_MODE: getBooleanEnvVariable("RSS_MODE", false),
  REDIS_HOST: getEnvVariable("REDIS_HOST") || "127.0.0.1",
  REDIS_PORT: getNumericEnvVariable("REDIS_PORT", 6379),
  REDIS_PASSWORD: getEnvVariable("REDIS_PASSWORD") || "",
  REDIS_DB:  getNumericEnvVariable("REDIS_DB", 0),
  ZHIHU_COOKIE: getEnvVariable("ZHIHU_COOKIE") || "",
  FILTER_WEIBO_ADVERTISEMENT: getBooleanEnvVariable("FILTER_WEIBO_ADVERTISEMENT", false),
  // Serverless 模式（EdgeOne / ESA 等）：关闭文件日志、跳过本地静态文件服务
  SERVERLESS: getBooleanEnvVariable("SERVERLESS", false),
  // EdgeOne KV 绑定名（在平台控制台把 KV 命名空间绑定为该变量名）
  KV_BINDING: getEnvVariable("KV_BINDING") || "HOT_CACHE",
  // 是否使用 EdgeOne KV 作为共享缓存（本地/未绑定时保持关闭）
  USE_KV: getBooleanEnvVariable("USE_KV", false),
  // 定时预热接口的密钥（通过 ?secret= 传入；留空则不校验）
  CRON_SECRET: getEnvVariable("CRON_SECRET") || "",
};
