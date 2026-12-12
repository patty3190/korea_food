# 당산곶 Dangsan-got — 韓食餐廳形象網站

서울 영등포구 당산로51길 1 1층 的韓式料理餐廳介紹網站，支援 **한국어 / English / 中文 / 日本語** 四種語言切換。

## 怎麼看網頁
- 在 Finder 裡雙擊 `index.html`，或在 VS Code 用「Open with Live Server」開啟。
- 線上版：發佈在 Cloudflare Pages。

## 檔案
- `index.html` — 網頁內容
- `style.css` — 樣式
- `script.js` — 語言切換與菜單資料

## 發佈到 Cloudflare Pages
網址：https://dangsangot.pages.dev

重新發佈：把 index.html、style.css、script.js 複製到一個暫存資料夾（例如 public），再執行：

    npx wrangler pages deploy public --project-name dangsangot --branch main

（舊的 Workers 網址 https://korea-food.fly-dance.workers.dev 仍存在，用 `npx wrangler deploy` 更新。）
