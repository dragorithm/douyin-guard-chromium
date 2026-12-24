<img src="../../assets/icon.svg" width="96" alt="Douyin Guard" />

# 抖音卫士 · Douyin Guard for Chromium

[English (UK)](../../README.md) | **简体中文**

**抖音卫士**是一款适用于 Chromium 系浏览器的轻量级扩展。它拦截 `www.douyin.com` 上常见的外部应用唤起请求，减少「要打开 xdg-open 吗？」这类弹窗。安装后刷新页面即可生效。

扩展不会发送网络请求、保存浏览记录或修改系统的协议关联。它也会拦截你主动点击的某些链接。如果想打开桌面客户端，请先停用扩展并刷新页面。

## 安装方法

1. 从 GitHub Releases 下载最新的 `douyin-guard-chromium-<version>-<build>.zip`，解压到长期保留的文件夹。如果使用源码，请在项目根目录依次运行 `pnpm install --frozen-lockfile` 和 `pnpm icons`，再加载 [extension](../../extension/) 目录。
2. 打开 `chrome://extensions/` (Chrome / ungoogled-chromium) / `edge://extensions/` (Edge) / `brave://extensions/` (Brave)，开启「开发者模式」，选择「加载已解压的扩展程序」。
3. 选择包含 `manifest.json` 的文件夹，刷新已打开的抖音标签页。
4. 如需卸载，在扩展管理页面点击「移除」，然后刷新页面。

## 测试浏览器与测试者

- Edge: AI
- Chrome: AI
- ungoogled-chromium: 205645484+dragorithm@users.noreply.github.com
- Brave: 205645484+dragorithm@users.noreply.github.com

AI 测试在 GNU/Linux 本地模拟页面上使用 `bytedance://test`。

## 针对哪种弹窗？

当网页尝试打开外部应用时，Brave 可能会询问「要打开 xdg-open 吗？」。扩展在浏览器显示这个确认框之前拦截请求。它不会处理网页内的登录提示、广告或验证码。

![扩展关闭时浏览器收到请求，开启时脚本取消点击](../images/request.svg)

### 同一个链接，分别点击两次

以下两张截图来自 GNU/Linux 上的 Brave。测试工具在抖音网址下提供了**本地模拟页面**，让扩展可以匹配域名。测试使用虚构的协议，没有加载抖音线上内容。

**关闭扩展**后，点击测试链接，Brave 弹出确认框。

![Brave 询问是否允许 www.douyin.com 打开 xdg-open](../images/off.png)

**开启扩展**后，点击同一链接，页面保持原样，没有弹出确认框。

![开启扩展后仍可看到测试页面](../images/on.png)

## 语言支持

扩展名称和说明随浏览器界面语言切换。支持英式英语（`en_GB`）、简体中文（`zh_CN`）和繁体中文（`zh_TW`）。如果没有匹配的翻译，默认显示英式英语。

添加新语言时，将[英文语言文件](../../extension/_locales/en_GB/messages.json)复制到 `extension/_locales/<locale>/messages.json`，只翻译各项的 `message` 值。构建脚本会检查翻译键并打包所有语言文件。

## 拦截原理

从 [manifest.json](../../extension/manifest.json) 开始。浏览器在 `document_start` 阶段，将 [guard.js](../../extension/guard.js) 注入页面的主执行环境。脚本可以包装网页调用的函数。匹配范围为 `https://www.douyin.com/*`，包括匹配的子框架和符合条件的关联空白框架。

假设网页执行 `frame.src = 'bytedance://test'`。脚本会调用 `external()`，以页面地址为基准解析链接。`bytedance:` 不在允许列表中，因此脚本跳过赋值。如果改成 `/jingxuan`，相对路径会继承页面的 `https:` 协议，脚本就会调用原来的设置函数。

