const API_URL = "https://api.taiwanlottery.com/TLCAPIWeB/Lottery/Daily539Result";

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/api" || url.pathname === "/api/") {
      return json({
        error: "台灣彩券官網拒絕 Cloudflare Worker 的伺服器端請求；請改由開獎頁面直接讀取官網資料。",
        source: API_URL,
      }, 503);
    }

    if (url.pathname === "/" || url.pathname === "/index.html") {
      return html(renderPage());
    }

    return new Response("Not found", { status: 404 });
  },
};

function json(value, status = 200) {
  return new Response(JSON.stringify(value, null, 2), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}
function html(body) {
  return new Response(body, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}

function renderPage() {
  return `<!doctype html>
<html lang="zh-Hant">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>今彩539下期候選號碼</title>
  <style>
    body{font-family:system-ui,sans-serif;max-width:680px;margin:48px auto;padding:0 20px;color:#222}
    h1{font-size:1.7rem}.balls{display:flex;gap:10px;flex-wrap:wrap;margin:24px 0}
    .ball{display:grid;place-items:center;width:48px;height:48px;border-radius:50%;background:#c92828;color:white;font-weight:700}
    .muted{color:#666;line-height:1.7}.card{padding:18px;background:#f6f6f6;border-radius:12px}
    table{width:100%;border-collapse:collapse;margin:16px 0}th,td{text-align:left;padding:9px 8px;border-bottom:1px solid #ddd}th{background:#f6f6f6}.history{overflow-x:auto}
  </style>
</head>
<body>
  <h1>今彩539下期候選號碼</h1>
  <p id="reference">正在取得台灣彩券開獎資料…</p>
  <div class="balls" id="candidates"></div>
  <h2>最近 10 期開獎號碼</h2>
  <div class="history"><table>
    <thead><tr><th>日期</th><th>期別</th><th>開獎號碼</th></tr></thead>
    <tbody id="history"></tbody>
  </table></div>
  <div class="card">
    <strong>計算方式</strong>
    <p class="muted">星期六第 3 個號碼取前一個、原號碼、後一個；第 5 個號碼取減 20、減 10、原號碼。合併去重後保留 1 至 39。</p>
  </div>
  <p class="muted" id="status"></p>
  <p class="muted">候選號碼僅供參考，不代表能提高中獎機率。資料來源：<a href="https://www.taiwanlottery.com/">台灣彩券官網 API</a>。</p>
  <script>
    const apiUrl = ${JSON.stringify(API_URL)};
    const weekdays = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
    const formatNumber = (number) => String(number).padStart(2, "0");
    async function loadDraws() {
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Taipei", year: "numeric", month: "2-digit"
      }).formatToParts(new Date());
      const year = Number(parts.find((part) => part.type === "year").value);
      const month = Number(parts.find((part) => part.type === "month").value);
      const endMonth = year + "-" + String(month).padStart(2, "0");
      const previous = new Date(Date.UTC(year, month - 2, 1));
      const startMonth = previous.getUTCFullYear() + "-" + String(previous.getUTCMonth() + 1).padStart(2, "0");
      const query = new URLSearchParams({ month: startMonth, endMonth: endMonth, pageNum: "1", pageSize: "10" });
      const response = await fetch(apiUrl + "?period&" + query.toString(), { headers: { Accept: "*/*" } });
      if (!response.ok) throw new Error("台灣彩券 API 回應錯誤（HTTP " + response.status + "）");
      const payload = await response.json();
      if (payload.rtCode !== 0 || !Array.isArray(payload.content?.daily539Res)) {
        throw new Error(payload.rtMsg || "台灣彩券 API 回傳格式不符合預期");
      }

      const records = payload.content.daily539Res.map((record) => ({
        date: String(record.lotteryDate || "").slice(0, 10),
        period: record.period,
        numbers: Array.isArray(record.drawNumberSize) ? record.drawNumberSize.map(Number) : [],
      })).filter((record) => /^\\d{4}-\\d{2}-\\d{2}$/.test(record.date) && record.numbers.length === 5)
        .sort((a, b) => b.date.localeCompare(a.date));
      const reference = records.find((record) => new Date(record.date + "T00:00:00Z").getUTCDay() === 6);
      if (!reference) throw new Error("找不到最近一期星期六的開獎資料");

      const third = reference.numbers[2];
      const fifth = reference.numbers[4];
      const candidates = [...new Set([third - 1, third, third + 1, fifth - 20, fifth - 10, fifth]
        .filter((number) => Number.isInteger(number) && number >= 1 && number <= 39))]
        .sort((a, b) => a - b);
      document.querySelector("#reference").textContent = "依據 " + reference.date + "（第 " + reference.period + " 期）星期六開獎號碼：" + reference.numbers.map(formatNumber).join("、");
      const candidateList = document.querySelector("#candidates");
      candidateList.replaceChildren(...candidates.map((number) => {
        const ball = document.createElement("span");
        ball.className = "ball";
        ball.textContent = formatNumber(number);
        return ball;
      }));
      const historyTable = document.querySelector("#history");
      historyTable.replaceChildren(...records.slice(0, 10).map((record) => {
        const weekday = weekdays[new Date(record.date + "T00:00:00Z").getUTCDay()];
        const row = document.createElement("tr");
        const date = document.createElement("td");
        date.textContent = record.date + "（" + weekday + "）";
        const period = document.createElement("td");
        period.textContent = record.period;
        const numbers = document.createElement("td");
        numbers.textContent = record.numbers.map(formatNumber).join("、");
        row.append(date, period, numbers);
        return row;
      }));
    }

    loadDraws().catch((error) => {
      document.querySelector("#status").textContent = "載入開獎資料失敗：" + error.message;
    });
  </script>
</body>
</html>`;
}

