<div align="center">
<img alt="logo" height="120" src="./public/favicon.png" width="120"/>
<h2>今日热榜</h2>
<p>一个聚合热门数据的 API 接口</p>
<br />
<img src="https://img.shields.io/github/last-commit/dyqn/DyHotApi" alt="last commit"/>
 <img src="https://img.shields.io/github/languages/code-size/dyqn/DyHotApi" alt="code size"/>
 <img src="https://img.shields.io/docker/image-size/dyqn/dyhot-api" alt="docker-image-size"/>
<img src="https://github.com/dyqn/DyHotApi/actions/workflows/docker.yml/badge.svg" alt="Publish Docker image"/>
<img src="https://github.com/dyqn/DyHotApi/actions/workflows/npm.yml/badge.svg" alt="Publish npm package"/>
</div>

## 🚩 特性

- 极快响应，便于开发
- 支持 RSS 模式和 JSON 模式
- 支持多种部署方式
- 简明的路由目录，便于新增

## 👀 示例

> 这里是使用该 API 的示例站点  
> 示例站点可能由于访问量或者长久未维护而访问异常  
> 若您也使用了本 API 搭建了网站，欢迎提交您的站点链接

- [今日热榜 - https://hot.dyqn.com/](https://hot.dyqn.com/)

## 📊 接口总览

<details>
<summary>查看全部接口</summary>

> 示例站点运行于海外服务器，部分国内站点可能存在访问异常，请以实际情况为准

| **站点**         | **类别**     | **调用名称**   | **状态**                                                                                                                                                            |
| ---------------- | ------------ | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 哔哩哔哩         | 热门榜       | bilibili       | ![https://api-hot.dyqn.com/bilibili](https://img.shields.io/website.svg?label=bilibili&url=https://api-hot.dyqn.com/bilibili&cacheSeconds=7200)                   |
| AcFun            | 排行榜       | acfun          | ![https://api-hot.dyqn.com/acfun](https://img.shields.io/website.svg?label=acfun&url=https://api-hot.dyqn.com/acfun&cacheSeconds=7200)                            |
| 微博             | 热搜榜       | weibo          | ![https://api-hot.dyqn.com/weibo](https://img.shields.io/website.svg?label=weibo&url=https://api-hot.dyqn.com/weibo&cacheSeconds=7200)                            |
| 知乎             | 热榜         | zhihu          | ![https://api-hot.dyqn.com/zhihu](https://img.shields.io/website.svg?label=zhihu&url=https://api-hot.dyqn.com/zhihu&cacheSeconds=7200)                            |
| 知乎日报         | 推荐榜       | zhihu-daily    | ![https://api-hot.dyqn.com/zhihu-daily](https://img.shields.io/website.svg?label=zhihu-daily&url=https://api-hot.dyqn.com/zhihu-daily&cacheSeconds=7200)          |
| 百度             | 热搜榜       | baidu          | ![https://api-hot.dyqn.com/baidu](https://img.shields.io/website.svg?label=baidu&url=https://api-hot.dyqn.com/baidu&cacheSeconds=7200)                            |
| 抖音             | 热点榜       | douyin         | ![https://api-hot.dyqn.com/douyin](https://img.shields.io/website.svg?label=douyin&url=https://api-hot.dyqn.com/douyin&cacheSeconds=7200)                         |
| 快手             | 热点榜       | kuaishou       | ![https://api-hot.dyqn.com/kuaishou](https://img.shields.io/website.svg?label=kuaishou&url=https://api-hot.dyqn.com/kuaishou&cacheSeconds=7200)                   |
| 豆瓣电影         | 新片榜       | douban-movie   | ![https://api-hot.dyqn.com/douban-movie](https://img.shields.io/website.svg?label=douban-movie&url=https://api-hot.dyqn.com/douban-movie&cacheSeconds=7200)       |
| 豆瓣讨论小组     | 讨论精选     | douban-group   | ![https://api-hot.dyqn.com/douban-group](https://img.shields.io/website.svg?label=douban-group&url=https://api-hot.dyqn.com/douban-group&cacheSeconds=7200)       |
| 百度贴吧         | 热议榜       | tieba          | ![https://api-hot.dyqn.com/tieba](https://img.shields.io/website.svg?label=tieba&url=https://api-hot.dyqn.com/tieba&cacheSeconds=7200)                            |
| 少数派           | 热榜         | sspai          | ![https://api-hot.dyqn.com/sspai](https://img.shields.io/website.svg?label=sspai&url=https://api-hot.dyqn.com/sspai&cacheSeconds=7200)                            |
| IT之家           | 热榜         | ithome         | ![https://api-hot.dyqn.com/ithome](https://img.shields.io/website.svg?label=ithome&url=https://api-hot.dyqn.com/ithome&cacheSeconds=7200)                         |
| IT之家「喜加一」 | 最新动态     | ithome-xijiayi | ![https://api-hot.dyqn.com/ithome-xijiayi](https://img.shields.io/website.svg?label=ithome-xijiayi&url=https://api-hot.dyqn.com/ithome-xijiayi&cacheSeconds=7200) |
| 简书             | 热门推荐     | jianshu        | ![https://api-hot.dyqn.com/jianshu](https://img.shields.io/website.svg?label=jianshu&url=https://api-hot.dyqn.com/jianshu&cacheSeconds=7200)                      |
| 果壳             | 热门文章     | guokr          | ![https://api-hot.dyqn.com/guokr](https://img.shields.io/website.svg?label=guokr&url=https://api-hot.dyqn.com/guokr&cacheSeconds=7200)                            |
| 澎湃新闻         | 热榜         | thepaper       | ![https://api-hot.dyqn.com/thepaper](https://img.shields.io/website.svg?label=thepaper&url=https://api-hot.dyqn.com/thepaper&cacheSeconds=7200)                   |
| 今日头条         | 热榜         | toutiao        | ![https://api-hot.dyqn.com/toutiao](https://img.shields.io/website.svg?label=toutiao&url=https://api-hot.dyqn.com/toutiao&cacheSeconds=7200)                      |
| 36 氪            | 热榜         | 36kr           | ![https://api-hot.dyqn.com/36kr](https://img.shields.io/website.svg?label=36kr&url=https://api-hot.dyqn.com/36kr&cacheSeconds=7200)                               |
| 51CTO            | 推荐榜       | 51cto          | ![https://api-hot.dyqn.com/51cto](https://img.shields.io/website.svg?label=51cto&url=https://api-hot.dyqn.com/51cto&cacheSeconds=7200)                            |
| CSDN             | 排行榜       | csdn           | ![https://api-hot.dyqn.com/csdn](https://img.shields.io/website.svg?label=csdn&url=https://api-hot.dyqn.com/csdn&cacheSeconds=7200)                               |
| NodeSeek         | 最新动态     | nodeseek       | ![https://api-hot.dyqn.com/nodeseek](https://img.shields.io/website.svg?label=nodeseek&url=https://api-hot.dyqn.com/nodeseek&cacheSeconds=7200)                   |
| 稀土掘金         | 热榜         | juejin         | ![https://api-hot.dyqn.com/juejin](https://img.shields.io/website.svg?label=juejin&url=https://api-hot.dyqn.com/juejin&cacheSeconds=7200)                         |
| 腾讯新闻         | 热点榜       | qq-news        | ![https://api-hot.dyqn.com/qq-news](https://img.shields.io/website.svg?label=qq-news&url=https://api-hot.dyqn.com/qq-news&cacheSeconds=7200)                      |
| 新浪网           | 热榜         | sina           | ![https://api-hot.dyqn.com/sina](https://img.shields.io/website.svg?label=sina&url=https://api-hot.dyqn.com/sina&cacheSeconds=7200)                               |
| 新浪新闻         | 热点榜       | sina-news      | ![https://api-hot.dyqn.com/sina-news](https://img.shields.io/website.svg?label=sina-news&url=https://api-hot.dyqn.com/sina-news&cacheSeconds=7200)                |
| 网易新闻         | 热点榜       | netease-news   | ![https://api-hot.dyqn.com/netease-news](https://img.shields.io/website.svg?label=netease-news&url=https://api-hot.dyqn.com/netease-news&cacheSeconds=7200)       |
| 吾爱破解         | 榜单         | 52pojie        | ![https://api-hot.dyqn.com/52pojie](https://img.shields.io/website.svg?label=52pojie&url=https://api-hot.dyqn.com/52pojie&cacheSeconds=7200)                      |
| 全球主机交流     | 榜单         | hostloc        | ![https://api-hot.dyqn.com/hostloc](https://img.shields.io/website.svg?label=hostloc&url=https://api-hot.dyqn.com/hostloc&cacheSeconds=7200)                      |
| 虎嗅             | 24小时       | huxiu          | ![https://api-hot.dyqn.com/huxiu](https://img.shields.io/website.svg?label=huxiu&url=https://api-hot.dyqn.com/huxiu&cacheSeconds=7200)                            |
| 酷安             | 热榜         | coolapk        | ![https://api-hot.dyqn.com/coolapk](https://img.shields.io/website.svg?label=coolapk&url=https://api-hot.dyqn.com/coolapk&cacheSeconds=7200)                      |
| 虎扑             | 步行街热帖   | hupu           | ![https://api-hot.dyqn.com/hupu](https://img.shields.io/website.svg?label=hupu&url=https://api-hot.dyqn.com/hupu&cacheSeconds=7200)                               |
| 爱范儿           | 快讯         | ifanr          | ![https://api-hot.dyqn.com/ifanr](https://img.shields.io/website.svg?label=ifanr&url=https://api-hot.dyqn.com/ifanr&cacheSeconds=7200)                            |
| 英雄联盟         | 更新公告     | lol            | ![https://api-hot.dyqn.com/lol](https://img.shields.io/website.svg?label=lol&url=https://api-hot.dyqn.com/lol&cacheSeconds=7200)                                  |
| 米游社           | 最新消息     | miyoushe       | ![https://api-hot.dyqn.com/miyoushe](https://img.shields.io/website.svg?label=miyoushe&url=https://api-hot.dyqn.com/miyoushe&cacheSeconds=7200)                   |
| 原神             | 最新消息     | genshin        | ![https://api-hot.dyqn.com/genshin](https://img.shields.io/website.svg?label=genshin&url=https://api-hot.dyqn.com/genshin&cacheSeconds=7200)                      |
| 崩坏3            | 最新动态     | honkai         | ![https://api-hot.dyqn.com/honkai](https://img.shields.io/website.svg?label=honkai&url=https://api-hot.dyqn.com/honkai&cacheSeconds=7200)                         |
| 崩坏：星穹铁道   | 最新动态     | starrail       | ![https://api-hot.dyqn.com/starrail](https://img.shields.io/website.svg?label=starrail&url=https://api-hot.dyqn.com/starrail&cacheSeconds=7200)                   |
| 微信读书         | 飙升榜       | weread         | ![https://api-hot.dyqn.com/weread](https://img.shields.io/website.svg?label=weread&url=https://api-hot.dyqn.com/weread&cacheSeconds=7200)                         |
| 腾讯视频         | 热搜榜       | qqvideo        | ![https://api-hot.dyqn.com/qqvideo](https://img.shields.io/website.svg?label=qqvideo&url=https://api-hot.dyqn.com/qqvideo&cacheSeconds=7200)                    |
| 爱奇艺           | 热播榜       | iqiyi          | ![https://api-hot.dyqn.com/iqiyi](https://img.shields.io/website.svg?label=iqiyi&url=https://api-hot.dyqn.com/iqiyi&cacheSeconds=7200)                          |
| V2EX             | 主题榜       | v2ex           | ![https://api-hot.dyqn.com/v2ex](https://img.shields.io/website.svg?label=v2ex&url=https://api-hot.dyqn.com/v2ex&cacheSeconds=7200)                               |
| HelloGitHub      | Trending     | hellogithub    | ![https://api-hot.dyqn.com/hellogithub](https://img.shields.io/website.svg?label=hellogithub&url=https://api-hot.dyqn.com/hellogithub&cacheSeconds=7200)          |
| 中央气象台       | 全国气象预警 | weatheralarm   | ![https://api-hot.dyqn.com/weatheralarm](https://img.shields.io/website.svg?label=weatheralarm&url=https://api-hot.dyqn.com/weatheralarm&cacheSeconds=7200)       |
| 中国地震台       | 地震速报     | earthquake     | ![https://api-hot.dyqn.com/earthquake](https://img.shields.io/website.svg?label=earthquake&url=https://api-hot.dyqn.com/earthquake&cacheSeconds=7200)             |
| Steam            | 在线人数     | steam          | ![https://api-hot.dyqn.com/steam](https://img.shields.io/website.svg?label=steam&url=https://api-hot.dyqn.com/steam&cacheSeconds=7200)                            |
| Freebuf          | 安全资讯     | freebuf        | ![https://api-hot.dyqn.com/freebuf](https://img.shields.io/website.svg?label=freebuf&url=https://api-hot.dyqn.com/freebuf&cacheSeconds=7200)                      |
| Product Hunt     | Today        | producthunt    | ![https://api-hot.dyqn.com/producthunt](https://img.shields.io/website.svg?label=producthunt&url=https://api-hot.dyqn.com/producthunt&cacheSeconds=7200)          |
| Hacker News      | Popular      | hackernews     | ![https://api-hot.dyqn.com/hackernews](https://img.shields.io/website.svg?label=hackernews&url=https://api-hot.dyqn.com/hackernews&cacheSeconds=7200)             |
| 虫部落           | 热门         | chongbuluo     | ![https://api-hot.dyqn.com/chongbuluo](https://img.shields.io/website.svg?label=chongbuluo&url=https://api-hot.dyqn.com/chongbuluo&cacheSeconds=7200)             |
| 凤凰网           | 热榜         | ifeng          | ![https://api-hot.dyqn.com/ifeng](https://img.shields.io/website.svg?label=ifeng&url=https://api-hot.dyqn.com/ifeng&cacheSeconds=7200)                            |
| 牛客             | 热搜榜       | nowcoder       | ![https://api-hot.dyqn.com/nowcoder](https://img.shields.io/website.svg?label=nowcoder&url=https://api-hot.dyqn.com/nowcoder&cacheSeconds=7200)                    |
| 雪球             | 热门股票     | xueqiu         | ![https://api-hot.dyqn.com/xueqiu](https://img.shields.io/website.svg?label=xueqiu&url=https://api-hot.dyqn.com/xueqiu&cacheSeconds=7200)                          |
| 财联社           | 热门榜       | cls            | ![https://api-hot.dyqn.com/cls](https://img.shields.io/website.svg?label=cls&url=https://api-hot.dyqn.com/cls&cacheSeconds=7200)                                  |
| 华尔街见闻       | 热门文章     | wallstreetcn   | ![https://api-hot.dyqn.com/wallstreetcn](https://img.shields.io/website.svg?label=wallstreetcn&url=https://api-hot.dyqn.com/wallstreetcn&cacheSeconds=7200)        |
| 历史上的今天     | 月-日        | history        | ![https://api-hot.dyqn.com/history](https://img.shields.io/website.svg?label=history&url=https://api-hot.dyqn.com/history&cacheSeconds=7200)                      |

</details>

## ⚙️ 使用

本项目支持 `Node.js` 调用，可在安装完成后调用 `serveHotApi` 来开启服务器

> 该方式无法使用部分需要 Puppeteer 环境的接口

```bash
pnpm add dyhot-api
```

```js
import serveHotApi from "dyhot-api";

/**
 * 启动服务器
 * @param {Number} [port] - 端口号
 * @returns {Promise<void>}
 */
serveHotApi(3000);
```

## ⚙️ 部署

下方讲解基础操作：

### Docker 部署

> 安装及配置 Docker 将不在此处说明，请自行解决

#### 本地构建

```bash
# 构建
docker build -t dyhot-api .

# 运行
docker run --restart always -p 6688:6688 -d dyhot-api
# 或使用 Docker Compose
docker-compose up -d
```

#### 在线部署

```bash
# 拉取
docker pull dyqn/dyhot-api:latest

# 运行
docker run --restart always -p 6688:6688 -d dyqn/dyhot-api:latest
```

### 手动部署

最直接的方式，您可以按照以下步骤将 `DyHotApi` 部署在您的电脑、服务器或者其他任何地方

#### 安装

```bash
git clone https://github.com/dyqn/DyHotApi.git
cd DyHotApi
```

然后再执行安装依赖

```bash
npm install
```

复制 `/.env.example` 文件并重命名为 `/.env` 并修改配置

#### 开发

```bash
npm run dev
```

成功启动后程序会在控制台输出可访问的地址

#### 编译运行

```bash
npm run build
npm run start
```

### pm2 部署

```bash
npm i pm2 -g
sh ./deploy.sh
```

成功启动后程序会在控制台输出可访问的地址

### Vercel 部署

本项目支持部署到 `Vercel`，fork 本仓库后按平台提示导入即可。

### 腾讯云 EdgeOne Pages 部署

本项目已适配 EdgeOne Pages 的 Node.js 函数运行时：

1. 导入本仓库，构建命令填写 `pnpm install && pnpm run build`
2. 环境变量配置 `SERVERLESS=true`（关闭文件日志、跳过本地静态文件服务），并按需配置 `CACHE_TTL`、`ALLOWED_HOST` 等
3. 函数入口为 `cloud-functions/[[default]].js`，由平台自动识别并接管全部路由，无需手动启动服务
4. 静态资源（favicon 等）随 `public/` 目录由 CDN 直接分发

#### 共享缓存（强烈建议）

边缘函数为多实例、无共享内存架构，进程内 `node-cache` 在实例间不共享——冷启动时缓存为空会导致所有源同时回源，表现为加载慢、大面积失败。推荐启用 EdgeOne KV 作为跨实例共享缓存：

1. 控制台创建 KV 命名空间（免费版可用）
2. 将该命名空间绑定到函数环境变量 `HOT_CACHE`（与 `KV_BINDING` 一致）
3. 增加环境变量：`USE_KV=true`、`KV_BINDING=HOT_CACHE`
4. 重新部署后，缓存写入 KV，各实例共享，命中不再回源

> 也可改用外部 Redis：`REDIS_HOST` / `REDIS_PORT` / `REDIS_PASSWORD`，效果相同，但 EdgeOne KV 无需额外服务、延迟更低。

#### 定时预热（可选，进一步提速）

配置定时任务后，每 15 分钟自动抓取全部源写入 KV，用户访问时几乎全部命中缓存：

1. `edgeone.json` 已声明 `schedules`，每 15 分钟请求 `/cron/refresh`
2. 建议设置环境变量 `CRON_SECRET` 为随机字符串；设置后需通过 `/cron/refresh?secret=<值>` 访问
3. 若平台未自动加载 `edgeone.json` 的 schedules，可用任意外部 cron 服务（如 cron-job.org）定时 GET 该地址
4. 预热过程单个源失败不影响其他源，接口返回各源的抓取统计

### 阿里云 ESA 部署

ESA 的函数与 Pages 原生支持 Hono，可直接导出 Hono app：

- 入口文件导出编译后的 Hono app（`dist/app.js` 的 default export），运行时同样设置 `SERVERLESS=true`
- `serveStatic()` 在 ESA 下不生效，`SERVERLESS=true` 已自动跳过；静态文件放置于 `public/` 由 CDN 分发

### Railway 部署

本项目支持使用 [Railway](https://railway.app/) 一键部署，请先将本项目 fork 到您的仓库中，即可使用一键部署。

### Zeabur 部署

本项目支持使用 [Zeabur](https://zeabur.com/) 一键部署，请先将本项目 fork 到您的仓库中，即可使用一键部署。

## ⚠️ 须知

- 本项目为了避免频繁请求官方数据，默认对数据做了缓存处理，默认为 `60` 分钟，如需更改，请自行修改配置
- 本项目部分接口使用了 **页面爬虫**，若违反对应页面的相关规则，请 **及时反馈以移除该接口**

## 📢 免责声明

- 本项目提供的 `API` 仅供开发者进行技术研究和开发测试使用。使用该 `API` 获取的信息仅供参考，不代表本项目对信息的准确性、可靠性、合法性、完整性作出任何承诺或保证。本项目不对任何因使用该 `API` 获取信息而导致的任何直接或间接损失负责。本项目保留随时更改 `API` 接口地址、接口协议、接口参数及其他相关内容的权利。本项目对使用者使用 `API` 的行为不承担任何直接或间接的法律责任
- 本项目并未与相关信息提供方建立任何关联或合作关系，获取的信息均来自公开渠道，如因使用该 `API` 获取信息而产生的任何法律责任，由使用者自行承担
- 本项目对使用 `API` 获取的信息进行了最大限度的筛选和整理，但不保证信息的准确性和完整性。使用 `API` 获取信息时，请务必自行核实信息的真实性和可靠性，谨慎处理相关事项
- 本项目保留对 `API` 的随时更改、停用、限制使用等措施的权利。任何因使用本 `API` 产生的损失，本项目不负担任何赔偿和责任

## 😘 鸣谢

特此感谢为本项目提供支持与灵感的项目

- [RSSHub](https://github.com/DIYgod/RSSHub)

