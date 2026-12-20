import type { RouterData } from "../types.js";
import { fetchJson } from "../utils/fetchWithCache.js";

interface HotWord {
  keyword: string;
  show_name: string;
  icon?: string;
  heat_score?: number;
}
interface Res {
  code: number;
  list: HotWord[];
}

export const handleRoute = async (_: undefined, noCache: boolean) => {
  let listData;
  try {
    listData = await getList(noCache);
  } catch {
    listData = { fromCache: false, updateTime: new Date().toISOString(), data: [], message: "上游暂时不可用" };
  }
  const routeData: RouterData = {
    name: "bilibili-hot-search",
    title: "哔哩哔哩",
    type: "热搜",
    link: "https://www.bilibili.com/",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

const getList = async (noCache: boolean) => {
  const url = "https://s.search.bilibili.com/main/hotword?limit=30";
  const result = await fetchJson<Res>({ url, noCache, headers: { Referer: "https://www.bilibili.com/" } });
  const list = result.data?.list || [];
  const data = list.map((k, i) => ({
    id: k.keyword || i,
    title: k.show_name,
    cover: k.icon,
    hot: k.heat_score,
    timestamp: undefined,
    url: `https://search.bilibili.com/all?keyword=${encodeURIComponent(k.keyword)}`,
    mobileUrl: `https://search.bilibili.com/all?keyword=${encodeURIComponent(k.keyword)}`,
  }));
  return { ...result, data };
};
