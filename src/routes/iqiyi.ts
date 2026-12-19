import type { RouterData } from "../types.js";
import { fetchJson } from "../utils/fetchWithCache.js";
import { getTime } from "../utils/getTime.js";
import dayjs from "dayjs";

export const handleRoute = async (_: undefined, noCache: boolean) => {
  const listData = await getList(noCache);
  const routeData: RouterData = {
    name: "iqiyi",
    title: "爱奇艺",
    type: "热播榜",
    description: "热播剧集与综艺",
    link: "https://www.iqiyi.com",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

interface IqiyiVideo {
  entity_id?: number;
  title?: string;
  page_url?: string;
  showDate?: string;
  desc?: string;
  description?: string;
  tag?: string;
}

interface IqiyiResponse {
  items?: {
    video?: { data?: IqiyiVideo[] }[];
  }[];
}

// 爱奇艺热播榜（与 newsnow 的 iqiyi-hot-ranklist 同源）
const getList = async (noCache: boolean) => {
  const result = await fetchJson<IqiyiResponse>({
    url: "https://mesh.if.iqiyi.com/portal/lw/v7/channel/card/videoTab?channelName=recommend&data_source=v7_rec_sec_hot_rank_list&tempId=85&count=30&block_id=hot_ranklist&device=14a4b5ba98e790dce6dc07482447cf48&from=webapp",
    headers: { Referer: "https://www.iqiyi.com" },
    noCache,
    ttl: 600,
  });
  const list = result.data?.items?.[0]?.video?.[0]?.data || [];
  return {
    ...result,
    data: list.map((v, index) => {
      const showDate = v.showDate;
      return {
        id: v.entity_id || `iqiyi-${index}`,
        title: v.title || "",
        desc: v.desc || v.description,
        hot: undefined,
        timestamp: showDate ? getTime(showDate) || dayjs(showDate).valueOf() : undefined,
        url: v.page_url || "https://www.iqiyi.com",
        mobileUrl: v.page_url || "https://www.iqiyi.com",
      };
    }),
  };
};
