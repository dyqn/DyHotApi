import type { RouterData } from "../types.js";
import { fetchJson } from "../utils/fetchWithCache.js";
import { load } from "cheerio";
import iconv from "iconv-lite";
import { getTime } from "../utils/getTime.js";

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36";
const base = "https://www.zaochenbao.com";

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
  const url = `${base}/realtime/`;
  const result = await fetchJson<string>({
    url,
    noCache,
    responseType: "text",
    headers: { "User-Agent": UA },
  });
  // fetchJson 拿字符串时已是 UTF-8 解码，gb2312 站点需按字节重新解码：
  // 用 latin1 还原原始字节再 iconv 转 utf8
  const raw = Buffer.from(result.data, "latin1");
  const utf8 = iconv.encodingExists("gb2312") ? iconv.decode(raw, "gb2312") : result.data;
  const html = utf8.includes("eps") || utf8.includes("list-block") ? utf8 : result.data;
  const $ = load(html);
  const data: NonNullable<ReturnType<typeof parseItem>>[] = [];
  $("div.list-block>a.item").each((_, el) => {
    const item = parseItem($, el);
    if (item) data.push(item);
  });
  return { ...result, data };
};

const parseItem = ($: ReturnType<typeof load>, el: any) => {
  const a = $(el);
  const href = a.attr("href");
  const title = a.find(".eps").text().trim();
  const date = a.find(".pdt10").text().trim().replace(/-\s/g, " ");
  if (!href || !title) return undefined;
  return {
    id: href,
    title,
    hot: undefined,
    timestamp: date ? getTime(date) : undefined,
    url: `${base}${href}`,
    mobileUrl: `${base}${href}`,
  };
};
