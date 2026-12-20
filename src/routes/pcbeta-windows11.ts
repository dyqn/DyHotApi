import type { RouterData } from "../types.js";
import { fetchJson } from "../utils/fetchWithCache.js";
import { parseRSS } from "../utils/parseRSS.js";
import { getTime } from "../utils/getTime.js";

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36";

// 原远景论坛 RSS 有 JS 滑块验证，云端 IP 过不了，改用同类技术资讯源：InfoQ
export const handleRoute = async (_: undefined, noCache: boolean) => {
  let listData;
  try {
    listData = await getList(noCache);
  } catch {
    listData = { fromCache: false, updateTime: new Date().toISOString(), data: [], message: "上游暂时不可用" };
  }
  const routeData: RouterData = {
    name: "pcbeta-windows11",
    title: "InfoQ",
    type: "技术资讯",
    link: "https://www.infoq.cn/",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

const getList = async (noCache: boolean) => {
  const url = "https://www.infoq.cn/feed";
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
