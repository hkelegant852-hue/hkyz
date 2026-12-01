# 雅緻全屋定製 ELEGANT HK｜官方網站

> **最新官方網站（以後一律用呢個）：https://vip.hkelegant.top/**
> 舊 hkelegant.top／www.hkelegant.top／vip.dunhuagroup.com 停用。

## 品牌資料（2026-12 官網校準）

- 品牌全稱：雅緻全屋定製（統一用「定製」，動作／產品用「訂製傢俬」）
- 2014 年於屯門創立；東莞廠房直供，0 中間代理
- 門市：屯門石排頭路 5 號偉昌工業中心地下 I 鋪（石排輕鐵站對面）
- 服務熱線：+852 6580 0856｜WhatsApp：+852 6570 9697
- 電郵：hkelegant852@gmail.com
- 營業時間：週一至週六 09:00–19:00、週日 10:00–17:00
- 主標語：雅緻全屋定製｜香港裝修設計・免費上門度尺・淘寶代購上樓安裝
- 承諾：全港 18 區免費上門度尺、書面合約報價、完工驗收後收尾款、一年工程保固

## 收費與工期

| 項目 | 口徑 |
|---|---|
| 上門度尺／平面圖／書面報價 | 全港 18 區免費（離島個別地點另議） |
| 全屋裝修（一站式） | 一般 HK$80,000 起，工期約 4–8 週 |
| 局部翻新 | 按範圍報價，最快 1–2 週 |
| 報價有效期 | 發出日起 30 個曆日 |
| 三段付款 | 30% 訂金／50% 中期／20% 驗收後尾款 |

## AI 客服（已上線）

`index.html` 喺 `</body>` 前嵌入 `<script src='chat-widget.js'></script>`。
`chat-widget.js` 係純前端懸浮元件：右下角「AI 客服」→ 5 個分頁切換 Dify Web Chat。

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
- `chat-widget.js` — AI 客服懸浮元件 v2.1
- `images/` — 15 張網站圖片
- `CNAME` — 綁定 `vip.hkelegant.top`
- GitHub Pages：main branch / root，push 後自動更新

## BOT 框架

6 個營運 BOT（01–06）嘅完整 System Prompt、Dify DSL、三大知識庫同《2026-12 官網校準文檔》存放喺本地交付目錄 `bot-framework/`，未上傳至此 repo。
