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
    name: "fastbull-express",
    title: "法布财经",
    type: "快讯",
    link: baseURL,
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

const getList = async (noCache: boolean) => {
  const result = await fetchJson<string>({
    url: `${baseURL}/cn/express-news`,
    noCache,
    responseType: "text",
    headers: { "User-Agent": UA },
  });
  const $ = load(result.data);
  const data: { id: string; title: string; hot: undefined; timestamp: number; url: string; mobileUrl: string }[] = [];
  $(".content-list.news-list").each((_, el) => {
    const $el = $(el);
    const titleText = $el.find(".title_name").text().trim();
    const url = $el.find("[data-href]").attr("data-href") || $el.find("[data-id]").attr("data-id");
    const date = $el.attr("data-date");
    if (!url || !titleText || !date) return;
    const title = titleText.match(/【(.+)】/)?.[1] ?? titleText;
    const pathname = url.startsWith("/") ? url : `/cn/fastshort/${url}`;
    const itemUrl = `${baseURL}${pathname}`;
    data.push({
      id: url,
      title: title.length < 4 ? titleText : title,
      hot: undefined,
      timestamp: Number(date),
      url: itemUrl,
      mobileUrl: itemUrl,
    });
  });
  data.sort((a, b) => b.timestamp - a.timestamp);
  return { ...result, data };
};
