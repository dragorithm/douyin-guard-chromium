<img src="../../assets/icon.svg" width="96" alt="Douyin Guard" />

# 抖音衛士 · Douyin Guard for Chromium

[English (UK)](../../README.md) | **粵語（粵港澳）**

**抖音衛士**係一款畀 Chromium 系瀏覽器用嘅輕量級擴充功能。佢會攔截 `www.douyin.com` 嘗試開啟其他程式嘅常見請求，減少「要開啟 xdg-open 嗎？」呢類提示。裝好之後重新整理網頁就用得。

## 點樣安裝？

1. 喺 GitHub Releases 下載 `douyin-guard-chromium-<version>-<build>.zip`，解壓去一個會長期保留嘅資料夾。
2. 開啟 `chrome://extensions/` (Chrome / ungoogled-chromium) / `edge://extensions/` (Edge) / `brave://extensions/` (Brave)，打開「開發人員模式」，撳「載入未封裝項目」（Load unpacked）。
3. 揀有 `manifest.json` 嘅資料夾，再重新整理已經開咗嘅抖音分頁。
4. 想移除嘅話，喺擴充功能管理頁撳「移除」，再重新整理分頁。

粵語只用喺呢份 README。擴充功能嘅名稱同簡介會跟瀏覽器介面語言顯示英式英文、簡體中文或者繁體中文，配對唔到就用英式英文。

## 瀏覽器同測試者

- Edge: AI
- Chrome: AI
- ungoogled-chromium: 205645484+dragorithm@users.noreply.github.com
- Brave: 205645484+dragorithm@users.noreply.github.com

AI 喺 GNU/Linux 用本機模擬網頁測試 `bytedance://test`。

## 針對邊種提示？

你用 Brave 開抖音網頁版嗰陣，可能會見到「要開啟 xdg-open 嗎？」。抖音衛士會喺 Brave 彈出確認視窗之前攔截請求。登入提示、廣告同驗證碼就唔會處理。

![開關擴充功能之後，瀏覽器點樣處理同一條連結](../images/request.svg)

以下兩張截圖都係用 Brave 測試。測試工具喺抖音網址載入**本機模擬頁面**，等擴充功能可以認到個域名。測試用咗虛構協議，冇載入真正嘅抖音網頁。

**停用咗**，撳條連結就會彈出確認視窗。

![Brave 問你開唔開 xdg-open](../images/off.png)

**啟用咗**，再撳同一條連結，畫面冇變。

![測試頁面冇彈出確認視窗](../images/on.png)

## 點樣攔截？

睇吓 [manifest.json](../../extension/manifest.json)。Brave 會喺 `document_start` 將 [guard.js](../../extension/guard.js) 注入 `https://www.douyin.com/*` 嘅主執行環境，包括符合條件嘅子框架同相關空白框架。

假設網頁執行 `frame.src = 'bytedance://test'`，`external()` 會先拆解網址。`bytedance:` 唔喺允許清單入面，所以指令碼會跳過呢次設定。換成 `/jingxuan` 就會沿用網頁嘅 `https:`，照常開啟。

| 入口                                        | 遇到未獲准嘅協議點處理     |
| ------------------------------------------- | -------------------------- |
| 撳連結或者撳滑鼠中鍵                        | 取消預設動作，停止傳播事件 |
| Navigation API                              | 如果可以取消，就取消導覽   |
| `window.open()`                             | 傳回 `null`                |
| iframe 嘅 `src` 或 `setAttribute('src', …)` | 跳過設定                   |

允許清單包括 `http:`、`https:`、`about:`、`blob:`、`data:`、`javascript:`、`mailto:` 同 `tel:`。解析唔到嘅網址會放行。電郵同電話連結仍然可以開啟其他程式。擴充功能唔會判斷網址安唔安全，亦未必攔到其他框架、瀏覽器本身或者網頁改寫函數之後發出嘅請求。

擴充功能唔會發出網絡請求、儲存瀏覽紀錄或者更改系統設定。你自己撳嘅連結都可能被攔截。想開桌面版，可以先停用擴充功能，再重新整理網頁。

## 建置同測試

喺 GNU/Linux 準備好 Node.js 24、pnpm 11.25.0、Bash、Info-ZIP 同 GNU Coreutils，再喺項目根目錄執行以下指令。

```sh
pnpm install --frozen-lockfile
pnpm check
pnpm test
pnpm build
(cd dist && sha256sum -c *.zip.sha256)
```

解壓 `dist/douyin-guard-chromium-<version>-<build>.zip` 就可以試用，亦可以直接載入 [extension](../../extension/)。Sharp 會用 [SVG 圖示](../../assets/icon.svg) 產生各個尺寸嘅 PNG，Git 會忽略 `extension/icons/`。建置會喺 `dist/` 產生 ZIP 同對應嘅 `.sha256` 檔案；版本號嚟自清單，建置序號喺本機預設係 `0`，喺 GitHub Actions 就係工作流程執行編號。

[單元測試](../../tests/guard.test.js)會模擬瀏覽器介面，檢查邊啲連結會被攔截、邊啲會放行。

### 喺真正嘅抖音網頁驗證

用同一個 Brave 設定檔、網址同 Shields 設定。先停用擴充功能，重新整理網頁，睇吓有冇提示。有就撳「取消」。再啟用擴充功能，重複相同步驟，最後停用多一次，睇吓提示會唔會再出現。

如果第一次已經冇提示，就未能判斷攔截有冇效。我哋仲未確認抖音目前用緊邊個協議。

## 格式、拼字同發布

`pnpm check` 會檢查格式、英式英文拼字、依賴許可證同連結（要先裝 lychee）。`pnpm format` 會套用 Prettier 格式，跳過擴充功能原始碼。CSpell 仍然會檢查原始碼。

開發工具見[開發依賴說明](DEPENDENCIES.md)。

將成個項目連埋 `.github` 放喺儲存庫根目錄。啟用 GitHub Actions，畀發布工作寫入儲存庫內容嘅權限。[工作流程](../../.github/workflows/release.yml)會用內置權杖。

- 推送分支或者開拉取請求時，CI 會檢查格式、拼字、翻譯鍵、依賴許可證同連結，再測試同打包。檢查失敗就唔會發布。
- 推送去預設分支，包括只改文件，都會喺檢查通過後發布一個安裝包同對應嘅 SHA-256 校驗檔。推送標籤唔會重複建置。
- 發布標籤同壓縮檔名去掉 `.zip` 後綴一樣，所以新嘅工作流程執行唔使改清單版本都可以發布。擴充功能版本維持 `1.0`。手動載入嘅版本要自己更新。

## AI 使用披露

呢個項目用咗大型語言模型，喺開發者指導下生成程式碼、測試同文件。模型亦按內容將改動分批提交，仲寫埋提交說明。

## 授權

項目採用 [Apache 2.0](../../LICENSE)。[圖示](../../assets/icon.svg)喺 [Garuda Technology 嘅原圖](https://www.svgrepo.com/svg/452114/tiktok)加咗紅色交叉。原圖採用 [MIT 授權](../../extension/ICON-LICENCE.txt)。
