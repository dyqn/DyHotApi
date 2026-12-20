import type { RouterData } from "../types.js";
import { fetchJson } from "../utils/fetchWithCache.js";

interface Item {
  id: number;
  title?: string;
  content_short: string;
  display_time: number;
  uri: string;
  resource_type?: string;
  type?: string;
}
interface Res {
  data: {
    items: { resource_type?: string; resource: Item }[];
  };
}

export const handleRoute = async (_: undefined, noCache: boolean) => {
  let listData;
  try {
    listData = await getList(noCache);
  } catch {
    listData = { fromCache: false, updateTime: new Date().toISOString(), data: [], message: "上游暂时不可用" };
  }
  const routeData: RouterData = {
    name: "wallstreetcn-news",
    title: "华尔街见闻",
    type: "最新",
    link: "https://wallstreetcn.com/",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

const getList = async (noCache: boolean) => {
  const url = "https://api-one-wscn.awtmt.com/apiv1/content/information-flow?channel=global-channel&accept=article&limit=30";
  const result = await fetchJson<Res>({ url, noCache });
  const list = result.data?.data?.items || [];
  const data = list
    .filter(
      (k) =>
        k.resource_type !== "theme" &&
        k.resource_type !== "ad" &&
        k.resource?.type !== "live" &&
        k.resource?.uri
    )
    .map(({ resource: h }) => ({
      id: h.id,
      title: h.title || h.content_short,
      hot: undefined,
      timestamp: h.display_time ? h.display_time * 1000 : undefined,
      url: h.uri,
      mobileUrl: h.uri,
    }));
  return { ...result, data };
};
