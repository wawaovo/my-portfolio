# 張柏宇的個人網站

依照課堂實作製作的 HTML / CSS / JavaScript 個人網站，不需要安裝套件。

## 檔案

- index.html：文字內容、圖片路徑、聯絡資料
- styles.css：版面、顏色、手機版設計
- script.js：手機選單、照片顯示、複製聯絡帳號
- images/：放個人照片

## 第一步：放進 repository

解壓縮後，把 index.html、styles.css、script.js、README.md 和 images 資料夾
一起複製到 GitHub Desktop 的 my-portfolio 資料夾。
index.html 要和 README.md 在同一層。

## 第二步：預覽

雙擊 my-portfolio 裡的 index.html，用 Chrome 或 Edge 開啟。

## 第三步：加入自己的照片（作業必做）

1. 把個人照片放進 images 資料夾。
2. 若原照片是 JPG，命名為 profile.jpg。
3. 若原照片是 PNG，命名為 profile.png，並在 index.html 搜尋 img，
   把 src="./images/profile.jpg" 改為 src="./images/profile.png"。
4. 不要只把 PNG 的副檔名改成 JPG；使用照片原本的格式。
5. 儲存 HTML，在瀏覽器按 Ctrl+R。放好前網站會顯示「柏宇」文字頭像，
   這只是預覽用的替代顯示，作業完成前需要換成自己的照片。
6. 圖片檔名與 HTML 路徑的大小寫須完全相同。

Windows 顯示完整副檔名：檔案總管 → 檢視 → 顯示 → 副檔名。

## 第四步：修改文字與聯絡方式

用記事本或程式編輯器開啟 index.html，按 Ctrl+F 搜尋文字。
儲存後重新整理瀏覽器即可看見變更。

目前資料：
- 姓名：張柏宇
- 學校／科系：國防大學理工學院資訊工程學系
- 介紹：我是一位碩二生
- 興趣：打球
- 目標：碩士畢業
- Email：maxim04220211@gmail.com（開啟預設郵件程式）
- LINE ID：maxim0211（複製 ID）
- Discord：wawaovo（複製帳號）

LINE 與 Discord 的帳號名稱不等於可直接使用的個人頁面網址，
因此使用「複製」按鈕。複製後可在對應應用程式搜尋新增好友。
修改 LINE / Discord 時，請同時修改畫面文字與按鈕的 data-copy 值。

## 第五步：GitHub Desktop 提交與上傳

1. 確認 Current repository 是 my-portfolio。
2. 在左下 Summary 填入「建立個人網站」。
3. 按 Commit to main。
4. 按上方 Push origin。

## 第六步：Vercel 發布

若這個 repository 已經連接 Vercel，Push 後確認部署成功即可。
若還沒有連接：使用 GitHub 帳號登入 Vercel，新增專案並匯入 my-portfolio。
這份網站是原生靜態檔案，可選 Framework Preset: Other；
不需要自訂 Build Command，輸出使用專案根目錄。
實際設定依匯入頁面的自動偵測與介面顯示為準。

## 交作業前檢查

- 姓名正確。
- 自己的照片已從 images 本地路徑顯示。
- Email 可以開啟郵件程式。
- LINE 與 Discord 按鈕複製的帳號正確。
- 手機版導覽可開關。
- 已 Commit 並 Push。
- Vercel 網站可正常開啟，取得可繳交的網址。

字體使用 Google Fonts；無網路時會自動改用裝置字體，不影響主要功能。

