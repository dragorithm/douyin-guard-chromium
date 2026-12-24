[English (UK)](../../CONTRIBUTING.md) | **繁體中文**

# 貢獻指南

## 新增語言

新增新語言時，複製[英文語言檔案](../../extension/_locales/en_GB/messages.json)，只翻譯各項的 `message` 值。

將檔案儲存為 `extension/_locales/<locale>/messages.json`。

構建指令碼會檢查翻譯鍵並打包所有語言檔案。

## 建置與測試

在 GNU/Linux 上，構建與測試需要 Node.js、pnpm、Bash、Info-ZIP（`zip` 和 `unzip`）及 GNU Coreutils。

在專案根目錄執行以下命令。

```sh
pnpm install --frozen-lockfile
pnpm test
pnpm build
(cd dist && sha256sum -c *.zip.sha256)
```

[單元測試](../../tests/guard.test.js)透過模擬瀏覽器介面，檢查哪些連結會被攔截或放行。

構建時，Sharp 從 [SVG 圖示](../../assets/icon.svg)生成清單指定尺寸的 PNG。

Git 忽略 `extension/icons/`。

構建指令碼執行測試，將擴充功能、圖示和許可檔案打包，檢查 ZIP 並生成 SHA-256 校驗檔案。

構建會在 `dist/` 中產生 `douyin-guard-chromium-<version>-<build>.zip` 及對應的 `.sha256` 檔案。

版本號取自清單，構建序號透過 `BUILD_NUMBER` 傳入，GitHub Actions 會將其設為工作流程執行編號。

可以按照 [README](README.md) 中的安裝步驟載入解壓後的檔案。

### 在真實網站上驗證

保持 Brave 使用者配置、網址和 Shields 設定一致。

先停用擴充功能並重新整理，記錄是否出現彈出視窗，出現時選擇「取消」。

然後啟用擴充功能，重新整理並重復操作。

最後再次停用，觀察彈出視窗是否恢復。

如果第一輪沒有彈出視窗，就無法判斷攔截是否有效。

模擬測試已復現彈出視窗，線上網站目前的行為和原始彈出視窗對應的協議仍待確認。

## 格式和拼寫

開發時使用 Node.js、pnpm 和 lychee。

安裝依賴後，執行 `pnpm check` 檢查程式碼格式、英式英語拼寫、依賴許可證和連結。

執行 `pnpm format` 應用 Prettier 格式。

Prettier 會跳過擴充功能原始碼，CSpell 仍會檢查這些檔案。

開發工具見[開發依賴說明](DEPENDENCIES.md)。

## 文件

不要在文件中寫入容易過期的內容，例如目前軟體的具體版本號。

請說明如何從專案設定取得這些值，或使用佔位符。

## 透過 GitHub 釋出

將專案內容放在儲存庫根目錄，包含隱藏的 `.github` 目錄。

啟用 GitHub Actions，允許釋出任務寫入儲存庫內容。

[工作流](../../.github/workflows/release.yml)使用內建令牌，無需個人令牌。

- 推送分支或提交拉取請求時，CI 先檢查格式、拼寫、依賴許可證和連結。

    檢查失敗會停止構建，CI 不會修改檔案。

    成功後上傳 ZIP 和校驗檔案。

- 推送到預設分支並透過檢查後，自動釋出 GitHub Release。

    僅修改文件也會觸發釋出。

    推送標籤不會重複構建。

- 釋出標籤與壓縮檔名稱去掉 `.zip` 後綴後一致，因此新的工作流程執行無需修改清單版本即可釋出。

    手動載入的擴充功能需要手動更新。

首次釋出後，在 **Actions → Build and release** 確認兩項任務均已成功。

從 **Releases** 下載兩個附件，在下載目錄執行 `sha256sum -c *.zip.sha256`。
