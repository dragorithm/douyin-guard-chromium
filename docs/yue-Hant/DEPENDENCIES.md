[粵語 README](README.md)

# 開發依賴說明

項目要求所有依賴都符合自由同開源軟件 (FOSS) 原則

## 許可證檢查

執行 `pnpm check:licenses` 檢查依賴許可證係咪都喺 [free-licenses.toml](../../scripts/free-licenses.toml) 白名單入面。

## 分類

### 開發工具

- [prettier](#prettier)
- [cspell](#cspell)
- [@cspell/dict-en-gb](#cspelldict-en-gb)
- [sharp](#sharp)
- [smol-toml](#smol-toml)

## prettier

程式碼格式化工具，統一縮排、換行同引號等程式碼風格

## cspell

英文拼字檢查工具，檢查程式碼、註解同文件入面嘅拼字錯誤

## @cspell/dict-en-gb

英式英文詞庫，畀 CSpell 提供英式英文詞彙支援

## sharp

圖像處理工具，將 SVG 來源圖示轉換成瀏覽器擴充功能需要嘅唔同尺寸 PNG 圖示

## smol-toml

TOML 解析工具，用嚟讀取自由許可證白名單設定
