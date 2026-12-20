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
    name: "chongbuluo-latest",
    title: "虫部落",
    type: "最新",
    link: "https://www.chongbuluo.com/",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

const getList = async (noCache: boolean) => {
  const url = "https://www.chongbuluo.com/forum.php?mod=rss&view=newthread";
  const result = await fetchJson<string>({ url, noCache, responseType: "text" });
  const list = await parseRSS(result.data);
  const data = list.map((v, i) => ({
    id: v.guid || v.link || i,
    title: v.title || "",
    desc: v.contentSnippet?.trim(),
    hot: undefined,
    timestamp: getTime(v.pubDate || 0),
    url: v.link || "",
    mobileUrl: v.link || "",
  }));
  return { ...result, data };
};
