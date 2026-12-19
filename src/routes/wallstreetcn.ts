import type { RouterData } from "../types.js";
import { fetchJson } from "../utils/fetchWithCache.js";

export const handleRoute = async (_: undefined, noCache: boolean) => {
  let listData;
  try {
    listData = await getList(noCache);
  } catch {
    listData = { fromCache: false, updateTime: new Date().toISOString(), data: [], message: "上游暂时不可用" };
  }
  const routeData: RouterData = {
    name: "wallstreetcn",
    title: "华尔街见闻",
    type: "热门文章",
    link: "https://wallstreetcn.com/",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

interface WscnItem {
  id: number;
  title?: string;
  content_text: string;
  content_short: string;
  display_time: number;
  uri: string;
}

interface WscnRes {
  data: { day_items: WscnItem[] };
}

// 华尔街见闻官方 API，热门文章榜
const getList = async (noCache: boolean) => {
  const result = await fetchJson<WscnRes>({
    url: "https://api-one-wscn.awtmt.com/apiv1/content/articles/hot?period=all",
    noCache,
    ttl: 600,
  });
  const list = result.data?.data?.day_items || [];
  return {
    ...result,
    data: list.map((v) => ({
      id: v.id,
      title: v.title || v.content_short || v.content_text,
      hot: undefined,
      timestamp: v.display_time ? v.display_time * 1000 : undefined,
      url: v.uri,
      mobileUrl: v.uri,
    })),
  };
};
