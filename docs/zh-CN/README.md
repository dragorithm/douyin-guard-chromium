<img src="../../assets/icon.svg" width="96" alt="Douyin Guard" />

# 抖音卫士 · Douyin Guard for Chromium

[English (UK)](../../README.md) | **简体中文**

**抖音卫士**是一款适用于 Chromium 系浏览器的轻量级扩展。

它拦截 `www.douyin.com` 上常见的外部应用唤起请求，减少「要打开 xdg-open 吗？」这类弹窗。

安装后刷新页面即可生效。

扩展不会发送网络请求、保存浏览记录或修改系统的协议关联。

它也会拦截你主动点击的某些链接。

如果想打开桌面客户端，请先停用扩展并刷新页面。

## 安装方法

1. 从 GitHub Releases 下载最新的 `douyin-guard-chromium-<version>-<build>.zip`，解压到长期保留的文件夹。

    如果使用源码，请先运行 `pnpm install --frozen-lockfile` 和 `pnpm icons`。

    然后加载 [extension](../../extension/) 目录。

2. 打开 `chrome://extensions/` (Chrome / ungoogled-chromium)、`edge://extensions/` (Edge) 或 `brave://extensions/` (Brave)。

    开启「开发者模式」，选择「加载已解压的扩展程序」。

3. 选择包含 `manifest.json` 的文件夹，刷新已打开的抖音标签页。
4. 如需卸载，在扩展管理页面点击「移除」，然后刷新页面。

## 测试浏览器与测试者

- Edge: AI
- Chrome: AI
- ungoogled-chromium: 205645484+dragorithm@users.noreply.github.com
- Brave: 205645484+dragorithm@users.noreply.github.com

AI 测试在 GNU/Linux 本地模拟页面上使用 `bytedance://test`。

## 针对哪种弹窗？

当网页尝试打开外部应用时，Brave 可能会询问「要打开 xdg-open 吗？」。

扩展在浏览器显示这个确认框之前拦截请求。

它不会处理网页内的登录提示、广告或验证码。

![扩展关闭时浏览器收到请求，开启时脚本取消点击](../images/request.svg)

### 同一个链接，分别点击两次

以下两张截图来自 GNU/Linux 上的 Brave。

测试工具在抖音网址下提供了**本地模拟页面**，让扩展可以匹配域名。

测试使用虚构的协议，没有加载抖音线上内容。

**关闭扩展**后，点击测试链接，Brave 弹出确认框。

![Brave 询问是否允许 www.douyin.com 打开 xdg-open](../images/off.png)

**开启扩展**后，点击同一链接，页面保持原样，没有弹出确认框。

![开启扩展后仍可看到测试页面](../images/on.png)

## 语言支持

扩展名称和说明随浏览器界面语言切换。

支持英式英语（`en_GB`）、简体中文（`zh_CN`）和繁体中文（`zh_TW`）。

如果没有匹配的翻译，默认显示英式英语。

## 拦截原理

从 [manifest.json](../../extension/manifest.json) 开始。

浏览器在 `document_start` 阶段，将 [guard.js](../../extension/guard.js) 注入页面的主执行环境。

脚本可以包装网页调用的函数。

匹配范围为 `https://www.douyin.com/*`，包括匹配的子框架和符合条件的关联空白框架。

假设网页执行 `frame.src = 'bytedance://test'`。

脚本会调用 `external()`，以页面地址为基准解析链接。

`bytedance:` 不在允许列表中，因此脚本跳过赋值。

如果改成 `/jingxuan`，相对路径会继承页面的 `https:` 协议，脚本就会调用原来的设置函数。

| 入口                                        | 遇到不允许的协议时                   |
| ------------------------------------------- | ------------------------------------ |
| 普通点击或鼠标中键点击链接                  | 在捕获阶段取消默认行为，停止事件传播 |
| Navigation API                              | 如果导航事件可以取消，就取消导航     |
| `window.open()`                             | 返回 `null`                          |
| iframe 的 `src` 或 `setAttribute('src', …)` | 跳过赋值                             |

允许的协议包括 `http:`、`https:`、`about:`、`blob:`、`data:`、`javascript:`、`mailto:` 和 `tel:`。

解析失败时脚本会放行。

邮件和电话链接仍可能打开外部应用。

脚本不会判断链接是否安全，也无法覆盖其他框架、浏览器自身的操作或网页重新替换函数的情况。

## 参与贡献

构建、测试、格式检查、许可证检查、链接检查和发布说明见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## AI 使用披露

本项目使用大语言模型，在开发者指导下生成了代码、测试和文档。

模型还将改动按内容分组提交，并撰写了提交说明。

## 许可证

项目采用 [Apache 2.0 许可证](../../LICENSE)。

[项目图标](../../assets/icon.svg)在 [Garuda Technology 的原图](https://www.svgrepo.com/svg/452114/tiktok)上添加了红叉。

原图采用 [MIT 许可证](../../extension/ICON-LICENCE.txt)。
