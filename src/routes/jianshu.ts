import type { RouterData } from "../types.js";
import { load } from "cheerio";
import { fetchJson } from "../utils/fetchWithCache.js";

export const handleRoute = async (_: undefined, noCache: boolean) => {
  const listData = await getList(noCache);
  const routeData: RouterData = {
    name: "jianshu",
    title: "简书",
    type: "热门推荐",
    description: "一个优质的创作社区",
    link: "https://www.jianshu.com/",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

// 获取 ID
const getID = (url: string) => {
  if (!url) return "undefined";
  const match = url.match(/([^/]+)$/);
  return match ? match[1] : "undefined";
};

// 简书首页 SSR 只输出 2 条，需带 X-INFINITESCROLL 头逐页抓取
const PAGE_COUNT = 6;
const REQUEST_HEADERS = {
  Referer: "https://www.jianshu.com",
  "X-INFINITESCROLL": "true",
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36",
};

const parsePage = (html: string) => {
  const $ = load(html);
  // 首页 SSR 用 ul.note-list li；翻页片段直接是裸 li，故统一按 data-note-id 取
  return $("li[data-note-id]")
    .toArray()
    .map((item) => {
      const dom = $(item);
      const href = dom.find("a.title").attr("href") || "";
      return {
        id: getID(href),
        title: dom.find("a.title").text()?.trim(),
        cover: dom.find("img").attr("src") || dom.find("img").attr("data-echo"),
        desc: dom.find("p.abstract").text()?.trim(),
        author: dom.find("a.nickname").text()?.trim(),
        hot: undefined,
        timestamp: undefined,
        url: `https://www.jianshu.com${href}`,
        mobileUrl: `https://www.jianshu.com${href}`,
      };
    })
    .filter((item) => item.title);
};

const getList = async (noCache: boolean) => {
  // 并行抓取多页，单页失败不影响整体
  const results = await Promise.all(
    Array.from({ length: PAGE_COUNT }, (_, i) =>
      fetchJson<string>({
        url: `https://www.jianshu.com/?page=${i + 1}`,
        noCache,
        headers: REQUEST_HEADERS,
        responseType: "text",
      }).catch(() => null)
    )
  );

  // 按 id 去重合并
  const seen = new Set<string>();
  const listData: ReturnType<typeof parsePage> = [];
  for (const r of results) {
    if (!r?.data) continue;
    for (const item of parsePage(r.data)) {
      if (seen.has(item.id)) continue;
      seen.add(item.id);
      listData.push(item);
    }
  }

  const first = results.find((r) => r !== null);
  return {
    fromCache: first?.fromCache ?? false,
    updateTime: first?.updateTime ?? new Date().toISOString(),
    data: listData,
  };
};
