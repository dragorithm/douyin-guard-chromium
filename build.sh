#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
node --test tests/guard.test.cjs
node scripts/generate-icons.mjs
mkdir -p dist
archive=douyin-guard-chromium.zip
# Start with an empty archive so that previous builds cannot leave extra files.
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
(cd extension && zip -Xq "$tmp/$archive" manifest.json guard.js icons/*.png _locales/*/messages.json ICON-LICENCE.txt)
zip -Xqj "$tmp/$archive" LICENSE
unzip -t "$tmp/$archive"
mv "$tmp/$archive" dist/
(cd dist && sha256sum "$archive" > "$archive.sha256")

