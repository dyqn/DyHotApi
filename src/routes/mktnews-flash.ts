import type { RouterData } from "../types.js";
import { fetchJson } from "../utils/fetchWithCache.js";
import { getTime } from "../utils/getTime.js";

interface Report {
  id: string;
  time: string;
  important: number;
  data: { content: string; title: string };
}
interface Res {
  status: number;
  data: Report[];
}

export const handleRoute = async (_: undefined, noCache: boolean) => {
  let listData;
  try {
    listData = await getList(noCache);
  } catch {
    listData = { fromCache: false, updateTime: new Date().toISOString(), data: [], message: "上游暂时不可用" };
  }
  const routeData: RouterData = {
    name: "mktnews-flash",
    title: "MKTNews",
    type: "快讯",
    link: "https://mktnews.net/",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

const getList = async (noCache: boolean) => {
  const url = "https://api.mktnews.net/api/flash?type=0&limit=50";
  const result = await fetchJson<Res>({
    url,
    noCache,
    headers: { Origin: "https://mktnews.net", Referer: "https://mktnews.net/" },
  });
  const list = result.data?.data || [];
  const data = list
    .sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime())
    .map((item) => ({
      id: item.id,
      title:
        item.data.title ||
        item.data.content.match(/^【([^】]*)】(.*)$/)?.[1] ||
        item.data.content,
      desc: item.data.content,
      hot: undefined,
      timestamp: getTime(item.time || 0),
      url: `https://mktnews.net/flashDetail.html?id=${item.id}`,
      mobileUrl: `https://mktnews.net/flashDetail.html?id=${item.id}`,
    }));
  return { ...result, data };
};
