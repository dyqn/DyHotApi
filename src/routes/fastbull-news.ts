import type { RouterData } from "../types.js";
import { fetchJson } from "../utils/fetchWithCache.js";
import { load } from "cheerio";

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36";
const baseURL = "https://www.fastbull.com";

export const handleRoute = async (_: undefined, noCache: boolean) => {
  let listData;
  try {
    listData = await getList(noCache);
  } catch {
    listData = { fromCache: false, updateTime: new Date().toISOString(), data: [], message: "上游暂时不可用" };
  }
  const routeData: RouterData = {
    name: "fastbull-news",
    title: "法布财经",
    type: "头条",
    link: baseURL,
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

const getList = async (noCache: boolean) => {
  const result = await fetchJson<string>({
    url: `${baseURL}/cn/news`,
    noCache,
    responseType: "text",
    headers: { "User-Agent": UA },
  });
  const $ = load(result.data);
  const data: { id: string; title: string; hot: undefined; timestamp: number; url: string; mobileUrl: string }[] = [];
  $(".trending_type").each((_, el) => {
    const a = $(el);
    const href = a.attr("href");
    const title = a.find(".title").text().trim();
    const date = a.find("[data-date]").attr("data-date");
    if (!href || !title || !date) return;
    const itemUrl = href.startsWith("http") ? href : `${baseURL}${href}`;
    data.push({
      id: href,
      title,
      hot: undefined,
      timestamp: Number(date),
      url: itemUrl,
      mobileUrl: itemUrl,
    });
  });
  data.sort((a, b) => b.timestamp - a.timestamp);
  return { ...result, data };
};
