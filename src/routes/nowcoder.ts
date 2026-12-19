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
    name: "nowcoder",
    title: "牛客",
    type: "热搜榜",
    link: "https://www.nowcoder.com/",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

interface NowcoderItem {
  id: string;
  title: string;
  type: number;
  uuid: string;
}

interface NowcoderRes {
  data: { result: NowcoderItem[] };
}

// 牛客网官方 hot-search 接口
const getList = async (noCache: boolean) => {
  const url = `https://gw-c.nowcoder.com/api/sparta/hot-search/top-hot-pc?size=20&_=${Date.now()}&t=`;
  const result = await fetchJson<NowcoderRes>({ url, noCache, ttl: 600 });
  const list = result.data?.data?.result || [];
  return {
    ...result,
    data: list.map((v) => {
      let itemUrl = "https://www.nowcoder.com/";
      if (v.type === 74) itemUrl = `https://www.nowcoder.com/feed/main/detail/${v.uuid}`;
      else if (v.type === 0) itemUrl = `https://www.nowcoder.com/discuss/${v.id}`;
      return {
        id: v.id || v.uuid,
        title: v.title,
        hot: undefined,
        timestamp: undefined,
        url: itemUrl,
        mobileUrl: itemUrl,
      };
    }),
  };
};
