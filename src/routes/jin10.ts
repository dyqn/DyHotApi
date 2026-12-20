import type { RouterData } from "../types.js";
import { fetchJson } from "../utils/fetchWithCache.js";
import { getTime } from "../utils/getTime.js";

interface Jin10Item {
  id: string;
  time: string;
  data: {
    title?: string;
    content?: string;
  };
  important: number;
  channel?: number[];
}

export const handleRoute = async (_: undefined, noCache: boolean) => {
  let listData;
  try {
    listData = await getList(noCache);
  } catch {
    listData = { fromCache: false, updateTime: new Date().toISOString(), data: [], message: "上游暂时不可用" };
  }
  const routeData: RouterData = {
    name: "jin10",
    title: "金十数据",
    type: "快讯",
    link: "https://www.jin10.com/",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

const getList = async (noCache: boolean) => {
  const url = `https://www.jin10.com/flash_newest.js?t=${Date.now()}`;
  const result = await fetchJson<string>({ url, noCache, responseType: "text" });
  const jsonStr = result.data
    .replace(/^var\s+newest\s*=\s*/, "")
    .replace(/;*$/, "")
    .trim();
  const items: Jin10Item[] = JSON.parse(jsonStr);
  const data = items
    .filter((k) => (k.data.title || k.data.content) && !k.channel?.includes(5))
    .map((k) => {
      const text = (k.data.title || k.data.content || "").replace(/<\/?b>/g, "");
      const [, title, desc] = text.match(/^【([^】]*)】(.*)$/) ?? [];
      return {
        id: k.id,
        title: title || text,
        desc: desc,
        hot: undefined,
        timestamp: getTime(k.time || 0),
        url: `https://flash.jin10.com/detail/${k.id}`,
        mobileUrl: `https://flash.jin10.com/detail/${k.id}`,
      };
    });
  return { ...result, data };
};
