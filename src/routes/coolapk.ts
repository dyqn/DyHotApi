import type { RouterData } from "../types.js";
import { fetchJson } from "../utils/fetchWithCache.js";
import { genHeaders } from "../utils/getToken/coolapk.js";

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
  id: string;
  message: string;
  tpic: string;
  username: string;
  ttitle: string;
  shareUrl: string;
}

interface CoolapkResponse {
  data: CoolapkItem[];
}

const getList = async (noCache: boolean) => {
  const url = `https://api.coolapk.com/v6/page/dataList?url=/feed/statList?cacheExpires=300&statType=day&sortField=detailnum&title=今日热门&title=今日热门&subTitle=&page=1`;
  const result = await fetchJson<CoolapkResponse>({
    url,
    noCache,
    headers: genHeaders(),
  });
  const list = result.data.data;
  return {
    ...result,
    data: list.map((v) => ({
      id: v.id,
      title: v.message,
      cover: v.tpic,
      author: v.username,
      desc: v.ttitle,
      timestamp: undefined,
      hot: undefined,
      url: v.shareUrl,
      mobileUrl: v.shareUrl,
    })),
  };
};
