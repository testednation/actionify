# Actionify on macOS (v0.5.0 — shell helper tier)

Honest status: v0.5.0 ships a **compiled native runner for Windows** and a
**shell helper for macOS** (`actionify-run.sh`). There is no compiled/signed
Mac binary yet, and this helper is **not yet tested on a real Mac**.

What already works on Mac without any helper: the userscript/extension
linkifies everything, System Settings links open via
`x-apple.systempreferences:`, and program names copy their `open -a "…"`
command. The helper adds real ▶ Run for Bash/Python selections.

## Install the helper (manual, ~2 minutes)
1. Copy `actionify-run.sh` somewhere stable, e.g. `~/Actionify/actionify-run.sh`,
   and `chmod +x` it.
2. Open **Automator** → New **Application** → add **Run Shell Script**,
   set "Pass input: as arguments", script body:
   `~/Actionify/actionify-run.sh "$1"`
3. Save as **Actionify Runner.app** in Applications. To bind the
   `actionify-run://` URL scheme to it, add a `CFBundleURLTypes` entry with
   scheme `actionify-run` to the app's `Contents/Info.plist`, then run
   `lsregister -f "/Applications/Actionify Runner.app"`
   (`/System/Library/Frameworks/CoreServices.framework/Frameworks/LaunchServices.framework/Support/lsregister`).
4. Test from Terminal first:
   `~/Actionify/actionify-run.sh 'actionify-run://run?d=eyJraW5kIjoicGluZyJ9'`
   (ping payload — should do nothing harmful; script payloads always show a
   confirmation dialog with the exact code before running.)

History is logged to `~/Library/Logs/Actionify/history.log`.
