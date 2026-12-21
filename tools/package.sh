#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
sh tools/build.sh
rm -rf release/stage-ext release/stage-ext-ff release/stage-portable release/stage-source
mkdir -p release/stage-ext release/stage-ext-ff release/stage-portable release/stage-source
# extension (Chrome/Edge)
cp -r extension/* release/stage-ext/
rm -f release/stage-ext/manifest.firefox.json
(cd release/stage-ext && zip -qr ../Actionify-Extension-0.5.0.zip .)
# extension (Firefox)
cp -r extension/* release/stage-ext-ff/
mv release/stage-ext-ff/manifest.firefox.json release/stage-ext-ff/manifest.json
(cd release/stage-ext-ff && zip -qr ../Actionify-Extension-Firefox-0.5.0.zip .)
# runner portable
cp release/stage-runner/ActionifyRunner.exe release/stage-runner/ActionifyRunner-x86.exe release/stage-portable/
cp native/ActionifyRunner.iss native/actionify.ico release/README-RUNNER.txt release/stage-portable/
cp LICENSE release/stage-portable/
(cd release/stage-portable && zip -qr ../ActionifyRunner-Portable-0.5.0.zip .)
# source
cp -r actionify.user.js demo.html README.md LICENSE icon.png screenshot.png screenshot-selection.png \
      extension native mac tests tools publish release/RELEASE-NOTES-v0.5.0.md .gitignore \
      release/stage-source/ 2>/dev/null || true
find release/stage-source -name '.private' -prune -exec rm -rf {} + 2>/dev/null || true
(cd release/stage-source && zip -qr ../Actionify-Source-0.5.0.zip .)
cp actionify.user.js release/actionify.user.js
cd release
sha256sum actionify.user.js Actionify-Extension-0.5.0.zip Actionify-Extension-Firefox-0.5.0.zip \
  ActionifyRunner-Portable-0.5.0.zip Actionify-Source-0.5.0.zip > SHA256SUMS.txt
ls -lh
cat SHA256SUMS.txt
