import type { RouterData } from "../types.js";
import { fetchJson } from "../utils/fetchWithCache.js";
import { load } from "cheerio";
import { getTime } from "../utils/getTime.js";

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36";

export const handleRoute = async (_: undefined, noCache: boolean) => {
  let listData;
  try {
    listData = await getList(noCache);
  } catch {
    listData = { fromCache: false, updateTime: new Date().toISOString(), data: [], message: "上游暂时不可用" };
  }
  const routeData: RouterData = {
    name: "gelonghui",
    title: "格隆汇",
    type: "事件",
    link: "https://www.gelonghui.com/",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

const getList = async (noCache: boolean) => {
  const url = "https://www.gelonghui.com/news/";
  const result = await fetchJson<string>({ url, noCache, responseType: "text", headers: { "User-Agent": UA } });
  const $ = load(result.data);
  const data: NonNullable<ReturnType<typeof parseItem>>[] = [];
  $(".article-content").each((_, el) => {
    const item = parseItem($, el);
    if (item) data.push(item);
  });
  return { ...result, data };
};

const parseItem = ($: ReturnType<typeof load>, el: any) => {
  const a = $(el).find(".detail-right>a");
  const href = a.attr("href");
  const title = a.find("h2").text().trim();
  const relativeTime = $(el).find(".time > span:nth-child(3)").text().trim();
  if (!href || !title) return undefined;
  return {
    id: href,
    title,
    hot: undefined,
    timestamp: relativeTime ? getTime(relativeTime) : undefined,
    url: `https://www.gelonghui.com${href}`,
    mobileUrl: `https://www.gelonghui.com${href}`,
  };
};
