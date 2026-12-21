#!/bin/sh
# Actionify build: sync extension content script, compile native runner (x64+x86), package release ZIPs.
set -eu
cd "$(dirname "$0")/.."
cp actionify.user.js extension/content.js
node --check actionify.user.js
node --check extension/background.js
node --check extension/popup.js
node tests/test.js
python3 -m json.tool extension/manifest.json >/dev/null
python3 -m json.tool extension/manifest.firefox.json >/dev/null
mkdir -p release/stage-runner
x86_64-w64-mingw32-g++ -O2 -std=c++17 -static -o release/stage-runner/ActionifyRunner.exe \
  native/ActionifyRunner.cpp -lshell32 -ladvapi32 -luser32 -lgdi32
i686-w64-mingw32-g++ -O2 -std=c++17 -static -o release/stage-runner/ActionifyRunner-x86.exe \
  native/ActionifyRunner.cpp -lshell32 -ladvapi32 -luser32 -lgdi32
echo "built runner x64 + x86"
