[English (UK)](../../CONTRIBUTING.md) | **简体中文**

# 贡献指南

## 添加语言

添加新语言时，复制[英文语言文件](../../extension/_locales/en_GB/messages.json)，只翻译各项的 `message` 值。

将文件保存为 `extension/_locales/<locale>/messages.json`。

构建脚本会检查翻译键并打包所有语言文件。

## 构建与测试

在 GNU/Linux 上，构建和测试需要 Node.js、pnpm、Bash、Info-ZIP（`zip` 和 `unzip`）及 GNU Coreutils。

在项目根目录运行以下命令。

```sh
pnpm install --frozen-lockfile
pnpm test
pnpm build
(cd dist && sha256sum -c *.zip.sha256)
```

[单元测试](../../tests/guard.test.js)通过模拟浏览器接口，检查哪些链接会被拦截或放行。

构建时，Sharp 从 [SVG 图标](../../assets/icon.svg)生成清单指定尺寸的 PNG。

Git 忽略 `extension/icons/`。

构建脚本运行测试，将扩展、图标和许可文件打包，检查 ZIP 并生成 SHA-256 校验文件。

构建在 `dist/` 中生成 `douyin-guard-chromium-<version>-<build>.zip` 及对应的 `.sha256` 文件。

版本号取自清单，构建序号通过 `BUILD_NUMBER` 传入，GitHub Actions 会将其设为工作流运行编号。

可以按照 [README](README.md) 中的安装步骤加载解压后的文件。

### 在真实网站上验证

保持 Brave 用户配置、网址和 Shields 设置一致。

先停用扩展并刷新，记录是否出现弹窗，出现时选择「取消」。

然后启用扩展，刷新并重复操作。

最后再次停用，观察弹窗是否恢复。

如果第一轮没有弹窗，就无法判断拦截是否有效。

模拟测试已复现弹窗，线上网站目前的行为和原始弹窗对应的协议仍待确认。

## 格式和拼写

开发时使用 Node.js、pnpm 和 lychee。

安装依赖后，运行 `pnpm check` 检查代码格式、英式英语拼写、依赖许可证和链接。

运行 `pnpm format` 应用 Prettier 格式。

Prettier 会跳过扩展源码，CSpell 仍会检查这些文件。

开发工具见[开发依赖说明](DEPENDENCIES.md)。

## 文档

不要在文档中写入容易过期的内容，例如当前软件的具体版本号。

请说明如何从项目配置中获取这些值，或使用占位符。

## 通过 GitHub 发布

将项目内容放在仓库根目录，包含隐藏的 `.github` 目录。

启用 GitHub Actions，允许发布任务写入仓库内容。

[工作流](../../.github/workflows/release.yml)使用内置令牌，无需个人令牌。

- 推送分支或提交拉取请求时，CI 先检查格式、拼写、依赖许可证和链接。

    检查失败会停止构建，CI 不会修改文件。

    成功后上传 ZIP 和校验文件。

- 推送到默认分支并通过检查后，自动发布 GitHub Release。

    仅修改文档也会触发发布。

    推送标签不会重复构建。

- 发布标签与压缩包名称去掉 `.zip` 后缀后一致，因此新的工作流运行无需修改清单版本即可发布。

    手动加载的扩展需要手动更新。

首次发布后，在 **Actions → Build and release** 确认两项任务均已成功。

从 **Releases** 下载两个附件，在下载目录运行 `sha256sum -c *.zip.sha256`。
