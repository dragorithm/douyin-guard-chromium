**English (UK)** | [简体中文](docs/zh-CN/CONTRIBUTING.md) | [繁體中文](docs/zh-TW/CONTRIBUTING.md) |
[粵語（粵港澳）](docs/yue-Hant/CONTRIBUTING.md)

# Contributing

## Adding a language

To add a language, copy [the English catalogue](extension/_locales/en_GB/messages.json) and translate its values.

Save it as `extension/_locales/<locale>/messages.json`.

The build checks the keys and packages each catalogue automatically.

## Build and test

The build and tests require Node.js, pnpm, Bash, Info-ZIP (`zip` and `unzip`) and GNU Coreutils on GNU/Linux.

Edit [assets/icon.svg](assets/icon.svg) to change the icon.

Each build uses Sharp to generate the PNG sizes listed in the manifest.

Git ignores the generated files in `extension/icons/`.

```sh
pnpm install --frozen-lockfile
pnpm test
pnpm build
(cd dist && sha256sum -c *.zip.sha256)
```

The [unit tests](tests/guard.test.js) use simulated browser interfaces to check which links the extension blocks or allows.

The build runs the tests, packages the extension, icons and licences, checks the ZIP and writes a SHA-256 checksum.

It writes `douyin-guard-chromium-<version>-<build>.zip` and the matching `.sha256` file to `dist/`.

The version comes from the manifest.

The build number is read from `BUILD_NUMBER`, which GitHub Actions sets to the workflow run number.

You can load the extracted archive using the installation steps in the [README](README.md).

### Check the behaviour on the live site

Use the same Brave profile, URL and Shields settings for both runs.

Disable the extension, reload the page and record whether the dialogue appears.

Choose **Cancel** if prompted.

Enable the extension, reload and repeat the same actions.

Disable it once more to see whether the prompt returns.

If the first run produces no prompt, the comparison is inconclusive.

Earlier tests reproduced the dialogue in Brave on GNU/Linux using simulated pages.

The live site’s current behaviour and the exact scheme behind the original prompt remain unverified.

## Formatting and spelling

Use Node.js, pnpm and lychee for development.

Run `pnpm install --frozen-lockfile`, then `pnpm check` to check formatting, British English spelling, dependency licences and links.

Run `pnpm format` to apply Prettier.

The original extension files are excluded from formatting to preserve their exact contents.

CSpell still checks them.

See [development dependencies](DEPENDENCIES.md) for the tools used for development.

## Documentation

Do not write content that easily becomes outdated, such as the current software’s specific version number.

Explain how to obtain the value from the project configuration instead, or use a placeholder.

## Publish from GitHub

Place this project’s **contents** at the repository root, including the hidden `.github` directory.

Enable GitHub Actions and allow the release job to write repository contents.

The [workflow](.github/workflows/release.yml) uses the built-in GitHub token.

No personal token is required.

- Branch pushes and pull requests check formatting, spelling, dependency licences and links before building.

    Any check can stop the build.

    CI leaves files unchanged.

    Successful builds upload the ZIP and checksum as a workflow artefact.

- Each successful push to the default branch also publishes a GitHub Release at the pushed commit.

    This includes documentation changes.

    Tag pushes do not trigger another build.

- The release tag is the archive name without `.zip`, so a fresh workflow run can publish without editing the manifest version.

    Unpacked installations require manual updates.

To verify the first release, open **Actions → Build and release** and check both jobs.

Download both assets from **Releases** and run `sha256sum -c *.zip.sha256` in their directory.
