import type { RouterData } from "../types.js";
import { fetchJson } from "../utils/fetchWithCache.js";
import md5 from "md5";
import { createHash } from "node:crypto";

interface ClsItem {
  id: number;
  title?: string;
  brief: string;
  shareurl: string;
  ctime: number;
  is_ad: number;
}
interface Res {
  errno: number;
  data: { roll_data: ClsItem[] };
}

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

export const handleRoute = async (_: undefined, noCache: boolean) => {
  let listData;
  try {
    listData = await getList(noCache);
  } catch {
    listData = { fromCache: false, updateTime: new Date().toISOString(), data: [], message: "上游暂时不可用" };
  }
  const routeData: RouterData = {
    name: "cls-telegraph",
    title: "财联社",
    type: "电报",
    link: "https://www.cls.cn/telegraph",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

const getList = async (noCache: boolean) => {
  const sign = buildSign({
    last_time: Math.floor(Date.now() / 1000),
    refresh_type: 1,
    rn: 30,
  });
  const url = `https://www.cls.cn/v1/roll/get_roll_list?${sign}`;
  const result = await fetchJson<Res>({ url, noCache, headers: { Referer: "https://www.cls.cn/telegraph" } });
  const list = result.data?.data?.roll_data || [];
  const data = list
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
    });
  return { ...result, data };
};
