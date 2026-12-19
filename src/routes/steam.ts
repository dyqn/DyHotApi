import type { ListItem, RouterData } from "../types.js";
import { fetchJson } from "../utils/fetchWithCache.js";
import * as cheerio from "cheerio";

export const handleRoute = async (_: undefined, noCache: boolean) => {
  const listData = await getList(noCache);
  const routeData: RouterData = {
    name: "steam",
    title: "Steam",
    type: "在线人数",
    description: "热门游戏实时在线人数",
    link: "https://store.steampowered.com/stats/",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

// Steam 官方统计页：按当前在线人数排序
const getList = async (noCache: boolean) => {
  const result = await fetchJson<string>({
    url: "https://store.steampowered.com/stats/stats/",
    responseType: "text",
    timeout: 30000,
    noCache,
    ttl: 600,
  });
  const $ = cheerio.load(result.data);
  const list: ListItem[] = [];

  $("#detailStats tr.player_count_row").each((_, el) => {
    const $a = $(el).find("a.gameLink");
    const url = $a.attr("href");
    const title = $a.text().trim();
    const currentPlayers = $(el).find("td:first-child .currentServers").text().trim();
    if (!url || !title || !currentPlayers) return;

    list.push({
      id: url,
      title,
      desc: `当前在线 ${currentPlayers} 人`,
      hot: Number(currentPlayers.replace(/,/g, "")) || undefined,
      timestamp: Date.now(),
      url,
      mobileUrl: url,
    });
  });

  return { ...result, data: list };
};
