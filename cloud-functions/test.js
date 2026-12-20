// 临时诊断函数：验证 EdgeOne 云函数路由是否生效、env/KV 是否注入。
// 不依赖任何第三方包，部署后访问 /test 即可。
// 定位完成后可删除本文件并重新部署。
const testApp = {
  fetch(request, env) {
    let envKeys = [];
    try {
      envKeys = env ? Object.keys(env) : [];
    } catch (e) {
      envKeys = ["<env read error: " + String(e) + ">"];
    }
    return new Response(
      JSON.stringify({
        ok: true,
        message: "hello from edgeone",
        path: new URL(request.url).pathname,
        method: request.method,
        envKeys,
        time: new Date().toISOString(),
      }),
      {
        status: 200,
        headers: { "content-type": "application/json; charset=utf-8" },
      },
    );
  },
};

export default testApp;
