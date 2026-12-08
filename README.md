# 今彩539候選號碼

以 Cloudflare Workers 執行的簡易今彩539候選號碼頁面。頁面由訪客的瀏覽器讀取台灣彩券官網資料，依固定規則計算候選號碼並顯示最近 10 期開獎號碼。台灣彩券官網拒絕 Worker 的伺服器端請求，因此 `/api` 目前回傳 503 限制說明，不提供開獎 JSON。

靜態頁面位於 [`public/index.html`](./public/index.html)，由 Cloudflare Workers Static Assets 提供；`worker.js` 僅處理 `/api` 路徑。

## 線上版本

- 網頁：[lottery539.jacky.me.uk](https://lottery539.jacky.me.uk/)
- 程式碼：[GitHub 專案](https://github.com/jacky911tw/lottery539)

## 候選號碼規則

以最近一期星期六的五個開獎號碼為依據：

1. 第三個號碼取前一個、原號碼、後一個。
2. 取第五個號碼減 20、減 10、原號碼。
3. 合併兩組號碼，去除重複，排除 1 至 39 以外的數字，再由小到大排列。

這是固定規則產生的候選號碼，不代表能提高中獎機率。

## 資料來源

開獎資料由[台灣彩券官網今彩539 API](https://api.taiwanlottery.com/TLCAPIWeB/Lottery/Daily539Result)提供。查詢月份會自動設為上個月（`month`）至本月（`endMonth`）；實際開獎結果請以[台灣彩券官方公告](https://www.taiwanlottery.com.tw/)為準。

## 本機開發與部署

需求：Node.js 與 pnpm。

```sh
pnpm install
pnpm exec wrangler login
pnpm exec wrangler dev
pnpm exec wrangler deploy
```

部署設定位於 [`wrangler.toml`](./wrangler.toml)，Worker 入口為 [`worker.js`](./worker.js)。開獎頁面會由訪客的瀏覽器直接讀取台灣彩券官網 API；`/api` 的伺服器端請求目前會被官網拒絕（HTTP 403）。
