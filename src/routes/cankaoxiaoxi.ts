import type { RouterData } from "../types.js";
import { fetchJson } from "../utils/fetchWithCache.js";
import { getTime } from "../utils/getTime.js";

interface Item {
  data: {
    id: string;
    title: string;
    url: string;
    publishTime: string;
  };
}
interface Res {
  list: Item[];
}

export const handleRoute = async (_: undefined, noCache: boolean) => {
  let listData;
  try {
    listData = await getList(noCache);
  } catch {
    listData = { fromCache: false, updateTime: new Date().toISOString(), data: [], message: "上游暂时不可用" };
  }
  const routeData: RouterData = {
    name: "cankaoxiaoxi",
    title: "参考消息",
    type: "要闻",
    link: "https://www.cankaoxiaoxi.com/",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

const getList = async (noCache: boolean) => {
  const channels = ["zhongguo", "guandian", "gj"];
  const results = await Promise.all(
    channels.map((k) =>
      fetchJson<Res>({
        url: `https://china.cankaoxiaoxi.com/json/channel/${k}/list.json`,
        noCache,
      }).catch(() => null)
    )
  );
  const list = results.flatMap((r) => r?.data?.list || []);
  const data = list
    .map((k) => ({
      id: k.data.id,
      title: k.data.title,
      hot: undefined,
      timestamp: getTime(k.data.publishTime || 0),
      url: k.data.url,
      mobileUrl: k.data.url,
    }))
    .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
  const first = results.find((r) => r !== null);
  return {
    fromCache: first?.fromCache ?? false,
    updateTime: first?.updateTime ?? new Date().toISOString(),
    data,
  };
};
