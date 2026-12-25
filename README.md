<p align="left"><img src="extension/icons/icon128.png" width="96" alt="Actionify icon"></p>

<div align="center">

<img src="icon.png" alt="Actionify icon" width="128" height="128">

# Actionify

**Don't just linkify it — actionify it.**

Plain text on any page becomes the right button: magnets open, addresses go to
Google Maps, obfuscated URLs repair themselves, program names open the program,
and scripts get a ▶ Run button that asks before it executes.

*Shternware by Merkosoft — software that shines.*

![version](https://img.shields.io/badge/version-0.5.0-blue)
![license](https://img.shields.io/badge/license-MIT-green)
![platform](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20browser-lightgrey)

<img src="screenshot.png" alt="Actionify demo page" width="760">

<img src="screenshot-selection.png" alt="Actionify selection action bar" width="760">

</div>

## What it detects

| Text on the page | Actionify adds |
|---|---|
| `magnet:?xt=urn:btih:…` and bare infohashes | Open magnet · Copy |
| PowerShell / Bash / CMD / Python code blocks | Copy · Download `.ps1/.sh/.bat/.py` · **▶ Run** · **Run as Admin**, with risk badges (`irm \| iex`, `curl \| sh`, `-EncodedCommand`, registry edits, recursive deletes) |
| **Any highlighted text** (selection mode) | Floating action bar with the right actions for the selection — run/copy/download a script, Maps for an address, call/WhatsApp a number, open a repaired link, open a program |
| Street addresses, intersections, Plus Codes, coordinates | Google Maps · Directions · Copy |
| Obfuscated URLs where links are banned: `hxxps://example[.]com`, `example dot com`, `www dot example dot com slash files`, `example[dot]com`, `example . net`, defanged IPs | Repaired clickable link · Copy repaired URL |
| Windows/Mac program & settings names: Control Panel, Device Manager, Task Manager, Registry Editor, `Settings > Bluetooth & devices > Printers & scanners`, System Settings, Activity Monitor… | Opens the settings page (`ms-settings:` / `x-apple.systempreferences:`) or the program via the native runner; copy-command fallback |
| Phone numbers, plain + obfuscated emails (`name [at] example [dot] com`) | Call · WhatsApp · Email · Copy |
| SHA256 hashes, CVEs, Windows paths, app links (`ms-settings:…`, `vscode://…`) | VirusTotal · NVD · Copy · Open |

Nothing ever auto-runs. Every execution goes through the native runner's own
confirmation dialog showing the **exact** script/command, the source page, and
risk flags — Cancel is always safe.

## Install

### 1. Userscript (easiest, every browser)
Install [Tampermonkey](https://www.tampermonkey.net/) or Violentmonkey, then
install `actionify.user.js` from the Releases page (or Greasy Fork / OpenUserJS
once listed). Auto-updates point at the canonical copy in this repo.

> Honest limit: a userscript **cannot execute local scripts** — browsers block
> it. Without the native runner, ▶ downloads a ready-to-run file and program
> buttons copy the command. With the runner installed, ▶ really runs.

### 2. Extension (Chrome / Edge / Firefox)
Download `Actionify-Extension-0.5.0.zip` (Firefox:
`Actionify-Extension-Firefox-0.5.0.zip`), unzip, then:
- Chrome/Edge: `chrome://extensions` → Developer mode → **Load unpacked**
- Firefox: `about:debugging#/runtime/this-firefox` → **Load Temporary Add-on**

The popup has per-type toggles and shows whether the native runner is
connected. Right-click any selection → **Actionify: actions for selection**.

### 3. Native runner (Windows — real ▶ Run)
Download `ActionifyRunner-Portable-0.5.0.zip`, unzip anywhere, run
`ActionifyRunner.exe` once and click **Yes** to register (extension native
messaging for Chrome/Edge/Firefox + the `actionify-run://` protocol for the
userscript). An Inno Setup installer script (`native/ActionifyRunner.iss`) is
included; the compiled Setup is pending a Windows/ISCC build — the portable
ZIP is the v0.5.0 Windows download.

The runner:
- confirms **every** run in its own dialog (exact code, source, risk flags)
- Run / Run as Admin (normal UAC prompt, only when you click it)
- PowerShell (`pwsh` or Windows PowerShell), CMD, Python, Bash via WSL or Git
  Bash — in Windows Terminal when available
- opens Control Panel / Device Manager / `regedit` / `ms-settings:` pages etc.
  (command allowlist; anything else must arrive as a fully-shown script)
- logs history to `%LOCALAPPDATA%\Actionify\history.log`
- never disables execution policy or any security feature; the only bypass is
  `-ExecutionPolicy Bypass` for the one confirmed `.ps1` file, disclosed in
  the dialog

### macOS
Userscript/extension work fully for linkifying and System Settings links.
For ▶ Run there is a shell helper (`mac/actionify-run.sh`, see `mac/README.md`)
— no compiled/signed Mac binary yet, and it is not yet tested on a real Mac.

## Demo
Open `demo.html` — it loads the userscript directly, no install needed.
Highlight text on it to see selection mode.

## Safety model
- **Never auto-run.** Page click → runner dialog → your explicit Run click.
- Risk flags are computed in the runner, not trusted from the page.
- Command-kind requests are allowlisted to known program/settings launchers.
- URI schemes are allowlisted (`ms-settings:`, `vscode:`, …); `file:` is refused.
- Run history is a local log file; nothing is sent anywhere.

## Verification (honest)

| Check | Status |
|---|---|
| Detector + selection tests (`node tests/test.js`) | ✅ 50/50 passing |
| JS syntax (`node --check`, all files) | ✅ |
| Extension manifests (JSON, Chrome + Firefox variants) | ✅ valid |
| Extension loads + injects + linkifies in headless Chromium | ✅ verified |
| Demo page + selection bar render (headless Chromium screenshots above) | ✅ verified |
| Native runner compiles (MinGW-w64, x64 + x86, static) | ✅ compiled |
| Native runner `--self-test` (parsing/allowlists/risks) | ⚠️ built in, not yet run — no Windows/Wine in the build environment |
| Real Windows run (dialog, UAC, WSL, Terminal) | ❌ not yet — next step is a real-Windows smoke test |
| Real Mac helper run | ❌ not yet |
| Chrome Web Store / Firefox AMO / Edge Add-ons listing | ❌ not submitted (Chrome Web Store needs a paid developer account — pending decision) |

## Develop
```sh
node tests/test.js     # detector + selection tests
sh tools/build.sh      # sync extension content script, compile runner x64+x86
```
One shared core: `actionify.user.js` is both the userscript and the extension
content script (`extension/content.js` is a build-time copy).

## License
MIT — see `LICENSE`. Actionify is a clean-room Linkify-style tool by
Shternware by Merkosoft.

<!-- latest-release:start -->
## Latest release: Actionify 0.5.0

Released 2026-12-21. [Release notes](https://gitlab.com/ibay770/actionify/-/releases/v0.5.0)

Downloads:
- [SHA256SUMS.txt](https://gitlab.com/-/project/90557695/uploads/10a886650951d6bb4676f01aa3eb8fd4/SHA256SUMS.txt)
- [Actionify-Source-0.5.0.zip](https://gitlab.com/-/project/90557695/uploads/9cabc19fa2d99549af778b9de2fc2945/Actionify-Source-0.5.0.zip)
- [ActionifyRunner-Portable-0.5.0.zip](https://gitlab.com/-/project/90557695/uploads/f9614b4fc6c46e97b972790b3464626e/ActionifyRunner-Portable-0.5.0.zip)
- [Actionify-Extension-Firefox-0.5.0.zip](https://gitlab.com/-/project/90557695/uploads/dd5c9579cbc855fbb682837bfcb2d9fa/Actionify-Extension-Firefox-0.5.0.zip)
- [Actionify-Extension-0.5.0.zip](https://gitlab.com/-/project/90557695/uploads/7886e24aaf32e766d1c790e5978da943/Actionify-Extension-0.5.0.zip)
- [actionify.user.js](https://gitlab.com/-/project/90557695/uploads/3758cf637e62fb4c118b2b4287752ab7/actionify.user.js)

<!-- latest-release:end -->

**Mirrors:** [GitHub](https://github.com/testednation/actionify) · [GitLab](https://gitlab.com/ibay770/actionify) · [GitFlic](https://gitflic.ru/project/ibay770/actionify)
