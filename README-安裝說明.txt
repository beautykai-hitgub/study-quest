小四期末考闖關 APP｜iPhone 安裝說明

這是一個 PWA 網頁 APP 原始檔包，包含：
- index.html：複習 APP
- manifest.webmanifest：PWA 設定
- sw.js：離線快取
- icon-*.png：APP 圖示

重要：iPhone 不能直接從 ZIP 安裝 PWA。必須先把整個資料夾部署到 HTTPS 網址。

簡易部署方式（GitHub Pages）：
1. 在 GitHub 建立一個新的 Public repository。
2. 將 ZIP 解壓縮，把裡面的所有檔案上傳到 repository 根目錄。
3. 進入 repository 的 Settings → Pages。
4. 在 Build and deployment 選 Deploy from a branch，Branch 選 main、資料夾選 /(root)，按 Save。
5. 等待 GitHub Pages 顯示網站網址（https://...）。
6. 用 iPhone 的 Safari 開啟該網址。
7. 點 Safari「分享」→「加入主畫面」→「加入」。

使用與資料：
- 打卡紀錄自動保存在該 iPhone 的 Safari 網站資料（localStorage）。
- 若清除 Safari 網站資料、改用其他瀏覽器或換手機，紀錄不會自動同步。
- 建議不要清除該網站的瀏覽資料。
- PWA 離線快取需首次連線成功載入後才可使用。
