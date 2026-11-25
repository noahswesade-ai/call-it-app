#!/usr/bin/env bash
# Builds the public Underdog website into dist-site/:
#   /            landing page        (website/index.html)
#   /play/       Play online page    (website/play/index.html)
#   /play/app/   the game, guest-only (Expo web build with EXPO_PUBLIC_WEB_GUEST=1)
#   /creators/   creator program     (website/creators/index.html)
# Usage (from the project folder):  bash tools/build-website.sh
# If the site will live in a sub-folder (e.g. https://name.github.io/underdog-site), pass it:
#   SITE_BASE=/underdog-site bash tools/build-website.sh
set -euo pipefail
SITE_BASE="${SITE_BASE:-}"
RELAY="wss://broker.hivemq.com:8884/mqtt,wss://test.mosquitto.org:8081"
BUG_URL="$(cat tools/bug-report-url.txt 2>/dev/null || true)"
# The App Store link, read from website/assets/js/config.js so it's set in one place.
APP_STORE_URL="$(sed -n "s/^ *appStoreUrl: *'\(.*\)',.*/\1/p" website/assets/js/config.js)"

echo "▶ Copying the website…"
rm -rf dist-site
mkdir -p dist-site
cp -R website/. dist-site/
rm -f dist-site/README.md

echo "▶ Building the guest-only game for /play/app/…"
rm -rf dist-game
EXPO_BASE_URL="$SITE_BASE/play/app" EXPO_PUBLIC_WEB_GUEST=1 EXPO_PUBLIC_RELAY_URL="$RELAY" \
  EXPO_PUBLIC_BUG_REPORT_URL="$BUG_URL" EXPO_PUBLIC_APP_STORE_URL="$APP_STORE_URL" \
  EXPO_PUBLIC_WEB_URL="$SITE_BASE" \
  npx expo export -p web --output-dir dist-game >/dev/null
mkdir -p dist-site/play/app
cp -R dist-game/. dist-site/play/app/
rm -rf dist-game

# Links inside the game (e.g. /play/app/room?code=ABCD) must load the game's index.html.
# Netlify and Cloudflare Pages read _redirects, Vercel reads vercel.json, GitHub Pages
# uses 404.html.
printf '%s/play/app/*  %s/play/app/index.html  200\n' "$SITE_BASE" "$SITE_BASE" > dist-site/_redirects
printf '{ "rewrites": [ { "source": "%s/play/app/:path*", "destination": "%s/play/app/index.html" } ] }\n' "$SITE_BASE" "$SITE_BASE" > dist-site/vercel.json
cp dist-site/play/app/index.html dist-site/404.html
touch dist-site/.nojekyll
echo "✅ Built dist-site/ ($(du -sh dist-site | cut -f1)). Preview: node tools/serve-site.mjs"
