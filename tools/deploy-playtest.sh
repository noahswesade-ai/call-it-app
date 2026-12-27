#!/usr/bin/env bash
# Builds the play-test web version (Premium unlocked for everyone, rooms over
# Supabase) and publishes it to GitHub Pages at
#   https://noahswesade-ai.github.io/call-it-app/
# Usage (from the project folder):  bash tools/deploy-playtest.sh
set -euo pipefail

REPO="noahswesade-ai/call-it-app"
# Game rooms run through our Supabase project (address and public key are in eas.json).
eval "$(node -p "const e=require('./eas.json').build.base.env; ['EXPO_PUBLIC_SUPABASE_URL','EXPO_PUBLIC_SUPABASE_ANON_KEY'].map(k=>'export '+k+'='+JSON.stringify(e[k])).join('\n')")"

echo "▶ Building…"
rm -rf dist-web
# Bug reports go to the Apps Script web app in tools/bug-report-url.txt (see tools/bug-report-script.gs).
BUG_URL="$(cat tools/bug-report-url.txt 2>/dev/null || true)"
EXPO_BASE_URL=/call-it-app EXPO_PUBLIC_PLAYTEST=1 EXPO_PUBLIC_BUG_REPORT_URL="$BUG_URL" \
  npx expo export -p web --output-dir dist-web

echo "▶ Publishing to the gh-pages branch…"
OUT="$(mktemp -d)"
cp -R dist-web/. "$OUT/"
cp "$OUT/index.html" "$OUT/404.html"   # lets links like /call-it-app/join open the app
touch "$OUT/.nojekyll"
(
  cd "$OUT"
  git init -q -b gh-pages
  git add -A
  git commit -q -m "Play-test web build"
  git push -q --force "https://github.com/$REPO.git" gh-pages
)

echo "▶ Turning on GitHub Pages (ignore an 'already exists' message)…"
gh api -X POST "repos/$REPO/pages" -f "source[branch]=gh-pages" -f "source[path]=/" >/dev/null 2>&1 || true

echo "✅ Done. In a minute or two the game is live at:"
echo "   https://noahswesade-ai.github.io/call-it-app/"
