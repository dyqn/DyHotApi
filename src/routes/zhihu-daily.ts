import type { RouterData } from "../types.js";
import { fetchJson } from "../utils/fetchWithCache.js";

export const handleRoute = async (_: undefined, noCache: boolean) => {
  const listData = await getList(noCache);
  const routeData: RouterData = {
    name: "zhihu-daily",
    title: "知乎日报",
    type: "推荐榜",
    description: "每天三次，每次七分钟",
    link: "https://daily.zhihu.com/",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

interface ZhihuDailyStory {
  id: string;
  title: string;
  images?: string[];
  image?: string;
  hint: string;
  type: number;
  url: string;
}

interface ZhihuDailyResponse {
  stories: ZhihuDailyStory[];
  top_stories?: ZhihuDailyStory[];
}

const getList = async (noCache: boolean) => {
  const url = `https://daily.zhihu.com/api/4/news/latest`;
  const result = await fetchJson<ZhihuDailyResponse>({
    url,
    noCache,
    headers: {
      Referer: "https://daily.zhihu.com/api/4/news/latest",
      Host: "daily.zhihu.com",
    },
  });

  // 官方接口每天仅返回 4 条 stories + 5 条 top_stories，
  // 合并去重后可得约 8 条，top_stories 的封面更完整
  const stories = result.data.stories.filter((el) => el.type === 0);
  const topStories = result.data.top_stories ?? [];
  const seen = new Set<string>();
  const merged: ZhihuDailyStory[] = [];
  for (const item of [...topStories, ...stories]) {
    if (seen.has(String(item.id))) continue;
    seen.add(String(item.id));
    merged.push(item);
  }

  return {
    ...result,
    data: merged.map((v) => ({
      id: v.id,
      title: v.title,
      cover: v.images?.[0] ?? v.image ?? undefined,
      author: v.hint,
      hot: undefined,
      timestamp: undefined,
      url: v.url,
      mobileUrl: v.url,
    })),
  };
};
