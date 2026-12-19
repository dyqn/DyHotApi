import type { RouterData } from "../types.js";
import { fetchJson } from "../utils/fetchWithCache.js";

export const handleRoute = async (_: undefined, noCache: boolean) => {
  let listData;
  try {
    listData = await getList(noCache);
  } catch {
    listData = { fromCache: false, updateTime: new Date().toISOString(), data: [], message: "上游暂时不可用" };
  }
  const routeData: RouterData = {
    name: "xueqiu",
    title: "雪球",
    type: "热门股票",
    link: "https://xueqiu.com/",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

interface XueqiuItem {
  code: string;
  name: string;
  percent: number;
  exchange: string;
  ad: number;
}

interface XueqiuRes {
  data: { items: XueqiuItem[] };
}

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36";

// 雪球热股需要先访问主站拿 cookie（acw_tc / xq_a_token 等），再带 cookie 请求榜单
const getList = async (noCache: boolean) => {
  const result = await fetchJson<XueqiuRes>({
    url: "https://stock.xueqiu.com/v5/stock/hot_stock/list.json?size=30&_type=10&type=10",
    noCache,
    ttl: 600,
    headers: { "User-Agent": UA, Referer: "https://xueqiu.com/" },
    resolveHeaders: async () => {
      const hq = await fetch("https://xueqiu.com/hq", {
        headers: { "User-Agent": UA },
        signal: AbortSignal.timeout(15000),
      });
      const cookie = (hq.headers.getSetCookie?.() || [])
        .map((c) => c.split(";")[0])
        .join("; ");
      return { cookie } as Record<string, string>;
    },
  });
  const list = result.data?.data?.items || [];
  return {
    ...result,
    data: list
      .filter((v) => !v.ad)
      .map((v) => {
        const url = `https://xueqiu.com/s/${v.code}`;
        return {
          id: v.code,
          title: v.name,
          desc: `${v.percent}% ${v.exchange}`,
          hot: undefined,
          timestamp: undefined,
          url,
          mobileUrl: url,
        };
      }),
  };
};