| 入口                                        | 遇到不允许的协议时                   |
| ------------------------------------------- | ------------------------------------ |
| 普通点击或鼠标中键点击链接                  | 在捕获阶段取消默认行为，停止事件传播 |
| Navigation API                              | 如果导航事件可以取消，就取消导航     |
| `window.open()`                             | 返回 `null`                          |
| iframe 的 `src` 或 `setAttribute('src', …)` | 跳过赋值                             |

允许的协议包括 `http:`、`https:`、`about:`、`blob:`、`data:`、`javascript:`、`mailto:` 和 `tel:`。解析失败时脚本会放行。邮件和电话链接仍可能打开外部应用。脚本不会判断链接是否安全，也无法覆盖其他框架、浏览器自身的操作或网页重新替换函数的情况。

## 构建与测试

在 GNU/Linux 上准备 Node.js 24、pnpm 11.25.0、Bash、Info-ZIP（`zip` 和 `unzip`）及 GNU Coreutils。在项目根目录运行以下命令。

```sh
pnpm install --frozen-lockfile
pnpm test
pnpm build
(cd dist && sha256sum -c *.zip.sha256)
```

[单元测试](../../tests/guard.test.js)通过模拟浏览器接口，检查哪些链接会被拦截或放行。

构建时，Sharp 从 [SVG 图标](../../assets/icon.svg)生成清单指定尺寸的 PNG。Git 忽略 `extension/icons/`。构建脚本运行测试，将扩展、图标和许可文件打包，检查 ZIP 并生成 SHA-256 校验文件。构建在 `dist/` 中生成 `douyin-guard-chromium-<version>-<build>.zip` 及对应的 `.sha256` 文件。版本号取自清单，构建序号在本地默认为 `0`，在 GitHub Actions 中取自工作流运行编号。

### 在真实网站上验证

保持 Brave 用户配置、网址和 Shields 设置一致。先停用扩展并刷新，记录是否出现弹窗，出现时选择「取消」。然后启用扩展，刷新并重复操作。最后再次停用，观察弹窗是否恢复。

如果第一轮没有弹窗，就无法判断拦截是否有效。模拟测试已复现弹窗，线上网站目前的行为和原始弹窗对应的协议仍待确认。

## 格式和拼写

开发时使用 Node.js 24、pnpm 11.25.0 和 lychee。安装依赖后，运行 `pnpm check` 检查代码格式、英式英语拼写、依赖许可证和链接。运行 `pnpm format` 应用 Prettier 格式。Prettier 会跳过扩展源码，CSpell 仍会检查这些文件。

开发工具见[开发依赖说明](DEPENDENCIES.md)。

## 通过 GitHub 发布

将项目内容放在仓库根目录，包含隐藏的 `.github` 目录。启用 GitHub Actions，允许发布任务写入仓库内容。[工作流](../../.github/workflows/release.yml)使用内置令牌，无需个人令牌。

- 推送分支或提交拉取请求时，CI 先检查格式、拼写、依赖许可证和链接。检查失败会停止构建，CI 不会修改文件。成功后上传 ZIP 和校验文件。
- 推送到默认分支并通过检查后，自动发布 GitHub Release。仅修改文档也会触发发布，推送标签不会重复构建。
- 发布标签与压缩包名称去掉 `.zip` 后缀后一致，因此新的工作流运行无需修改清单版本即可发布。扩展版本仍为 `1.0`，手动加载的扩展需要手动更新。

首次发布后，在 **Actions → Build and release** 确认两项任务均已成功。从 **Releases** 下载两个附件，在下载目录运行 `sha256sum -c *.zip.sha256`。

## AI 使用披露

本项目使用大语言模型，在开发者指导下生成了代码、测试和文档。模型还将改动按内容分组提交，并撰写了提交说明。

## 许可证

项目采用 [Apache 2.0 许可证](../../LICENSE)。

[项目图标](../../assets/icon.svg)在 [Garuda Technology 的原图](https://www.svgrepo.com/svg/452114/tiktok)上添加了红叉。原图采用 [MIT 许可证](../../extension/ICON-LICENCE.txt)。
