import type { RouterData } from "../types.js";
import { fetchJson } from "../utils/fetchWithCache.js";
import { getTime } from "../utils/getTime.js";

interface Article {
  id: number;
  title: string;
  share?: string;
  url?: string;
  thumb?: string;
  created_at?: string;
  category?: string;
}
interface Res {
  articles: Article[];
}

export const handleRoute = async (_: undefined, noCache: boolean) => {
  let listData;
  try {
    listData = await getList(noCache);
  } catch {
    listData = { fromCache: false, updateTime: new Date().toISOString(), data: [], message: "上游暂时不可用" };
  }
  const routeData: RouterData = {
    name: "dongqiudi",
    title: "懂球帝",
    type: "头条",
    link: "https://www.dongqiudi.com/",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

const getList = async (noCache: boolean) => {
  const url = "https://api.dongqiudi.com/app/tabs/web/1.json";
  const result = await fetchJson<Res>({ url, noCache });
  const list = result.data?.articles || [];
  const data = list
    .map((item) => ({
      id: item.id,
      title: item.title,
      cover: item.thumb,
      desc: item.category,
      hot: undefined,
      timestamp: getTime(item.created_at || 0),
      url: item.share || item.url || `https://www.dongqiudi.com/article/${item.id}`,
      mobileUrl: item.share || item.url || `https://www.dongqiudi.com/article/${item.id}`,
    }))
    .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
  return { ...result, data };
};
