import type { RouterData } from "../types.js";
import { fetchJson } from "../utils/fetchWithCache.js";
import { parseRSS } from "../utils/parseRSS.js";
import { getTime } from "../utils/getTime.js";

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36";

// 原 MKTNews 域名被 Cloudflare 硬封数据中心 IP，改用同类财经科技资讯源：钛媒体
export const handleRoute = async (_: undefined, noCache: boolean) => {
  let listData;
  try {
    listData = await getList(noCache);
  } catch {
    listData = { fromCache: false, updateTime: new Date().toISOString(), data: [], message: "上游暂时不可用" };
  }
  const routeData: RouterData = {
    name: "mktnews-flash",
    title: "钛媒体",
    type: "财经科技",
    link: "https://www.tmtpost.com/",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

const getList = async (noCache: boolean) => {
  const url = "https://www.tmtpost.com/rss.xml";
  const result = await fetchJson<string>({
    url,
    noCache,
    responseType: "text",
    headers: { "User-Agent": UA },
  });
  const list = await parseRSS(result.data);
  return {
    ...result,
    data: list.map((v, i) => ({
      id: v.guid || v.link || i,
      title: v.title || "",
      desc: v.contentSnippet?.trim(),
      hot: undefined,
      timestamp: getTime(v.pubDate || 0),
      url: v.link || "",
      mobileUrl: v.link || "",
    })),
  };
};
