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

// Freebuf 官方 RSS。必须带浏览器 UA，否则被 WAF 拦成空列表
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36";

const getList = async (noCache: boolean) => {
  const result = await fetchJson<string>({
    url: "https://www.freebuf.com/feed",
    responseType: "text",
    noCache,
    ttl: 600,
    headers: { "User-Agent": UA, Accept: "application/rss+xml,application/xml,text/xml,*/*" },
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
