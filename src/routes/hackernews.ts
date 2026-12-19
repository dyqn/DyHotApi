import type { ListItem, RouterData } from "../types.js";
import { fetchJson } from "../utils/fetchWithCache.js";

export const handleRoute = async (_: undefined, noCache: boolean) => {
  let listData;
  try {
    listData = await getList(noCache);
  } catch {
    listData = { fromCache: false, updateTime: new Date().toISOString(), data: [], message: "上游暂时不可用" };
  }
  const routeData: RouterData = {
    name: "hackernews",
    title: "Hacker News",
    type: "Popular",
    description: "News about hacking and startups",
    link: "https://news.ycombinator.com/",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

interface HnItem {
  id: number;
  title?: string;
  score?: number;
  time?: number;
  url?: string;
}

const API = "https://hacker-news.firebaseio.com/v0";

// Hacker News 官方 Firebase API：topstories 取 ID 列表，再并发取每条详情
const getList = async (noCache: boolean) => {
  const idsResult = await fetchJson<number[]>({
    url: `${API}/topstories.json`,
    noCache,
    ttl: 600,
  });
  const ids = (idsResult.data || []).slice(0, 30);
  const items = await Promise.all(
    ids.map((id) =>
      fetchJson<HnItem | null>({
        url: `${API}/item/${id}.json`,
        noCache: false,
        ttl: 3600,
      }).catch(() => ({ fromCache: false, updateTime: "", data: null })),
    ),
  );
  const data: ListItem[] = [];
  for (const res of items) {
    const v = res.data;
    if (!v?.title) continue;
    const itemUrl = v.url || `https://news.ycombinator.com/item?id=${v.id}`;
    data.push({
      id: v.id,
      title: v.title,
      hot: v.score,
      timestamp: v.time ? v.time * 1000 : undefined,
      url: itemUrl,
      mobileUrl: itemUrl,
    });
  }
  return { ...idsResult, data };
};
