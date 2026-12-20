import type { ListItem, RouterData } from "../types.js";
import { fetchJson } from "../utils/fetchWithCache.js";
import { parseRSS } from "../utils/parseRSS.js";

export const handleRoute = async (_: undefined, noCache: boolean) => {
  let listData;
  try {
    listData = await getList(noCache);
  } catch {
    // Product Hunt 官网 HTML 有 Cloudflare 防护，Atom feed 偶发也会失败，降级为空列表
    listData = { fromCache: false, updateTime: new Date().toISOString(), data: [], message: "上游暂时不可用" };
  }
  const routeData: RouterData = {
    name: "producthunt",
    title: "Product Hunt",
    type: "Today",
    description: "The best new products, every day",
    link: "https://www.producthunt.com/",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

// 官方 Atom feed：HTML 首页被 Cloudflare 拦截（403），feed 可稳定访问
const getList = async (noCache: boolean) => {
  const result = await fetchJson<string>({
    url: "https://www.producthunt.com/feed",
    responseType: "text",
    noCache,
    ttl: 600,
  });
  const items = await parseRSS(result.data);

  const data: ListItem[] = items.map((item, index) => {
    const url = item.link || "https://www.producthunt.com/";
    const timestamp = item.pubDate ? new Date(item.pubDate).getTime() : NaN;
    return {
      id: item.guid || item.link || `producthunt-${index}`,
      title: item.title || "",
      desc: item.contentSnippet,
      hot: undefined,
      timestamp: Number.isNaN(timestamp) ? undefined : timestamp,
      url,
      mobileUrl: url,
    };
  });

  return { ...result, data };
};
