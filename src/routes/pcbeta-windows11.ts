import type { ListItem, RouterData } from "../types.js";
import { fetchJson } from "../utils/fetchWithCache.js";
import { parseRSS } from "../utils/parseRSS.js";
import { getTime } from "../utils/getTime.js";

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36";

export const handleRoute = async (_: undefined, noCache: boolean) => {
  let listData;
  try {
    listData = await getList(noCache);
  } catch {
    listData = { fromCache: false, updateTime: new Date().toISOString(), data: [], message: "上游暂时不可用" };
  }
  const routeData: RouterData = {
    name: "pcbeta-windows11",
    title: "远景论坛",
    type: "Win11",
    link: "https://bbs.pcbeta.com/",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

const getList = async (noCache: boolean) => {
  // 远景论坛有自适应反爬验证，未通过时返回 JS 挑战页，解析失败降级为空
  const url = "https://bbs.pcbeta.com/forum.php?mod=rss&fid=563&auth=0";
  const result = await fetchJson<string>({
    url,
    noCache,
    responseType: "text",
    headers: { "User-Agent": UA },
  });
  const data: ListItem[] = [];
  if (result.data.includes("<rss")) {
    const list = await parseRSS(result.data);
    for (const v of list) {
      data.push({
        id: v.guid || v.link || data.length,
        title: v.title || "",
        desc: v.contentSnippet?.trim(),
        hot: undefined,
        timestamp: getTime(v.pubDate || 0),
        url: v.link || "",
        mobileUrl: v.link || "",
      });
    }
  }
  return { ...result, data };
};
