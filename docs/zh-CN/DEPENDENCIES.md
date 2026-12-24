[简体中文 README](README.md)

# 开发依赖说明

项目要求所有依赖均符合自由及开源软件 (FOSS) 原则

## 许可证检查

运行 `pnpm check:licenses` 检查依赖许可证是否都位于 [free-licenses.toml](../../scripts/free-licenses.toml) 白名单中。

## 分类

### 开发工具

- [prettier](#prettier)
- [cspell](#cspell)
- [@cspell/dict-en-gb](#cspelldict-en-gb)
- [sharp](#sharp)
- [smol-toml](#smol-toml)

## prettier

代码格式化工具, 统一缩进、换行和引号等代码风格

## cspell

英文拼写检查工具, 检查代码、注释和文档中的拼写错误

## @cspell/dict-en-gb

英式英语词库, 为 CSpell 提供英式英语词汇支持

## sharp

图像处理工具, 将 SVG 源图转换为浏览器扩展所需的不同尺寸的 PNG 图标

## smol-toml

TOML 解析工具, 用于读取自由许可证白名单配置
