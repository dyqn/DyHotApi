import type { RouterData } from "../types.js";
import { fetchJson } from "../utils/fetchWithCache.js";
import { load } from "cheerio";

export const handleRoute = async (_: undefined, noCache: boolean) => {
  let listData;
  try {
    listData = await getList(noCache);
  } catch {
    // 虫部落偶发返回 WAF 页或不可达，降级为空列表避免整体 502
    listData = { fromCache: false, updateTime: new Date().toISOString(), data: [], message: "上游暂时不可用" };
  }
  const routeData: RouterData = {
    name: "chongbuluo",
    title: "虫部落",
    type: "热门",
    link: "https://www.chongbuluo.com/",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

// 虫部落官方论坛热门页，cheerio 解析热帖列表
const getList = async (noCache: boolean) => {
  const baseUrl = "https://www.chongbuluo.com/";
  const result = await fetchJson<string>({
    url: `${baseUrl}forum.php?mod=guide&view=hot`,
    responseType: "text",
    noCache,
    ttl: 600,
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36",
    },
  });
  const $ = load(result.data);
  const data: {
    id: string;
    title: string;
    hot: undefined;
    timestamp: undefined;
    url: string;
    mobileUrl: string;
  }[] = [];
  $(".bmw table tr").each((_, el) => {
    const title = $(el).find(".common .xst").text().trim();
    const href = $(el).find(".common a").attr("href");
    if (!title || !href) return;
    const url = href.startsWith("http") ? href : `${baseUrl}${href.replace(/^\.\//, "")}`;
    data.push({ id: url, title, hot: undefined, timestamp: undefined, url, mobileUrl: url });
  });
  return { ...result, data };
};
