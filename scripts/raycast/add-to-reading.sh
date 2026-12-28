#!/bin/bash

# @raycast.schemaVersion 1
# @raycast.title Add to Reading
# @raycast.packageName Reading
# @raycast.mode compact
# @raycast.icon 📖
# @raycast.argument1 { "type": "text", "placeholder": "Note (optional)", "optional": true }

# Publishes the page of the active Chrome tab. Raycast starts scripts with a short PATH.
export PATH="$PATH:$HOME/.local/share/pnpm/bin:/opt/homebrew/bin:/usr/local/bin"

url=$(osascript -e 'tell application "Google Chrome" to get URL of active tab of front window') || {
    echo "No Chrome tab to read"
    exit 1
}
READING_FALLBACK_TITLE=$(osascript -e 'tell application "Google Chrome" to get title of active tab of front window')
export READING_FALLBACK_TITLE

exec node "$(dirname "$0")/../add-link.ts" "$url" "${1:-}"
