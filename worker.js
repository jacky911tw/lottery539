const API_URL = "https://api.taiwanlottery.com/TLCAPIWeB/Lottery/Daily539Result";

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/api" || url.pathname === "/api/") {
      return new Response(JSON.stringify({
        error: "台灣彩券官網拒絕 Cloudflare Worker 的伺服器端請求；請改由開獎頁面直接讀取官網資料。",
        source: API_URL,
      }, null, 2), {
        status: 503,
        headers: { "Content-Type": "application/json; charset=utf-8" },
      });
    }

    return new Response("Not found", { status: 404 });
  },
};
