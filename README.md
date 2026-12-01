# 雅緻全屋定製 ELEGANT HK｜官方網站

> **最新官方網站（以後一律用呢個）：https://www.hkelegant.top/**
> 舊 `vip.hkelegant.top`／`vip.dunhuagroup.com` 已停用；`hkelegant.top` 自動跳轉 www。
> GitHub Pages：main branch / root；CNAME 綁 `www.hkelegant.top`。

## 品牌資料（2026-12 第二輪校準）

- 品牌全稱：雅緻全屋定製 ELEGANT HK（統一「定製」，動作／產品用「訂製傢俬」）
- 標語：全港 18 區免費上門度尺 · 一條龍全屋裝修與訂製傢俬 · 屯門門市＋東莞廠房支援
- 2014 年於屯門創立；東莞廠房直供，0 中間代理
- 門市：屯門石排頭路 5 號偉昌工業中心地下 I 鋪（石排輕鐵站對面）
- 服務熱線：+852 6580 0856｜WhatsApp：+852 6570 9697
- 電郵：hkelegant852@gmail.com
- 營業時間：週一至週六 09:00–19:00、週日 10:00–17:00
- 服務：全屋裝修、局部翻新、全屋訂製傢俬、空間規劃、浴室翻新、商業裝修、油漆翻新、淘寶代購＋香港運輸上樓安裝
- 承諾：全港 18 區免費上門度尺、書面合約報價、完工驗收後收尾款、一年工程保固

## 收費與工期

| 項目 | 口徑 |
|---|---|
| 上門度尺／平面圖／書面報價 | 全港 18 區免費（離島個別地點另議） |
| 全屋裝修 | 一般 HK$80,000 起，工期約 4–8 週 |
| 局部翻新 | 按範圍報價，最快 1–2 週 |
| 報價有效期 | 發出日起 30 個曆日 |
| 三段付款 | 30% 訂金／50% 中期／20% 驗收後尾款 |
| 取消／退訂 | 施工前 ≥14 日取消扣 HK$500 行政費退餘額；7–13 日取消訂金不設退還 |
| 一年保固 | 工程結構＋安裝手工；免責：人為損壞、長期浸水／白蟻、消耗件（燈泡、LED 燈帶、開關掣、密封膠條） |
| 淘寶代購 | 無最低消費、10–21 個工作天、單件 >150kg 不代購、220V 兩腳扁插要轉插、海運破損協助索賠但不代墊 |

## AI 客服（已上線 v2.2）

`index.html` 喺 `</body>` 前嵌入 `<script src='chat-widget.js'></script>`。
`chat-widget.js` 係純前端懸浮元件：右下角「雅緻 AI 客服」→ 5 個分頁切換 Dify Web Chat。

### 位置調整（v2.2，2026-12）

官網本身有 `.float-wa`（`right:22px; bottom:22px; z-index:95; 56×56` 圓形 WhatsApp 按鈕）同手機版 `.mobile-bar`（`bottom:0; z-index:96` 三欄 CTA bar）。舊版 AI 客服按鈕同 `.float-wa` 完全重疊、遮住下面嘅按鍵，v2.2 已按 Gemini 方案讓位：

| 元件 | 桌面（>520px） | 手機（≤520px） | z-index |
|---|---|---|---|
| `.float-wa` | 維持原位 | `right:14px; bottom:calc(70px + safe-area)` 48×48 | 95 |
| `.yz-btn` | `right:22px; bottom:90px` | `right:72px; bottom:calc(70px + safe-area)` 與 WA 並排 | 95 |
| `.yz-panel` | `right:22px; bottom:148px` | `left:12px; right:12px; bottom:calc(128px + safe-area)` | 120 |
| `.mobile-bar` | — | 維持 `bottom:0` | 96 |

手機版由 `chat-widget.js` 注入 `.float-wa` 嘅 `!important` override，唔使改 `index.html`。

### 5 個 Web Chat 入口

| # | BOT | Web Chat |
|---|---|---|
| 01 | 客服總控 | https://udify.app/chat/rEKJAmIjJRtewWTA |
| 02 | 售前報價 | https://udify.app/chat/yFHT6X2xAps3wT1J |
| 03 | 空間方案 | https://udify.app/chat/l8GjXtVj4yDEtby7 |
| 04 | 度尺排期 | https://udify.app/chat/8M4lM5SxhmAWRF1u |
| 05 | 售後跟進 | https://udify.app/chat/Qqo7TSmiaemAAOBw |

⚠️ 05 嘅 token 係 `...AAOBw`（字母 **O**），唔係 `...AACBw`（會 404）。

## 檔案結構

- `index.html` — 官網首頁（單檔，CSS／JS 內嵌，2062 行）
- `chat-widget.js` — AI 客服懸浮元件 v2.2
- `images/` — 15 張網站圖片
- `CNAME` — 綁定 `www.hkelegant.top`
- GitHub Pages：main branch / root，push 後自動更新

## BOT 框架

6 個營運 BOT（01–06）嘅完整 System Prompt、Dify DSL、三大知識庫、《2026-12 第二輪官網校準文檔》同交付控制台存放喺本地交付目錄 `bot-framework/`，未上傳至此 repo。

第二輪校準重點（依據瀏覽器 Gemini「雅緻全屋定製AI客服訓練方案」）：
1. 官網正名 `www.hkelegant.top`
2. 防重複提問／先盤點對話歷史／只推 1–2 個下一步／唔死卡稱呼
3. 補齊取消退訂、保固免責、淘寶 220V 兩腳扁插條款
4. 統一 CTA 與港式詞彙
