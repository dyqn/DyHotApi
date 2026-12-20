import type { RouterData } from "../types.js";
import { fetchJson } from "../utils/fetchWithCache.js";
import { getTime } from "../utils/getTime.js";

interface Video {
  bvid: string;
  title: string;
  pic: string;
  pubdate: number;
  desc: string;
  owner: { name: string };
  stat: { view: number; like: number };
}
interface Res {
  code: number;
  data: { list: Video[] };
}

const formatNumber = (num: number) => (num >= 10000 ? `${Math.floor(num / 10000)}w+` : String(num));

export const handleRoute = async (_: undefined, noCache: boolean) => {
  let listData;
  try {
    listData = await getList(noCache);
  } catch {
    listData = { fromCache: false, updateTime: new Date().toISOString(), data: [], message: "上游暂时不可用" };
  }
  const routeData: RouterData = {
    name: "bilibili-hot-video",
    title: "哔哩哔哩",
    type: "热门视频",
    link: "https://www.bilibili.com/v/popular/all",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

const getList = async (noCache: boolean) => {
  const url = "https://api.bilibili.com/x/web-interface/popular?ps=30&pn=1";
  const result = await fetchJson<Res>({ url, noCache, headers: { Referer: "https://www.bilibili.com/" } });
  const list = result.data?.data?.list || [];
  const data = list.map((v) => {
    const itemUrl = `https://www.bilibili.com/video/${v.bvid}`;
    return {
      id: v.bvid,
      title: v.title,
      cover: v.pic,
      desc: `${v.owner.name} · ${formatNumber(v.stat.view)}观看 · ${formatNumber(v.stat.like)}点赞`,
      hot: undefined,
      timestamp: v.pubdate ? v.pubdate * 1000 : undefined,
      url: itemUrl,
      mobileUrl: itemUrl,
    };
  });
  return { ...result, data };
};
