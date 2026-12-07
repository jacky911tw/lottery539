# 今彩539 Cloudflare Worker

此 Worker 使用 JavaScript，依最近一期星期六的開獎號碼，套用原本簡化的候選號碼規則。

- `/`：顯示候選號碼網頁與最近 10 期開獎號碼
- `/api`：回傳目前伺服器端無法直連官網 API 的說明；開獎頁面會由訪客瀏覽器直接讀取官方資料

資料透過台灣彩券官網今彩539 API 取得；查詢月份會自動涵蓋上個月至本月，實際開獎資訊以台灣彩券公告為準。

## 部署

1. 安裝並登入 Cloudflare Wrangler。
2. 在此資料夾執行 `wrangler deploy`。
3. Wrangler 顯示部署網址後，開啟網址查看候選號碼與最近 10 期開獎資料。因官網拒絕 Worker 的伺服器端請求，`/api` 僅回傳限制說明。

設定檔為 `wrangler.toml`，Worker 入口為 `worker.js`。
