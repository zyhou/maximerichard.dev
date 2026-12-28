#!/bin/bash

# @raycast.schemaVersion 1
# @raycast.title Add to Reading
# @raycast.packageName Reading
# @raycast.mode compact
# @raycast.icon 📖

export PATH="$PATH:$HOME/.local/share/pnpm/bin:/opt/homebrew/bin:/usr/local/bin"

url=$(osascript -e 'tell application "Google Chrome" to get URL of active tab of front window') || {
    echo "No Chrome tab to read"
    exit 1
}
title=$(osascript -e 'tell application "Google Chrome" to get title of active tab of front window')

exec node "$(dirname "$0")/../add-link.ts" "$url" "$title"
