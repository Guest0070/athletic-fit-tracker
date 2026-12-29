#!/bin/sh
# Runs every check, each against its own fresh server (they reuse the same account names).
cd "$(dirname "$0")/.." || exit 1
python3 build.py --test
python3 tests/plans.py | grep -E "bad|^\["
for t in api accounts health scan moments; do
  node tests/server.mjs >/dev/null 2>&1 & A=$!
  python3 -m http.server 8123 >/dev/null 2>&1 & B=$!
  sleep 2; echo "== $t"; python3 tests/$t.py 2>&1 | grep -iE "^FAIL|error" || echo "no failures"
  kill $A $B; wait $A $B 2>/dev/null
done
