魔法學院 3D 車站初始化錯誤修正版

更新內容：修正車站資料結構。車站動畫資料原本只保存 beacon 與 phase，進度更新卻把它當成 THREE.Group 使用 visible 與 scale，導致 setScalar 讀取 undefined 並中斷 3D 初始化。現在同時保存 station mesh 與 beacon，解鎖時正確控制車站群組。

上傳方式：解壓縮後，將全部檔案上傳到 GitHub Pages 專案根目錄並覆蓋同名檔案。不要刪除瀏覽器資料。
