<img src="assets/icon.svg" width="96" alt="Douyin Guard" />

# Douyin Guard for Chromium

**English (UK)** | [简体中文](docs/zh-CN/README.md) | [繁體中文](docs/zh-TW/README.md) | [粵語（粵港澳）](docs/yue-Hant/README.md)

**Douyin Guard for Chromium** is a lightweight browser extension that blocks common attempts by `www.douyin.com` to launch desktop applications. It works automatically once you reload the page.

The extension makes no network requests, stores no browsing data and leaves the operating system’s protocol handlers alone. It can also block a link you deliberately click. Disable it and reload the tab if you want to launch the desktop client.

## Installation

1. Download `douyin-guard-chromium-<version>-<build>.zip` from the repository’s latest GitHub Release and extract it into a permanent folder. If you have the source, run `pnpm install --frozen-lockfile` and `pnpm icons` before loading the [extension](extension/) directory.
2. Open `chrome://extensions/` (Chrome / ungoogled-chromium) / `edge://extensions/` (Edge) / `brave://extensions/` (Brave), enable **Developer mode** and choose **Load unpacked**.
3. Select the directory containing `manifest.json`. The browser selects the extension name and description using its interface language.
4. Reload any open Douyin tabs. To uninstall, choose **Remove** on the extensions page and reload those tabs.

## Browsers and testers

- Edge: AI
- Chrome: AI
- ungoogled-chromium: 205645484+dragorithm@users.noreply.github.com
- Brave: 205645484+dragorithm@users.noreply.github.com

AI tests used a local simulation on GNU/Linux with `bytedance://test`.

## Which prompt does this target?

Look for **Open xdg-open?** above the page in Brave on GNU/Linux. Brave asks whether it may pass a link to a desktop application. Douyin Guard intercepts the request before the dialogue appears. Sign-in prompts, adverts and verification forms on the page are outside its scope.

![How a custom link click reaches Brave with the guard off and stops with it on](docs/images/request.svg)

### The same click with and without the extension

Both screenshots show Brave running a **local test page** served by the test harness at the Douyin URL. The address bar lets the extension match its usual host. The test uses a fictional protocol and does not load the live site.

**Extension disabled.** Clicking the test link brings up Brave’s confirmation dialogue.

![Brave asking whether www.douyin.com may open xdg-open](docs/images/off.png)

**Extension enabled.** Clicking the same link leaves the test page visible without the dialogue.

![The same test page remains visible after the click](docs/images/on.png)

## Languages

The extension appears as **Douyin Guard for Chromium** in British English (`en_GB`), **抖音卫士（Chromium 版）** in Simplified Chinese (`zh_CN`) and **抖音衛士（Chromium 版）** in Traditional Chinese (`zh_TW`). British English is the fallback.

To add a language, copy [the English catalogue](extension/_locales/en_GB/messages.json) to `extension/_locales/<locale>/messages.json` and translate the message values. The build checks the keys and packages each catalogue automatically.

## How it works

Start with [manifest.json](extension/manifest.json). The browser injects [guard.js](extension/guard.js) at `document_start` in the page’s main JavaScript world. This lets the script wrap functions used by page code. The match pattern covers HTTPS on `www.douyin.com`, including matching frames and eligible related blank frames.

Imagine a page setting `frame.src = 'bytedance://test'`. The replacement setter calls `external()`, which resolves the URL against the document’s base address. The resulting scheme, `bytedance:`, falls outside the allowlist, so the setter skips the assignment. Try tracing `/jingxuan` instead. It inherits `https:` from the page and reaches the original setter.

| Entry point                              | What happens to a blocked URL                                          |
| ---------------------------------------- | ---------------------------------------------------------------------- |
| Link click or auxiliary click            | The capture listener cancels the default action and stops propagation. |
| Navigation API                           | The listener cancels the navigation if the event is cancellable.       |
| `window.open()`                          | The wrapper returns `null`.                                            |
| Iframe `src` or `setAttribute('src', …)` | The wrapper skips the assignment.                                      |

The allowlist contains `http:`, `https:`, `about:`, `blob:`, `data:`, `javascript:`, `mailto:` and `tel:`. Parsing failures pass through. Mail and telephone links may still launch applications. The script does not assess whether a URL is safe. Other frames, browser actions and page code that replaces the wrappers can escape these checks.

## Build and test

Use Node.js 24, pnpm 11.25.0, Bash, Info-ZIP (`zip` and `unzip`) and GNU Coreutils on GNU/Linux. Edit [assets/icon.svg](assets/icon.svg) to change the icon. Each build uses Sharp to generate the PNG sizes listed in the manifest. Git ignores the generated files in `extension/icons/`.

```sh
pnpm install --frozen-lockfile
pnpm test
pnpm build
(cd dist && sha256sum -c *.zip.sha256)
```

The [unit tests](tests/guard.test.js) use simulated browser interfaces to check which links the extension blocks or allows.

The build runs the tests, packages the extension, icons and licences, checks the ZIP and writes a SHA-256 checksum. It writes `douyin-guard-chromium-<version>-<build>.zip` and the matching `.sha256` file to `dist/`. The version comes from the manifest; the build number defaults to `0` locally and is set to the workflow run number in GitHub Actions. You can load the extracted archive using the steps above.

### Check the behaviour on the live site

Use the same Brave profile, URL and Shields settings for both runs. Disable the extension, reload the page and record whether the dialogue appears. Choose **Cancel** if prompted. Enable the extension, reload and repeat the same actions. Disable it once more to see whether the prompt returns.

If the first run produces no prompt, the comparison is inconclusive. Earlier tests reproduced the dialogue in Brave on GNU/Linux using simulated pages. The live site’s current behaviour and the exact scheme behind the original prompt remain unverified.

## Formatting and spelling

Use Node.js 24, pnpm 11.25.0 and lychee for development. Run `pnpm install --frozen-lockfile`, then `pnpm check` to check formatting, British English spelling, dependency licences and links. Run `pnpm format` to apply Prettier. The original extension files are excluded from formatting to preserve their exact contents. CSpell still checks them.

See [development dependencies](DEPENDENCIES.md) for the tools used for development.

## Publish from GitHub

Place this project’s **contents** at the repository root, including the hidden `.github` directory. Enable GitHub Actions and allow the release job to write repository contents. The [workflow](.github/workflows/release.yml) uses the built-in GitHub token. No personal token is required.

- Branch pushes and pull requests check formatting, spelling, dependency licences and links before building. Any check can stop the build. CI leaves files unchanged. Successful builds upload the ZIP and checksum as a workflow artefact.
- Each successful push to the default branch also publishes a GitHub Release at the pushed commit. This includes documentation changes. Tag pushes do not trigger another build.
- The release tag is the archive name without `.zip`, so a fresh workflow run can publish without editing the manifest version. The extension version remains `1.0`. Unpacked installations require manual updates.

To verify the first release, open **Actions → Build and release**, check both jobs, then download both assets from **Releases** and run `sha256sum -c *.zip.sha256` in their directory.

## AI disclosure

Under developer guidance, a large language model generated code, tests and documentation for this project. It also organised changes into commits and wrote commit messages.

## Licence

Distributed under the [Apache Licence, Version 2.0](LICENSE).

The [icon](assets/icon.svg) adapts [artwork by Garuda Technology](https://www.svgrepo.com/svg/452114/tiktok) with a red cross. The original artwork is covered by the [MIT licence](extension/ICON-LICENCE.txt).
