[English (UK)](../../CONTRIBUTING.md) | **粵語（粵港澳）**

# 貢獻指南

## 加語言

想加新語言，就複製[英文語言檔案](../../extension/_locales/en_GB/messages.json)，翻譯各項嘅 `message` 值。

將檔案儲存為 `extension/_locales/<locale>/messages.json`。

建置會檢查翻譯鍵，並自動打包每個語言檔案。

## 建置同測試

喺 GNU/Linux 上，建置同測試需要 Node.js、pnpm、Bash、Info-ZIP 同 GNU Coreutils。

再喺項目根目錄執行以下指令。

```sh
pnpm install --frozen-lockfile
pnpm check
pnpm test
pnpm build
(cd dist && sha256sum -c *.zip.sha256)
```

解壓 `dist/douyin-guard-chromium-<version>-<build>.zip` 就可以試用，亦可以直接載入 [extension](../../extension/)。

Sharp 會用 [SVG 圖示](../../assets/icon.svg) 產生各個尺寸嘅 PNG，Git 會忽略 `extension/icons/`。

建置會喺 `dist/` 產生 ZIP 同對應嘅 `.sha256` 檔案。

版本號嚟自清單，建置序號透過 `BUILD_NUMBER` 傳入，GitHub Actions 會將佢設為工作流程執行編號。

可以按照 [README](README.md) 入面嘅安裝步驟載入解壓後嘅檔案。

[單元測試](../../tests/guard.test.js)會模擬瀏覽器介面，檢查邊啲連結會被攔截、邊啲會放行。

### 喺真正嘅抖音網頁驗證

用同一個 Brave 設定檔、網址同 Shields 設定。

先停用擴充功能，重新整理網頁，睇吓有冇提示。

有就撳「取消」。

再啟用擴充功能，重複相同步驟，最後停用多一次，睇吓提示會唔會再出現。

如果第一次已經冇提示，就未能判斷攔截有冇效。

我哋仲未確認抖音目前用緊邊個協議。

## 格式同拼字

`pnpm check` 會檢查格式、英式英文拼字、依賴許可證同連結（要先裝 lychee）。

`pnpm format` 會套用 Prettier 格式，跳過擴充功能原始碼。

CSpell 仍然會檢查原始碼。

開發工具見[開發依賴說明](DEPENDENCIES.md)。

## 文件

唔好喺文件入面寫容易過期嘅內容，例如目前軟件嘅具體版本號。

請說明點樣由項目設定取得呢啲值，或者用佔位符。

## 透過 GitHub 發布

將成個項目連埋 `.github` 放喺儲存庫根目錄。

啟用 GitHub Actions，畀發布工作寫入儲存庫內容嘅權限。

[工作流程](../../.github/workflows/release.yml)會用內置權杖。

- 推送分支或者開拉取請求時，CI 會檢查格式、拼字、翻譯鍵、依賴許可證同連結，再測試同打包。

    檢查失敗就唔會發布。

- 推送去預設分支，包括只改文件，都會喺檢查通過後發布一個安裝包同對應嘅 SHA-256 校驗檔。

    推送標籤唔會重複建置。

- 發布標籤同壓縮檔名去掉 `.zip` 後綴一樣，所以新嘅工作流程執行唔使改清單版本都可以發布。

    手動載入嘅版本要自己更新。
