#!/bin/sh
# The site on http://localhost:8123 and a throwaway account server on 8124. Ctrl+C stops both.
cd "$(dirname "$0")/.." || exit 1
node tests/server.mjs & A=$!
python3 -m http.server 8123 >/dev/null 2>&1 & B=$!
trap 'kill $A $B 2>/dev/null' EXIT INT TERM
wait
