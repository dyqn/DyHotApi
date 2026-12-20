// 静态路由清单
// 说明：EdgeOne 等 Serverless 平台用 esbuild 打包，`import(变量)` 这类动态导入
// 无法在构建期解析，会导致路由文件不被打进 bundle。此处显式静态导入全部路由，
// 供 registry 使用。新增榜单路由后，需要在此文件补一行 import 与映射。
import { handleRoute as r_36kr } from "./36kr.js";
import { handleRoute as r_51cto } from "./51cto.js";
import { handleRoute as r_52pojie } from "./52pojie.js";
import { handleRoute as r_acfun } from "./acfun.js";
import { handleRoute as r_baidu } from "./baidu.js";
import { handleRoute as r_bilibili } from "./bilibili.js";
import { handleRoute as r_chongbuluo } from "./chongbuluo.js";
import { handleRoute as r_cls } from "./cls.js";
import { handleRoute as r_coolapk } from "./coolapk.js";
import { handleRoute as r_csdn } from "./csdn.js";
import { handleRoute as r_dgtle } from "./dgtle.js";
import { handleRoute as r_douban_group } from "./douban-group.js";
import { handleRoute as r_douban_movie } from "./douban-movie.js";
import { handleRoute as r_douyin } from "./douyin.js";
import { handleRoute as r_earthquake } from "./earthquake.js";
import { handleRoute as r_freebuf } from "./freebuf.js";
import { handleRoute as r_gameres } from "./gameres.js";
import { handleRoute as r_geekpark } from "./geekpark.js";
import { handleRoute as r_genshin } from "./genshin.js";
import { handleRoute as r_github } from "./github.js";
import { handleRoute as r_guokr } from "./guokr.js";
import { handleRoute as r_hackernews } from "./hackernews.js";
import { handleRoute as r_hellogithub } from "./hellogithub.js";
import { handleRoute as r_history } from "./history.js";
import { handleRoute as r_honkai } from "./honkai.js";
import { handleRoute as r_hostloc } from "./hostloc.js";
import { handleRoute as r_hupu } from "./hupu.js";
import { handleRoute as r_huxiu } from "./huxiu.js";
import { handleRoute as r_ifanr } from "./ifanr.js";
import { handleRoute as r_ifeng } from "./ifeng.js";
import { handleRoute as r_iqiyi } from "./iqiyi.js";
import { handleRoute as r_ithome_xijiayi } from "./ithome-xijiayi.js";
import { handleRoute as r_ithome } from "./ithome.js";
import { handleRoute as r_jianshu } from "./jianshu.js";
import { handleRoute as r_juejin } from "./juejin.js";
import { handleRoute as r_kuaishou } from "./kuaishou.js";
import { handleRoute as r_linuxdo } from "./linuxdo.js";
import { handleRoute as r_lol } from "./lol.js";
import { handleRoute as r_miyoushe } from "./miyoushe.js";
import { handleRoute as r_netease_news } from "./netease-news.js";
import { handleRoute as r_newsmth } from "./newsmth.js";
import { handleRoute as r_nodeseek } from "./nodeseek.js";
import { handleRoute as r_nowcoder } from "./nowcoder.js";
import { handleRoute as r_nytimes } from "./nytimes.js";
import { handleRoute as r_producthunt } from "./producthunt.js";
import { handleRoute as r_qq_news } from "./qq-news.js";
import { handleRoute as r_qqvideo } from "./qqvideo.js";
import { handleRoute as r_sina_news } from "./sina-news.js";
import { handleRoute as r_sina } from "./sina.js";
import { handleRoute as r_smzdm } from "./smzdm.js";
import { handleRoute as r_sspai } from "./sspai.js";
import { handleRoute as r_starrail } from "./starrail.js";
import { handleRoute as r_steam } from "./steam.js";
import { handleRoute as r_thepaper } from "./thepaper.js";
import { handleRoute as r_tieba } from "./tieba.js";
import { handleRoute as r_toutiao } from "./toutiao.js";
import { handleRoute as r_v2ex } from "./v2ex.js";
import { handleRoute as r_weatheralarm } from "./weatheralarm.js";
import { handleRoute as r_wallstreetcn } from "./wallstreetcn.js";
import { handleRoute as r_weibo } from "./weibo.js";
import { handleRoute as r_weread } from "./weread.js";
import { handleRoute as r_xueqiu } from "./xueqiu.js";
import { handleRoute as r_yystv } from "./yystv.js";
import { handleRoute as r_zhihu_daily } from "./zhihu-daily.js";
import { handleRoute as r_zhihu } from "./zhihu.js";
import { handleRoute as r_36kr_quick } from "./36kr-quick.js";
import { handleRoute as r_aihot } from "./aihot.js";
import { handleRoute as r_bilibili_hot_search } from "./bilibili-hot-search.js";
import { handleRoute as r_bilibili_hot_video } from "./bilibili-hot-video.js";
import { handleRoute as r_cankaoxiaoxi } from "./cankaoxiaoxi.js";
import { handleRoute as r_chongbuluo_latest } from "./chongbuluo-latest.js";
import { handleRoute as r_cls_depth } from "./cls-depth.js";
import { handleRoute as r_cls_telegraph } from "./cls-telegraph.js";
import { handleRoute as r_dongqiudi } from "./dongqiudi.js";
import { handleRoute as r_fastbull_express } from "./fastbull-express.js";
import { handleRoute as r_fastbull_news } from "./fastbull-news.js";
import { handleRoute as r_gelonghui } from "./gelonghui.js";
import { handleRoute as r_jin10 } from "./jin10.js";
import { handleRoute as r_kaopu } from "./kaopu.js";
import { handleRoute as r_mktnews_flash } from "./mktnews-flash.js";
import { handleRoute as r_pcbeta_windows11 } from "./pcbeta-windows11.js";
import { handleRoute as r_solidot } from "./solidot.js";
import { handleRoute as r_sputniknewscn } from "./sputniknewscn.js";
import { handleRoute as r_wallstreetcn_news } from "./wallstreetcn-news.js";
import { handleRoute as r_wallstreetcn_quick } from "./wallstreetcn-quick.js";
import { handleRoute as r_zaobao } from "./zaobao.js";

