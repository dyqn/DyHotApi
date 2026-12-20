import type { RouterData } from "../types.js";
import { fetchJson } from "../utils/fetchWithCache.js";
import { parseRSS } from "../utils/parseRSS.js";
import { getTime } from "../utils/getTime.js";

export const handleRoute = async (_: undefined, noCache: boolean) => {
  let listData;
  try {
    listData = await getList(noCache);
  } catch {
    listData = { fromCache: false, updateTime: new Date().toISOString(), data: [], message: "上游暂时不可用" };
  }
  const routeData: RouterData = {
    name: "solidot",
    title: "Solidot",
    type: "科技资讯",
    link: "https://www.solidot.org/",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

const getList = async (noCache: boolean) => {
  const url = "https://www.solidot.org/index.rss";
  const result = await fetchJson<string>({ url, noCache, responseType: "text" });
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
