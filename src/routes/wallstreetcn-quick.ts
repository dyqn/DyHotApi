import type { RouterData } from "../types.js";
import { fetchJson } from "../utils/fetchWithCache.js";

interface Item {
  id: number;
  title?: string;
  content_text: string;
  display_time: number;
  uri: string;
}
interface Res {
  data: { items: Item[] };
}

export const handleRoute = async (_: undefined, noCache: boolean) => {
  let listData;
  try {
    listData = await getList(noCache);
  } catch {
    listData = { fromCache: false, updateTime: new Date().toISOString(), data: [], message: "上游暂时不可用" };
  }
  const routeData: RouterData = {
    name: "wallstreetcn-quick",
    title: "华尔街见闻",
    type: "快讯",
    link: "https://wallstreetcn.com/",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

const getList = async (noCache: boolean) => {
  const url = "https://api-one-wscn.awtmt.com/apiv1/content/lives?channel=global-channel&limit=30";
  const result = await fetchJson<Res>({ url, noCache });
  const list = result.data?.data?.items || [];
  const data = list.map((k) => ({
    id: k.id,
    title: k.title || k.content_text,
    hot: undefined,
    timestamp: k.display_time ? k.display_time * 1000 : undefined,
    url: k.uri,
    mobileUrl: k.uri,
  }));
  return { ...result, data };
};
