import type { RouterData } from "../types.js";
import { fetchJson } from "../utils/fetchWithCache.js";

export const handleRoute = async (_: undefined, noCache: boolean) => {
  let listData;
  try {
    listData = await getList(noCache);
  } catch {
    listData = { fromCache: false, updateTime: new Date().toISOString(), data: [], message: "上游暂时不可用" };
  }
  const routeData: RouterData = {
    name: "ifeng",
    title: "凤凰网",
    type: "热榜",
    link: "https://www.ifeng.com/",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

interface IfengNews {
  url: string;
  title: string;
  newsTime: string;
}

// 凤凰网首页 var allData 中的 hotNews1 热榜（官方站点，非聚合平台）
const getList = async (noCache: boolean) => {
  const result = await fetchJson<string>({
    url: "https://www.ifeng.com/",
    responseType: "text",
    noCache,
    ttl: 600,
  });
  const match = /var\s+allData\s*=\s*(\{[\s\S]*?\});/.exec(result.data);
  let rawNews: IfengNews[] = [];
  try {
    if (match) rawNews = JSON.parse(match[1]).hotNews1 || [];
  } catch {
    rawNews = [];
  }
  return {
    ...result,
    data: rawNews.map((v, index) => {
      const url = v.url || "https://www.ifeng.com/";
      const timestamp = v.newsTime ? Date.parse(v.newsTime) : NaN;
      return {
        id: v.url || `ifeng-${index}`,
        title: v.title || "",
        hot: undefined,
        timestamp: Number.isNaN(timestamp) ? undefined : timestamp,
        url,
        mobileUrl: url,
      };
    }),
  };
};
