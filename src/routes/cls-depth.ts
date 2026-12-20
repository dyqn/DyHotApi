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
  data: { depth_list: ClsItem[] };
}

const buildSign = () => {
  const params = new URLSearchParams({
    appName: "CailianpressWeb",
    os: "web",
    sv: "7.7.5",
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
    name: "cls-depth",
    title: "财联社",
    type: "深度",
    link: "https://www.cls.cn/",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

const getList = async (noCache: boolean) => {
  const url = `https://www.cls.cn/v3/depth/home/assembled/1000?${buildSign()}`;
  const result = await fetchJson<Res>({ url, noCache, headers: { Referer: "https://www.cls.cn/" } });
  const list = result.data?.data?.depth_list || [];
  const data = list
    .sort((m, n) => n.ctime - m.ctime)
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
