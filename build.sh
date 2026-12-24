#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
pnpm test
node scripts/index.js --generate-icons
rm -rf dist
mkdir -p dist
project=$(node -p "require('./package.json').name")
version=$(node -p "require('./extension/manifest.json').version")
build=${BUILD_NUMBER:-0}
archive="${project}-${version}-${build}.zip"
# Start with an empty archive so that previous builds cannot leave extra files.
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
(cd extension && zip -Xq "$tmp/$archive" manifest.json guard.js icons/*.png _locales/*/messages.json ICON-LICENCE.txt)
zip -Xqj "$tmp/$archive" LICENSE
unzip -t "$tmp/$archive"
mv "$tmp/$archive" dist/
(cd dist && sha256sum "$archive" > "$archive.sha256")

