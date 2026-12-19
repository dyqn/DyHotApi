import type { RouterData } from "../types.js";
import { fetchJson } from "../utils/fetchWithCache.js";
import md5 from "md5";
import { createHash } from "node:crypto";

export const handleRoute = async (_: undefined, noCache: boolean) => {
  let listData;
  try {
    listData = await getList(noCache);
  } catch {
    listData = { fromCache: false, updateTime: new Date().toISOString(), data: [], message: "上游暂时不可用" };
  }
  const routeData: RouterData = {
    name: "cls",
    title: "财联社",
    type: "热门榜",
    link: "https://www.cls.cn/",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

interface ClsItem {
  id: number;
  title?: string;
  brief: string;
  shareurl: string;
  ctime: number;
  is_ad: number;
}

// 财联社签名参数（与 RSSHub / newsnow 一致）
const buildSign = (more: Record<string, string | number> = {}) => {
  const params = new URLSearchParams({
    appName: "CailianpressWeb",
    os: "web",
    sv: "7.7.5",
    ...Object.fromEntries(Object.entries(more).map(([k, v]) => [k, String(v)])),
  });
  params.sort();
  const sha1 = createHash("sha1").update(params.toString()).digest("hex");
  params.append("sign", md5(sha1));
  return params.toString();
};

// 财联社官方 v2/article/hot/list 热门榜
const getList = async (noCache: boolean) => {
  const url = `https://www.cls.cn/v2/article/hot/list?${buildSign()}`;
  const result = await fetchJson<{ errno: number; data: ClsItem[] }>({
    url,
    noCache,
    ttl: 600,
    headers: { Referer: "https://www.cls.cn/" },
  });
  const list = result.data?.data || [];
  return {
    ...result,
    data: list
      .filter((k) => !k.is_ad)
      .map((v) => {
        const itemUrl = `https://www.cls.cn/detail/${v.id}`;
        return {
          id: v.id,
          title: v.title || v.brief,
          hot: undefined,
          timestamp: v.ctime ? v.ctime * 1000 : undefined,
          url: itemUrl,
          mobileUrl: v.shareurl || itemUrl,
        };
      }),
  };
};
