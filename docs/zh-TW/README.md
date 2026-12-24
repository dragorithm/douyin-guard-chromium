<img src="../../assets/icon.svg" width="96" alt="Douyin Guard" />

# 抖音衛士 · Douyin Guard for Chromium

[English (UK)](../../README.md) | **繁體中文**

**抖音衛士**是適用於 Chromium 系瀏覽器的輕量級擴充功能。它會攔截 `www.douyin.com` 上常見的外部應用程式啟動請求，減少「要開啟 xdg-open 嗎？」這類提示。安裝後重新整理網頁即可生效。

擴充功能不會傳送網路請求、儲存瀏覽記錄或修改系統的協議關聯。它也會攔截你主動點選的某些連結。如果想開啟桌面客戶端，請先停用擴充功能並重新整理頁面。

## 安裝方式

1. 從 GitHub Releases 下載最新的 `douyin-guard-chromium-<version>-<build>.zip`，解壓到長期保留的資料夾。如果使用原始碼，請在專案根目錄依次執行 `pnpm install --frozen-lockfile` 和 `pnpm icons`，再載入 [extension](../../extension/) 目錄。
2. 開啟 `chrome://extensions/` (Chrome / ungoogled-chromium) / `edge://extensions/` (Edge) / `brave://extensions/` (Brave)，開啟「開發者模式」，選擇「載入已解壓的擴充功能」。
3. 選擇包含 `manifest.json` 的資料夾，重新整理已開啟的抖音分頁。
4. 如需解除安裝，在擴充功能管理頁面點選「移除」，然後重新整理頁面。

## 測試瀏覽器與測試者

- Edge: AI
- Chrome: AI
- ungoogled-chromium: 205645484+dragorithm@users.noreply.github.com
- Brave: 205645484+dragorithm@users.noreply.github.com

AI 測試在 GNU/Linux 本機模擬頁面上使用 `bytedance://test`。

## 針對哪種彈出視窗？

當網頁嘗試開啟外部應用時，Brave 可能會詢問「要開啟 xdg-open 嗎？」。擴充功能在瀏覽器顯示這個確認框之前攔截請求。它不會處理網頁內的登入提示、廣告或驗證碼。

![擴充功能關閉時瀏覽器收到請求，開啟時指令碼取消點選](../images/request.svg)

### 同一個連結，分別點選兩次

以下兩張截圖來自 GNU/Linux 上的 Brave。測試工具在抖音網址下提供了**本地模擬頁面**，讓擴充功能可以匹配域名。測試使用虛構的協議，沒有載入抖音線上內容。

**關閉擴充功能**後，點選測試連結，Brave 彈出確認框。

![Brave 詢問是否允許 www.douyin.com 開啟 xdg-open](../images/off.png)

**開啟擴充功能**後，點選同一連結，頁面保持原樣，沒有彈出確認框。

![開啟擴充功能後仍可看到測試頁面](../images/on.png)

## 語言支援

擴充功能名稱和說明隨瀏覽器介面語言切換。支援英式英語（`en_GB`）、簡體中文（`zh_CN`）和繁體中文（`zh_TW`）。如果沒有匹配的翻譯，預設顯示英式英語。

新增新語言時，將[英文語言檔案](../../extension/_locales/en_GB/messages.json)複製到 `extension/_locales/<locale>/messages.json`，只翻譯各項的 `message` 值。構建指令碼會檢查翻譯鍵並打包所有語言檔案。

## 攔截原理

從 [manifest.json](../../extension/manifest.json) 開始。瀏覽器在 `document_start` 階段，將 [guard.js](../../extension/guard.js) 注入頁面的主執行環境。指令碼可以包裝網頁呼叫的函式。匹配範圍為 `https://www.douyin.com/*`，包括匹配的子框架和符合條件的關聯空白框架。

假設網頁執行 `frame.src = 'bytedance://test'`。指令碼會呼叫 `external()`，以頁面地址為基準解析連結。`bytedance:` 不在允許列表中，因此指令碼跳過賦值。如果改成 `/jingxuan`，相對路徑會繼承頁面的 `https:` 協議，指令碼就會呼叫原來的設定函式。

