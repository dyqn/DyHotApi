import type { ListItem, RouterData } from "../types.js";
import { fetchJson } from "../utils/fetchWithCache.js";
import { load } from "cheerio";
import { getTime } from "../utils/getTime.js";

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36";
const base = "https://www.zaobao.com.sg";

// 相对时间（如「10分钟前」「2小时前」「昨天」）转时间戳
const parseRelative = (text: string): number | undefined => {
  if (!text) return undefined;
  const now = Date.now();
  let m = text.match(/(\d+)\s*分钟前/);
  if (m) return now - Number(m[1]) * 60_000;
  m = text.match(/(\d+)\s*小时前/);
  if (m) return now - Number(m[1]) * 3_600_000;
  m = text.match(/(\d+)\s*天前/);
  if (m) return now - Number(m[1]) * 86_400_000;
  if (/刚刚/.test(text)) return now;
  if (/昨天/.test(text)) return now - 86_400_000;
  return getTime(text) || undefined;
};

export const handleRoute = async (_: undefined, noCache: boolean) => {
  let listData;
  try {
    listData = await getList(noCache);
  } catch {
    listData = { fromCache: false, updateTime: new Date().toISOString(), data: [], message: "上游暂时不可用" };
  }
  const routeData: RouterData = {
    name: "zaobao",
    title: "联合早报",
    type: "实时",
    link: base,
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

const getList = async (noCache: boolean) => {
  // 旧域名 zaochenbao.com 已不可达，改用 zaobao.com.sg 官方实时频道
  const url = `${base}/realtime/china`;
  const result = await fetchJson<string>({
    url,
    noCache,
    responseType: "text",
    headers: { "User-Agent": UA },
  });
  const $ = load(result.data);
  const data: ListItem[] = [];
  $("article").each((_, el) => {
    const art = $(el);
    const a = art.find("a.article-link").first();
    const href = a.attr("href");
    const title = a.attr("title") || a.text().trim();
    if (!href || !title) return;
    const cover = art.find("img").first().attr("src");
    const timeText = art.find("div.text-xs, time, [class*=time]").first().text().trim();
    const itemUrl = href.startsWith("http") ? href : `${base}${href}`;
    data.push({
      id: href,
      title,
      desc: undefined,
      cover,
      hot: undefined,
      timestamp: parseRelative(timeText),
      url: itemUrl,
      mobileUrl: itemUrl,
    });
  });
  return { ...result, data };
};
