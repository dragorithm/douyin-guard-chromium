<img src="assets/icon.svg" width="96" alt="Douyin Guard" />

# Douyin Guard for Chromium

**English (UK)** | [简体中文](docs/zh-CN/README.md) | [繁體中文](docs/zh-TW/README.md) | [粵語（粵港澳）](docs/yue-Hant/README.md)

**Douyin Guard for Chromium** is a lightweight browser extension.

It blocks common attempts by `www.douyin.com` to launch desktop applications.

It works automatically once you reload the page.

The extension makes no network requests, stores no browsing data and leaves the operating system’s protocol handlers alone.

It can also block a link you deliberately click.

Disable it and reload the tab if you want to launch the desktop client.

## Installation

1. Download `douyin-guard-chromium-<version>-<build>.zip` from the repository’s latest GitHub Release.

    Extract it into a permanent folder.

    If you have the source, run `pnpm install --frozen-lockfile` and `pnpm icons` before loading the [extension](extension/) directory.

2. Open `chrome://extensions/` (Chrome / ungoogled-chromium), `edge://extensions/` (Edge) or `brave://extensions/` (Brave).

    Enable **Developer mode** and choose **Load unpacked**.

3. Select the directory containing `manifest.json`.

    The browser selects the extension name and description using its interface language.

4. Reload any open Douyin tabs.

    To uninstall, choose **Remove** on the extensions page and reload those tabs.

## Browsers and testers

- Edge: AI
- Chrome: AI
- ungoogled-chromium: 205645484+dragorithm@users.noreply.github.com
- Brave: 205645484+dragorithm@users.noreply.github.com

AI tests used a local simulation on GNU/Linux with `bytedance://test`.

## Which prompt does this target?

Look for **Open xdg-open?** above the page in Brave on GNU/Linux.

Brave asks whether it may pass a link to a desktop application.

Douyin Guard intercepts the request before the dialogue appears.

Sign-in prompts, adverts and verification forms on the page are outside its scope.

![How a custom link click reaches Brave with the guard off and stops with it on](docs/images/request.svg)

### The same click with and without the extension

Both screenshots show Brave running a **local test page** served by the test harness at the Douyin URL.

The address bar lets the extension match its usual host.

The test uses a fictional protocol and does not load the live site.

**Extension disabled.** Clicking the test link brings up Brave’s confirmation dialogue.

![Brave asking whether www.douyin.com may open xdg-open](docs/images/off.png)

**Extension enabled.** Clicking the same link leaves the test page visible without the dialogue.

![The same test page remains visible after the click](docs/images/on.png)

## Languages

The extension appears in British English (`en_GB`) as **Douyin Guard for Chromium**.

It appears in Simplified Chinese (`zh_CN`) as **抖音卫士（Chromium 版）**.

It appears in Traditional Chinese (`zh_TW`) as **抖音衛士（Chromium 版）**.

British English is the fallback.

## How it works

Start with [manifest.json](extension/manifest.json).

The browser injects [guard.js](extension/guard.js) at `document_start` in the page’s main JavaScript world.

This lets the script wrap functions used by page code.

The match pattern covers HTTPS on `www.douyin.com`, including matching frames and eligible related blank frames.

Imagine a page setting `frame.src = 'bytedance://test'`.

The replacement setter calls `external()`, which resolves the URL against the document’s base address.

The resulting scheme, `bytedance:`, falls outside the allowlist, so the setter skips the assignment.

Try tracing `/jingxuan` instead.

It inherits `https:` from the page and reaches the original setter.

| Entry point                              | What happens to a blocked URL                                          |
| ---------------------------------------- | ---------------------------------------------------------------------- |
| Link click or auxiliary click            | The capture listener cancels the default action and stops propagation. |
| Navigation API                           | The listener cancels the navigation if the event is cancellable.       |
| `window.open()`                          | The wrapper returns `null`.                                            |
| Iframe `src` or `setAttribute('src', …)` | The wrapper skips the assignment.                                      |

The allowlist contains `http:`, `https:`, `about:`, `blob:`, `data:`, `javascript:`, `mailto:` and `tel:`.

Parsing failures pass through.

Mail and telephone links may still launch applications.

The script does not assess whether a URL is safe.

Other frames, browser actions and page code that replaces the wrappers can escape these checks.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for build and test instructions, formatting, licence and link checks, and publishing.

## AI disclosure

Under developer guidance, a large language model generated code, tests and documentation for this project.

It also organised changes into commits and wrote commit messages.

## Licence

Distributed under the [Apache Licence, Version 2.0](LICENSE).

The [icon](assets/icon.svg) adapts [artwork by Garuda Technology](https://www.svgrepo.com/svg/452114/tiktok) with a red cross.

The original artwork is covered by the [MIT licence](extension/ICON-LICENCE.txt).
