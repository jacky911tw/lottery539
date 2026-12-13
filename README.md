# 今彩539候選號碼

以 Cloudflare Workers 執行的簡易今彩539候選號碼頁面。頁面依固定規則計算候選號碼，並顯示最近 10 期開獎號碼。

靜態頁面位於 [`public/index.html`](./public/index.html)，由 Cloudflare Workers Static Assets 提供。

## 線上版本

- 網頁：[lottery539.jacky.me.uk](https://lottery539.jacky.me.uk/)
- 程式碼：[GitHub 專案](https://github.com/jacky911tw/lottery539)

## 候選號碼規則

以最近一期星期六開獎號碼為基準：

1. 取第 3 個開獎號碼，計算「號碼 − 1、原號碼、號碼 + 1」。
2. 取第 5 個開獎號碼，計算「號碼 − 20、號碼 − 10、原號碼」。
3. 合併兩組結果、去除重複，移除小於 1 或大於 39 的號碼，再由小到大排列。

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

部署設定位於 [`wrangler.toml`](./wrangler.toml)，靜態頁面檔案位於 [`public/index.html`](./public/index.html)。
