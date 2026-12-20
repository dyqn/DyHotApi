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
    name: "aihot",
    title: "AIHOT",
    type: "AI 热点",
    link: "https://aihot.news/",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

const getList = async (noCache: boolean) => {
  const url = "https://aihot.news/feed/all.xml?aihot_actor=8d0ffb92-7f76-45e4-9d1b-8341f0eabf6c";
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
