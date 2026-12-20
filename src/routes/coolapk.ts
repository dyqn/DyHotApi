import type { RouterData } from "../types.js";
import { fetchJson } from "../utils/fetchWithCache.js";
import { genHeaders } from "../utils/getToken/coolapk.js";
import { load } from "cheerio";

export const handleRoute = async (_: undefined, noCache: boolean) => {
  let listData;
  try {
    listData = await getList(noCache);
  } catch {
    // 酷安对部分出口 IP 返回 WAF 页面，降级为空列表避免整体 502
    listData = { fromCache: false, updateTime: new Date().toISOString(), data: [], message: "上游暂时不可用" };
  }
  const routeData: RouterData = {
    name: "coolapk",
    title: "酷安",
    type: "热榜",
    link: "https://www.coolapk.com/",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

interface CoolapkItem {
  id: string | number;
  message: string;
  editor_title?: string;
  tpic?: string;
  username?: string;
  ttitle?: string;
  url: string;
  dateline?: number;
  targetRow?: { subTitle?: string };
}

interface CoolapkResponse {
  data: CoolapkItem[];
}

const getList = async (noCache: boolean) => {
  // 关键：url 参数必须完全编码，且 User-Agent 用 CoolMarket 客户端，否则 API 返回 403
  const url =
    "https://api.coolapk.com/v6/page/dataList?url=%2Ffeed%2FstatList%3FcacheExpires%3D300%26statType%3Dday%26sortField%3Ddetailnum%26title%3D%E4%BB%8A%E6%97%A5%E7%83%AD%E9%97%A8&title=%E4%BB%8A%E6%97%A5%E7%83%AD%E9%97%A8&subTitle=&page=1";
  const result = await fetchJson<CoolapkResponse>({
    url,
    noCache,
    headers: genHeaders(),
  });
  const list = result.data?.data || [];

  return {
    ...result,
    data: list
      .filter((v) => v.id)
      .map((v) => ({
        id: String(v.id),
        title: v.editor_title || load(v.message).text().split("\n")[0].trim(),
        cover: v.tpic,
        author: v.username,
        desc: v.targetRow?.subTitle || v.ttitle,
        timestamp: v.dateline ? v.dateline * 1000 : undefined,
        hot: undefined,
        url: v.url?.startsWith("http") ? v.url : `https://www.coolapk.com${v.url}`,
        mobileUrl: v.url?.startsWith("http") ? v.url : `https://www.coolapk.com${v.url}`,
      })),
  };
};
