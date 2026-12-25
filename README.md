# Dolce Vita 阿福家網站（初版）

2026-12-25 Liu 指示開始。已定案：先無網域、Cloudflare 免費發佈、程式放 GitHub、
訂單表單進 Google 試算表、LINE 官方帳號尚未串接。

## 目前狀態
- index.html：首頁介紹＋8 個品項卡＋訂購表單（本機可開，圖片在 images/）
- 品項清單.md：粉專品項統計（含蒐集限制，2025 年完整清單拿不到，見檔案說明）
- 訂單試算表「Dolce Vita 阿福家 訂單」已建立，表頭已設：
  https://docs.google.com/spreadsheets/d/1T5MuIgz1GfnrqY0h1fUUjvyAbF1BTiOwAmgZoGIzdgs/edit
- apps-script.gs：訂單接收程式，尚未部署（需 Liu 登入 Google 授權部署）

## 卡住、需要 Liu 本人做的
1. GitHub：未登入。需註冊/登入並授權（帳密不交給 Muse），之後 Muse 建 repo 推程式。
2. Cloudflare：未登入、wrangler 未裝（Muse 可裝）。需註冊/登入並授權，之後 Muse 部署到免費子網域。
3. Apps Script 部署：需 Liu 登入 Google 按部署授權，拿到網址填入 index.html 的 ORDER_ENDPOINT，表單才會真的進試算表。

## 待太太確認
- 各品項正式品名與價格（目前多數標「價格請私訊確認」，只有聖誕麵包 540/520 與黑芝麻核桃包 60 有來源）
- 運費/付款/退換、好評具名、保存期限（見給太太的三個問題清單）

## 多頁結構（2026-12-25 改版）
- index.html 首頁 / about.html 關於阿福家 / products.html 麵包品項（50 項）/ order.html 訂購流程＋表單 / contact.html 聯絡
- 共用 style.css，圖片在 images/。部署 Cloudflare Pages 時整包上傳此資料夾即可，網址路徑即各檔名。
- 單檔預覽版（僅首頁、圖片嵌入）在 ~/workspace/your_files/DolceVita阿福家網站.html，導覽連結需正式部署後才會換頁。
