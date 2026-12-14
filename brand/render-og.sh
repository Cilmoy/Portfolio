#!/bin/sh
# Renders brand/og-card.html to og.png (1200x630), the image link previews show.
# Needs Google Chrome. Run from anywhere: sh brand/render-og.sh
set -e
cd "$(dirname "$0")/.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1200,630 --virtual-time-budget=5000 \
  --screenshot="$PWD/og.png" "file://$PWD/brand/og-card.html"
echo "Wrote og.png"
