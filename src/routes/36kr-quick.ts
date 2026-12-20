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
    name: "36kr-quick",
    title: "36氪",
    type: "快讯",
    link: "https://www.36kr.com/newsflashes",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

const getList = async (noCache: boolean) => {
  const baseURL = "https://www.36kr.com";
  const result = await fetchJson<string>({
    url: `${baseURL}/newsflashes`,
    noCache,
    responseType: "text",
    headers: { "User-Agent": UA },
  });
  const $ = load(result.data);
  const data: NonNullable<ReturnType<typeof parseItem>>[] = [];
  $(".newsflash-item").each((_, el) => {
    const item = parseItem($, el);
    if (item) data.push(item);
  });
  return { ...result, data };
};

const parseItem = ($: ReturnType<typeof load>, el: any) => {
  const a = $(el).find("a.item-title");
  const href = a.attr("href");
  const title = a.text().trim();
  const relativeDate = $(el).find(".time").text().trim();
  if (!href || !title) return undefined;
  return {
    id: href,
    title,
    hot: undefined,
    timestamp: relativeDate ? getTime(relativeDate) : undefined,
    url: `${baseURL_FIX}${href}`,
    mobileUrl: `${baseURL_FIX}${href}`,
  };
};
const baseURL_FIX = "https://www.36kr.com";
