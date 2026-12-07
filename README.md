# 今彩539候選號碼

以 Cloudflare Workers 執行的簡易今彩539候選號碼頁面。Worker 會取得最近一期星期六的開獎資料，依固定規則計算候選號碼，並顯示最近 10 期開獎號碼，提供網頁與 JSON 介面。

## 線上版本

- 網頁：[lottery539.jacky.me.uk](https://lottery539.jacky.me.uk/)
- JSON API：[lottery539.jacky.me.uk/api](https://lottery539.jacky.me.uk/api)
- `/api` 回應包含最近 10 期開獎日期、星期（`weekday`）、號碼（`recentDraws`）與候選號碼。

## 候選號碼規則

以最近一期星期六的五個開獎號碼為依據：

1. 第三個號碼取前一個、原號碼、後一個。
2. 第五個號碼取減 20、減 10、原號碼。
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

部署設定位於 [`wrangler.toml`](./wrangler.toml)，Worker 入口為 [`worker.js`](./worker.js)。部署後，Wrangler 會顯示 `workers.dev` 網址；在網址後加 `/api` 可取得 JSON。
