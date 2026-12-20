import type { RouterData } from "../types.js";
import { fetchJson } from "../utils/fetchWithCache.js";
import { parseRSS } from "../utils/parseRSS.js";
import { getTime } from "../utils/getTime.js";

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36";

// 原法布财经对大陆/数据中心 IP 封锁，改用同类 AI 科技资讯源：量子位
export const handleRoute = async (_: undefined, noCache: boolean) => {
  let listData;
  try {
    listData = await getList(noCache);
  } catch {
    listData = { fromCache: false, updateTime: new Date().toISOString(), data: [], message: "上游暂时不可用" };
  }
  const routeData: RouterData = {
    name: "fastbull-express",
    title: "量子位",
    type: "AI 资讯",
    link: "https://www.qbitai.com/",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

const getList = async (noCache: boolean) => {
  const url = "https://www.qbitai.com/feed";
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
