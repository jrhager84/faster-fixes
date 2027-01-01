#!/bin/sh
# Build the widget for client sites into a folder of its own, committed with the
# source: sites pin one by name and hash, so a published folder never changes
# and never goes away.
# Usage: scripts/release-widget.sh 1.7.1-sp.1 [https://app.siteproofr.com]
set -eu
cd "$(dirname "$0")/.."
NAME="$1"
HOST="${2:-https://app.siteproofr.com}"
OUT="apps/web/public/widget/$NAME"
[ ! -e "$OUT" ] || { echo "$NAME exists: pick a new name" >&2; exit 1; }
export WIDGET_FILES_URL="$HOST/widget/$NAME/"
(cd packages/widget-core && npx tsdown >/dev/null)
(cd packages/widget && npx tsdown >/dev/null)
mkdir -p "$OUT"
cp packages/widget/dist/*.iife.js packages/widget/LICENSE "$OUT/"
echo "src:       ${WIDGET_FILES_URL}widget.iife.js"
echo "integrity: sha384-$(openssl dgst -sha384 -binary "$OUT/widget.iife.js" | openssl base64 -A)"
