import type { RouterData } from "../types.js";
import { fetchJson } from "../utils/fetchWithCache.js";
import { parseRSS } from "../utils/parseRSS.js";

export const handleRoute = async (_: undefined, noCache: boolean) => {
  let listData;
  try {
    listData = await getList(noCache);
  } catch {
    // Freebuf RSS 偶发被 WAF 拦截，降级为空列表避免整条路由 502
    listData = { fromCache: false, updateTime: new Date().toISOString(), data: [], message: "上游暂时不可用" };
  }
  const routeData: RouterData = {
    name: "freebuf",
    title: "Freebuf",
    type: "安全资讯",
    description: "网络安全行业资讯",
    link: "https://www.freebuf.com",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

// Freebuf 官方 RSS，被 WAF 拦截时返回空列表
const getList = async (noCache: boolean) => {
  const result = await fetchJson<string>({
    url: "https://www.freebuf.com/feed",
    responseType: "text",
    noCache,
    ttl: 600,
  });
  const items = await parseRSS(result.data);

  return {
    ...result,
    data: items.map((item, index) => {
      const url = item.link || "https://www.freebuf.com";
      const timestamp = item.pubDate ? new Date(item.pubDate).getTime() : NaN;
      return {
        id: item.guid || item.link || `freebuf-${index}`,
        title: item.title || "",
        desc: item.contentSnippet || item.content,
        hot: undefined,
        timestamp: Number.isNaN(timestamp) ? undefined : timestamp,
        url,
        mobileUrl: url,
      };
    }),
  };
};