// 各路由 handleRoute 首参手势不一（多数未使用，标注为 undefined），
// 统一用宽松类型以兼容 registry 调用（原有动态 import 亦为 any）。
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type RouteHandler = (c: any, noCache: boolean) => Promise<any>;

export const routeHandlers: Record<string, RouteHandler> = {
  "36kr": r_36kr,
  "51cto": r_51cto,
  "52pojie": r_52pojie,
  acfun: r_acfun,
  baidu: r_baidu,
  bilibili: r_bilibili,
  chongbuluo: r_chongbuluo,
  cls: r_cls,
  coolapk: r_coolapk,
  csdn: r_csdn,
  dgtle: r_dgtle,
  "douban-group": r_douban_group,
  "douban-movie": r_douban_movie,
  douyin: r_douyin,
  earthquake: r_earthquake,
  freebuf: r_freebuf,
  gameres: r_gameres,
  geekpark: r_geekpark,
  genshin: r_genshin,
  github: r_github,
  guokr: r_guokr,
  hackernews: r_hackernews,
  hellogithub: r_hellogithub,
  history: r_history,
  honkai: r_honkai,
  hostloc: r_hostloc,
  hupu: r_hupu,
  huxiu: r_huxiu,
  ifanr: r_ifanr,
  ifeng: r_ifeng,
  iqiyi: r_iqiyi,
  "ithome-xijiayi": r_ithome_xijiayi,
  ithome: r_ithome,
  jianshu: r_jianshu,
  juejin: r_juejin,
  kuaishou: r_kuaishou,
  linuxdo: r_linuxdo,
  lol: r_lol,
  miyoushe: r_miyoushe,
  "netease-news": r_netease_news,
  newsmth: r_newsmth,
  nodeseek: r_nodeseek,
  nowcoder: r_nowcoder,
  nytimes: r_nytimes,
  producthunt: r_producthunt,
  "qq-news": r_qq_news,
  qqvideo: r_qqvideo,
  "sina-news": r_sina_news,
  sina: r_sina,
  smzdm: r_smzdm,
  sspai: r_sspai,
  starrail: r_starrail,
  steam: r_steam,
  thepaper: r_thepaper,
  tieba: r_tieba,
  toutiao: r_toutiao,
  v2ex: r_v2ex,
  wallstreetcn: r_wallstreetcn,
  weatheralarm: r_weatheralarm,
  weibo: r_weibo,
  weread: r_weread,
  xueqiu: r_xueqiu,
  yystv: r_yystv,
  "zhihu-daily": r_zhihu_daily,
  zhihu: r_zhihu,
  "36kr-quick": r_36kr_quick,
  "bilibili-hot-search": r_bilibili_hot_search,
  "bilibili-hot-video": r_bilibili_hot_video,
  "chongbuluo-latest": r_chongbuluo_latest,
  "cls-depth": r_cls_depth,
  "cls-telegraph": r_cls_telegraph,
  "fastbull-express": r_fastbull_express,
  "fastbull-news": r_fastbull_news,
  "mktnews-flash": r_mktnews_flash,
  "pcbeta-windows11": r_pcbeta_windows11,
  "wallstreetcn-news": r_wallstreetcn_news,
  "wallstreetcn-quick": r_wallstreetcn_quick,
  aihot: r_aihot,
  cankaoxiaoxi: r_cankaoxiaoxi,
  dongqiudi: r_dongqiudi,
  gelonghui: r_gelonghui,
  jin10: r_jin10,
  kaopu: r_kaopu,
  solidot: r_solidot,
  sputniknewscn: r_sputniknewscn,
  zaobao: r_zaobao,
};
