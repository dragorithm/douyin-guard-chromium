<img src="../../assets/icon.svg" width="96" alt="Douyin Guard" />

# 抖音衛士 · Douyin Guard for Chromium

[English (UK)](../../README.md) | **繁體中文**

**抖音衛士**是適用於 Chromium 系瀏覽器的輕量級擴充功能。

它會攔截 `www.douyin.com` 上常見的外部應用程式啟動請求，減少「要開啟 xdg-open 嗎？」這類提示。

安裝後重新整理網頁即可生效。

擴充功能不會傳送網路請求、儲存瀏覽記錄或修改系統的協議關聯。

它也會攔截你主動點選的某些連結。

如果想開啟桌面客戶端，請先停用擴充功能並重新整理頁面。

## 安裝方式

1. 從 GitHub Releases 下載最新的 `douyin-guard-chromium-<version>-<build>.zip`，解壓到長期保留的資料夾。

    如果使用原始碼，請先執行 `pnpm install --frozen-lockfile` 和 `pnpm icons`。

    然後載入 [extension](../../extension/) 目錄。

2. 開啟 `chrome://extensions/` (Chrome / ungoogled-chromium)、`edge://extensions/` (Edge) 或 `brave://extensions/` (Brave)。

    開啟「開發者模式」，選擇「載入已解壓的擴充功能」。

3. 選擇包含 `manifest.json` 的資料夾，重新整理已開啟的抖音分頁。
4. 如需解除安裝，在擴充功能管理頁面點選「移除」，然後重新整理頁面。

## 測試瀏覽器與測試者

- Edge: AI
- Chrome: AI
- ungoogled-chromium: 205645484+dragorithm@users.noreply.github.com
- Brave: 205645484+dragorithm@users.noreply.github.com

AI 測試在 GNU/Linux 本機模擬頁面上使用 `bytedance://test`。

## 針對哪種彈出視窗？

當網頁嘗試開啟外部應用時，Brave 可能會詢問「要開啟 xdg-open 嗎？」。

擴充功能在瀏覽器顯示這個確認框之前攔截請求。

它不會處理網頁內的登入提示、廣告或驗證碼。

![擴充功能關閉時瀏覽器收到請求，開啟時指令碼取消點選](../images/request.svg)

### 同一個連結，分別點選兩次

以下兩張截圖來自 GNU/Linux 上的 Brave。

測試工具在抖音網址下提供了**本地模擬頁面**，讓擴充功能可以匹配域名。

測試使用虛構的協議，沒有載入抖音線上內容。

**關閉擴充功能**後，點選測試連結，Brave 彈出確認框。

![Brave 詢問是否允許 www.douyin.com 開啟 xdg-open](../images/off.png)

**開啟擴充功能**後，點選同一連結，頁面保持原樣，沒有彈出確認框。

![開啟擴充功能後仍可看到測試頁面](../images/on.png)

## 語言支援

擴充功能名稱和說明隨瀏覽器介面語言切換。

支援英式英語（`en_GB`）、簡體中文（`zh_CN`）和繁體中文（`zh_TW`）。

如果沒有匹配的翻譯，預設顯示英式英語。

## 攔截原理

從 [manifest.json](../../extension/manifest.json) 開始。

瀏覽器在 `document_start` 階段，將 [guard.js](../../extension/guard.js) 注入頁面的主執行環境。

指令碼可以包裝網頁呼叫的函式。

匹配範圍為 `https://www.douyin.com/*`，包括匹配的子框架和符合條件的關聯空白框架。

假設網頁執行 `frame.src = 'bytedance://test'`。

指令碼會呼叫 `external()`，以頁面地址為基準解析連結。

`bytedance:` 不在允許列表中，因此指令碼跳過賦值。

如果改成 `/jingxuan`，相對路徑會繼承頁面的 `https:` 協議，指令碼就會呼叫原來的設定函式。

| 入口                                        | 遇到不允許的協議時                   |
| ------------------------------------------- | ------------------------------------ |
| 普通點選或滑鼠中鍵點選連結                  | 在捕獲階段取消預設行為，停止事件傳播 |
| Navigation API                              | 如果導航事件可以取消，就取消導航     |
| `window.open()`                             | 返回 `null`                          |
| iframe 的 `src` 或 `setAttribute('src', …)` | 跳過賦值                             |

允許的協議包括 `http:`、`https:`、`about:`、`blob:`、`data:`、`javascript:`、`mailto:` 和 `tel:`。

解析失敗時指令碼會放行。

郵件和電話連結仍可能開啟外部應用程式。

指令碼不會判斷連結是否安全，也無法覆蓋其他框架、瀏覽器自身的操作或網頁重新替換函式的情況。

## 參與貢獻

建置、測試、格式檢查、許可證檢查、連結檢查和釋出說明見 [CONTRIBUTING.md](CONTRIBUTING.md)。

## AI 使用揭露

本專案使用大型語言模型，在開發者指導下產生了程式碼、測試和文件。

模型也將變更依內容分組提交，並撰寫了提交訊息。

## 授權條款

專案採用 [Apache 2.0 授權條款](../../LICENSE)。

[專案圖示](../../assets/icon.svg)在 [Garuda Technology 的原圖](https://www.svgrepo.com/svg/452114/tiktok)上新增了紅叉。

原圖採用 [MIT 授權條款](../../extension/ICON-LICENCE.txt)。
