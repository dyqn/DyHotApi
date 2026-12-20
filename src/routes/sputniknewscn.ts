import type { RouterData } from "../types.js";
import { fetchJson } from "../utils/fetchWithCache.js";
import { load } from "cheerio";

export const handleRoute = async (_: undefined, noCache: boolean) => {
  let listData;
  try {
    listData = await getList(noCache);
  } catch {
    listData = { fromCache: false, updateTime: new Date().toISOString(), data: [], message: "上游暂时不可用" };
  }
  const routeData: RouterData = {
    name: "sputniknewscn",
    title: "卫星通讯社",
    type: "国际资讯",
    link: "https://sputniknews.cn/",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

const getList = async (noCache: boolean) => {
  const url = "https://sputniknews.cn/services/widget/lenta/";
  const result = await fetchJson<string>({ url, noCache, responseType: "text" });
  const $ = load(result.data);
  const data: NonNullable<ReturnType<typeof parseItem>>[] = [];
  $(".lenta__item").each((_, el) => {
    const item = parseItem($, el);
    if (item) data.push(item);
  });
  return { ...result, data };
};

const parseItem = ($: ReturnType<typeof load>, el: any) => {
  const a = $(el).find("a");
  const href = a.attr("href");
  const title = a.find(".lenta__item-text").text().trim();
  const date = a.find(".lenta__item-date").attr("data-unixtime");
  if (!href || !title) return undefined;
  return {
    id: href,
    title,
    hot: undefined,
    timestamp: date ? Number(date) * 1000 : undefined,
    url: `https://sputniknews.cn${href}`,
    mobileUrl: `https://sputniknews.cn${href}`,
  };
};
