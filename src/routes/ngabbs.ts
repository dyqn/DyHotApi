import type { RouterData } from "../types.js";
import { config } from "../config.js";
import { getCache, setCache, delCache } from "../utils/cache.js";
import logger from "../utils/logger.js";
import { getTime } from "../utils/getTime.js";

export const handleRoute = async (_: undefined, noCache: boolean) => {
  const listData = await getList(noCache);
  const routeData: RouterData = {
    name: "ngabbs",
    title: "NGA",
    type: "论坛热帖",
    description: "精英玩家俱乐部",
    link: "https://ngabbs.com/",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

interface NgaItem {
  tid: string;
  subject: string;
  author: string;
  replies: number;
  postdate: string;
  tpcurl: string;
}

interface NgaResponse {
  code: number;
  result: NgaItem[][];
}

const REQUEST_URL = "https://ngabbs.com/nuke.php?__lib=load_topic&__act=load_topic_reply_ladder2&opt=1&all=1";

// NGA 接口对 axios 在 Node 下发送的默认头返回 400（同为表单 POST，Node 原生 fetch 正常）。
// 这里改用 fetch 并保留与原 post() 一致的缓存逻辑。
const fetchNga = async (noCache: boolean): Promise<{ fromCache: boolean; updateTime: string; data: NgaResponse }> => {
  if (noCache) await delCache(REQUEST_URL);
  else {
    const cached = await getCache(REQUEST_URL);
    if (cached) {
      return { fromCache: true, updateTime: cached.updateTime, data: cached.data as NgaResponse };
    }
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), config.REQUEST_TIMEOUT);
  let response: globalThis.Response;
  try {
    response = await fetch(REQUEST_URL, {
      method: "POST",
      headers: {
        Accept: "*/*",
        Referer: "https://ngabbs.com/",
        "Content-Type": "application/x-www-form-urlencoded",
        "User-Agent": "Apifox/1.0.0 (https://apifox.com)",
        "X-User-Agent": "NGA_skull/7.3.1(iPhone13,2;iOS 17.2.1)",
      },
      body: "__output=14",
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timeout);
  }

  if (!response.ok) {
    throw new Error(`NGA request failed with status ${response.status}`);
  }
  const data = (await response.json()) as NgaResponse;
  const updateTime = new Date().toISOString();
  if (!noCache) await setCache(REQUEST_URL, { data, updateTime });
  logger.info(`✅ [${response.status}] NGA request was successful`);
  return { fromCache: false, updateTime, data };
};

const getList = async (noCache: boolean) => {
  const result = await fetchNga(noCache);
  const raw = result.data?.result?.[0];
  // 上游结构异常时返回空列表，避免整个函数抛错导致 502
  const list = Array.isArray(raw) ? raw : [];
  return {
    ...result,
    data: list.map((v) => ({
      id: v.tid,
      title: v.subject,
      author: v.author,
      hot: v.replies,
      timestamp: getTime(v.postdate),
      url: `https://bbs.nga.cn${v.tpcurl}`,
      mobileUrl: `https://bbs.nga.cn${v.tpcurl}`,
    })),
  };
};
