<img src="../../assets/icon.svg" width="96" alt="Douyin Guard" />

# 抖音衛士 · Douyin Guard for Chromium

[English (UK)](../../README.md) | **粵語（粵港澳）**

**抖音衛士**係一款畀 Chromium 系瀏覽器用嘅輕量級擴充功能。

佢會攔截 `www.douyin.com` 嘗試開啟其他程式嘅常見請求，減少「要開啟 xdg-open 嗎？」呢類提示。

裝好之後重新整理網頁就用得。

## 點樣安裝？

1. 喺 GitHub Releases 下載 `douyin-guard-chromium-<version>-<build>.zip`，解壓去一個會長期保留嘅資料夾。
2. 開啟 `chrome://extensions/` (Chrome / ungoogled-chromium) / `edge://extensions/` (Edge) / `brave://extensions/` (Brave)。

    打開「開發人員模式」，再撳「載入未封裝項目」（Load unpacked）。

3. 揀有 `manifest.json` 嘅資料夾，再重新整理已經開咗嘅抖音分頁。
4. 想移除嘅話，喺擴充功能管理頁撳「移除」，再重新整理分頁。

粵語只用喺呢份 README。

擴充功能嘅名稱同簡介會跟瀏覽器介面語言顯示英式英文、簡體中文或者繁體中文，配對唔到就用英式英文。

## 瀏覽器同測試者

- Edge: AI
- Chrome: AI
- ungoogled-chromium: 205645484+dragorithm@users.noreply.github.com
- Brave: 205645484+dragorithm@users.noreply.github.com

AI 喺 GNU/Linux 用本機模擬網頁測試 `bytedance://test`。

## 針對邊種提示？

你用 Brave 開抖音網頁版嗰陣，可能會見到「要開啟 xdg-open 嗎？」。

抖音衛士會喺 Brave 彈出確認視窗之前攔截請求。

登入提示、廣告同驗證碼就唔會處理。

![開關擴充功能之後，瀏覽器點樣處理同一條連結](../images/request.svg)

以下兩張截圖都係用 Brave 測試。

測試工具喺抖音網址載入**本機模擬頁面**，等擴充功能可以認到個域名。

測試用咗虛構協議，冇載入真正嘅抖音網頁。

**停用咗**，撳條連結就會彈出確認視窗。

![Brave 問你開唔開 xdg-open](../images/off.png)

**啟用咗**，再撳同一條連結，畫面冇變。

![測試頁面冇彈出確認視窗](../images/on.png)

## 點樣攔截？

睇吓 [manifest.json](../../extension/manifest.json)。

Brave 會喺 `document_start` 將 [guard.js](../../extension/guard.js) 注入 `https://www.douyin.com/*` 嘅主執行環境。

注入範圍包括符合條件嘅子框架同相關空白框架。

假設網頁執行 `frame.src = 'bytedance://test'`，`external()` 會先拆解網址。

`bytedance:` 唔喺允許清單入面，所以指令碼會跳過呢次設定。

換成 `/jingxuan` 就會沿用網頁嘅 `https:`，照常開啟。

| 入口                                        | 遇到未獲准嘅協議點處理     |
| ------------------------------------------- | -------------------------- |
| 撳連結或者撳滑鼠中鍵                        | 取消預設動作，停止傳播事件 |
| Navigation API                              | 如果可以取消，就取消導覽   |
| `window.open()`                             | 傳回 `null`                |
| iframe 嘅 `src` 或 `setAttribute('src', …)` | 跳過設定                   |

允許清單包括 `http:`、`https:`、`about:`、`blob:`、`data:`、`javascript:`、`mailto:` 同 `tel:`。

解析唔到嘅網址會放行。

電郵同電話連結仍然可以開啟其他程式。

擴充功能唔會判斷網址安唔安全，亦未必攔到其他框架、瀏覽器本身或者網頁改寫函數之後發出嘅請求。

擴充功能唔會發出網絡請求、儲存瀏覽紀錄或者更改系統設定。

你自己撳嘅連結都可能被攔截。

想開桌面版，可以先停用擴充功能，再重新整理網頁。

## 參與貢獻

建置、測試、格式檢查、許可證檢查、連結檢查同發布說明見 [CONTRIBUTING.md](CONTRIBUTING.md)。

## AI 使用披露

呢個項目用咗大型語言模型，喺開發者指導下生成程式碼、測試同文件。

模型亦按內容將改動分批提交，仲寫埋提交說明。

## 授權

項目採用 [Apache 2.0](../../LICENSE)。

[圖示](../../assets/icon.svg)喺 [Garuda Technology 嘅原圖](https://www.svgrepo.com/svg/452114/tiktok)加咗紅色交叉。

原圖採用 [MIT 授權](../../extension/ICON-LICENCE.txt)。
