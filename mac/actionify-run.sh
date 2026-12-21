#!/bin/sh
# Actionify macOS helper (shell tier — no compiled Mac binary in v0.5.0).
# Handles actionify-run:// payloads the same way the Windows runner does:
# decode, show the exact script/command in a dialog, run only on approval.
# Install: see mac/README.md (Automator URL-handler app wrapping this script,
# or run it manually:  actionify-run.sh 'actionify-run://run?d=...')
set -eu
URL="${1:-}"
case "$URL" in
  actionify-run://*) ;;
  *) echo "Usage: $0 'actionify-run://run?d=<payload>'" >&2; exit 2 ;;
esac
PAYLOAD=$(printf '%s' "$URL" | sed -n 's/.*[?&]d=\([^&]*\).*/\1/p')
JSON=$(printf '%s' "$PAYLOAD" | tr '_-' '/+' | awk '{l=length($0)%4; if(l) printf "%s", $0 substr("====",1,4-l); else print}' | base64 -D 2>/dev/null || printf '%s' "$PAYLOAD" | tr '_-' '/+' | base64 -d)
# Extract fields with python3 (ships with macOS CLT) — no jq dependency.
eval "$(printf '%s' "$JSON" | python3 -c '
import json,sys,shlex
d=json.load(sys.stdin)
for k in ("kind","lang","code","command","uri","source"):
    print(f"{k.upper()}={shlex.quote(str(d.get(k,\"\")))}")
print("ADMIN=" + ("1" if d.get("admin") else "0"))
')"
DETAIL="$CODE"; [ -n "$DETAIL" ] || DETAIL="$COMMAND"; [ -n "$DETAIL" ] || DETAIL="$URI"
# Confirmation dialog — nothing runs without clicking Run.
CHOICE=$(osascript -e "display dialog \"Run this via Actionify?\n\n$DETAIL\n\nSource: $SOURCE\n\nNothing has run yet.\" buttons {\"Cancel\",\"Run\"} default button \"Cancel\" with title \"Actionify Runner\"" -e 'button returned of result' 2>/dev/null || echo Cancel)
[ "$CHOICE" = "Run" ] || { echo "Cancelled — nothing ran."; exit 0; }
mkdir -p "$HOME/Library/Logs/Actionify"
printf '%s\t%s\t%s\n' "$(date '+%Y-%m-%d %H:%M:%S')" "$KIND" "$SOURCE" >> "$HOME/Library/Logs/Actionify/history.log"
case "$KIND" in
  uri) open "$URI" ;;
  command)
    case "$COMMAND" in
      open\ -a\ *) eval "$COMMAND" ;;
      *) echo "Refusing non-allowlisted Mac command: $COMMAND" >&2; exit 1 ;;
    esac ;;
  script)
    TMP=$(mktemp /tmp/actionify-script.XXXXXX)
    printf '%s' "$CODE" > "$TMP"
    case "$LANG" in
      bash) mv "$TMP" "$TMP.sh"; open -a Terminal "$TMP.sh" ;;
      python) mv "$TMP" "$TMP.py"; open -a Terminal "$TMP.py" ;;
      powershell) command -v pwsh >/dev/null && pwsh -File "$TMP" || { echo "pwsh not installed"; exit 1; } ;;
      *) echo "Unsupported lang on Mac: $LANG" >&2; exit 1 ;;
    esac ;;
  *) echo "Unknown kind: $KIND" >&2; exit 1 ;;
esac