| 入口                                        | 遇到不允許的協議時                   |
| ------------------------------------------- | ------------------------------------ |
| 普通點選或滑鼠中鍵點選連結                  | 在捕獲階段取消預設行為，停止事件傳播 |
| Navigation API                              | 如果導航事件可以取消，就取消導航     |
| `window.open()`                             | 返回 `null`                          |
| iframe 的 `src` 或 `setAttribute('src', …)` | 跳過賦值                             |

允許的協議包括 `http:`、`https:`、`about:`、`blob:`、`data:`、`javascript:`、`mailto:` 和 `tel:`。解析失敗時指令碼會放行。郵件和電話連結仍可能開啟外部應用程式。指令碼不會判斷連結是否安全，也無法覆蓋其他框架、瀏覽器自身的操作或網頁重新替換函式的情況。

## 建置與測試

在 GNU/Linux 上準備 Node.js 24、pnpm 11.25.0、Bash、Info-ZIP（`zip` 和 `unzip`）及 GNU Coreutils。在專案根目錄執行以下命令。

```sh
pnpm install --frozen-lockfile
pnpm test
pnpm build
(cd dist && sha256sum -c *.zip.sha256)
```

[單元測試](../../tests/guard.test.js)透過模擬瀏覽器介面，檢查哪些連結會被攔截或放行。

構建時，Sharp 從 [SVG 圖示](../../assets/icon.svg)生成清單指定尺寸的 PNG。Git 忽略 `extension/icons/`。構建指令碼執行測試，將擴充功能、圖示和許可檔案打包，檢查 ZIP 並生成 SHA-256 校驗檔案。構建會在 `dist/` 中產生 `douyin-guard-chromium-<version>-<build>.zip` 及對應的 `.sha256` 檔案。版本號取自清單，構建序號在本機預設為 `0`，在 GitHub Actions 中取自工作流程執行編號。

### 在真實網站上驗證

保持 Brave 使用者配置、網址和 Shields 設定一致。先停用擴充功能並重新整理，記錄是否出現彈出視窗，出現時選擇「取消」。然後啟用擴充功能，重新整理並重復操作。最後再次停用，觀察彈出視窗是否恢復。

如果第一輪沒有彈出視窗，就無法判斷攔截是否有效。模擬測試已復現彈出視窗，線上網站目前的行為和原始彈出視窗對應的協議仍待確認。

## 格式和拼寫

開發時使用 Node.js 24、pnpm 11.25.0 和 lychee。安裝依賴後，執行 `pnpm check` 檢查程式碼格式、英式英語拼寫、依賴許可證和連結。執行 `pnpm format` 應用 Prettier 格式。Prettier 會跳過擴充功能原始碼，CSpell 仍會檢查這些檔案。

開發工具見[開發依賴說明](DEPENDENCIES.md)。

## 透過 GitHub 釋出

將專案內容放在儲存庫根目錄，包含隱藏的 `.github` 目錄。啟用 GitHub Actions，允許釋出任務寫入儲存庫內容。[工作流](../../.github/workflows/release.yml)使用內建令牌，無需個人令牌。

- 推送分支或提交拉取請求時，CI 先檢查格式、拼寫、依賴許可證和連結。檢查失敗會停止構建，CI 不會修改檔案。成功後上傳 ZIP 和校驗檔案。
- 推送到預設分支並透過檢查後，自動釋出 GitHub Release。僅修改文件也會觸發釋出，推送標籤不會重複構建。
- 釋出標籤與壓縮檔名稱去掉 `.zip` 後綴後一致，因此新的工作流程執行無需修改清單版本即可釋出。擴充功能版本仍為 `1.0`，手動載入的擴充功能需要手動更新。

首次釋出後，在 **Actions → Build and release** 確認兩項任務均已成功。從 **Releases** 下載兩個附件，在下載目錄執行 `sha256sum -c *.zip.sha256`。

## AI 使用揭露

本專案使用大型語言模型，在開發者指導下產生了程式碼、測試和文件。模型也將變更依內容分組提交，並撰寫了提交訊息。

## 授權條款

專案採用 [Apache 2.0 授權條款](../../LICENSE)。

[專案圖示](../../assets/icon.svg)在 [Garuda Technology 的原圖](https://www.svgrepo.com/svg/452114/tiktok)上新增了紅叉。原圖採用 [MIT 授權條款](../../extension/ICON-LICENCE.txt)。
