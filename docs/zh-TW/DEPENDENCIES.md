[繁體中文 README](README.md)

# 開發依賴說明

專案要求所有依賴均符合自由及開源軟體 (FOSS) 原則

## 許可證檢查

執行 `pnpm check:licenses` 檢查依賴許可證是否都位於 [free-licenses.toml](../../scripts/free-licenses.toml) 白名單中。

## 分類

### 開發工具

- [prettier](#prettier)
- [cspell](#cspell)
- [@cspell/dict-en-gb](#cspelldict-en-gb)
- [sharp](#sharp)
- [smol-toml](#smol-toml)

## prettier

程式碼格式化工具，統一縮排、換行和引號等程式碼風格

## cspell

英文拼寫檢查工具，檢查程式碼、註解和文件中的拼寫錯誤

## @cspell/dict-en-gb

英式英語詞庫，為 CSpell 提供英式英語詞彙支援

## sharp

圖像處理工具，將 SVG 來源圖示轉換為瀏覽器擴充功能所需的不同尺寸 PNG 圖示

## smol-toml

TOML 解析工具，用於讀取自由許可證白名單設定
