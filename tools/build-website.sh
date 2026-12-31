#!/usr/bin/env bash
# Builds the public Underdog website into dist-site/:
#   /            landing page        (website/index.html)
#   /play/       Play online page    (website/play/index.html)
#   /play/app/   the game: guests or accounts, no ads or purchases (EXPO_PUBLIC_WEB_GUEST=1)
#   /creators/   creator program     (website/creators/index.html)
# Usage (from the project folder):  bash tools/build-website.sh
# If the site will live in a sub-folder (e.g. https://name.github.io/underdog-site), pass it:
#   SITE_BASE=/underdog-site bash tools/build-website.sh
set -euo pipefail
SITE_BASE="${SITE_BASE:-}"
# The public address: links in confirmation and password emails open its /play/app/confirmed page.
SITE_URL="${SITE_URL:-https://playunderdog.online}"
# Game rooms run through our Supabase project (address and public key are in eas.json).
eval "$(node -p "const e=require('./eas.json').build.base.env; ['EXPO_PUBLIC_SUPABASE_URL','EXPO_PUBLIC_SUPABASE_ANON_KEY'].map(k=>'export '+k+'='+JSON.stringify(e[k])).join('\n')")"
BUG_URL="$(cat tools/bug-report-url.txt 2>/dev/null || true)"
# The App Store link, read from website/assets/js/config.js so it's set in one place.
APP_STORE_URL="$(sed -n "s/^ *appStoreUrl: *'\(.*\)',.*/\1/p" website/assets/js/config.js)"

echo "▶ Copying the website…"
rm -rf dist-site
mkdir -p dist-site
cp -R website/. dist-site/
rm -f dist-site/README.md

echo "▶ Building the game for /play/app/…"
rm -rf dist-game
EXPO_BASE_URL="$SITE_BASE/play/app" EXPO_PUBLIC_WEB_GUEST=1 \
  EXPO_PUBLIC_BUG_REPORT_URL="$BUG_URL" EXPO_PUBLIC_APP_STORE_URL="$APP_STORE_URL" \
  EXPO_PUBLIC_WEB_URL="$SITE_URL$SITE_BASE/play/app" \
  npx expo export -p web --output-dir dist-game >/dev/null
# Hosts like Netlify skip any folder called node_modules when uploading, and Expo puts the
# game's fonts and icons in assets/node_modules/. Rename it to assets/vendor/ and update the
# links, or the game stays stuck on its loading logo.
if [ -d dist-game/assets/node_modules ]; then
  mv dist-game/assets/node_modules dist-game/assets/vendor
  grep -rl 'assets/node_modules/' dist-game | while read -r f; do
    sed -i.bak 's#assets/node_modules/#assets/vendor/#g' "$f" && rm -f "$f.bak"
  done
fi
mkdir -p dist-site/play/app
cp -R dist-game/. dist-site/play/app/
rm -rf dist-game

# Links inside the game (e.g. /play/app/room?code=ABCD) must load the game's index.html.
# Netlify and Cloudflare Pages read _redirects, Vercel reads vercel.json, GitHub Pages
# uses 404.html.
# Short tracked links (Netlify / Cloudflare _redirects), one per platform's bio/profile link:
# /ig Instagram, /tt TikTok, /yt YouTube, /sc Snapchat, /fb Facebook. Each is a clean address
# that lands on the home page, tagged in Google Analytics as <platform> / social, campaign "bio".
{
  printf '%s/ig  %s/?utm_source=instagram&utm_medium=social&utm_campaign=bio  302\n' "$SITE_BASE" "$SITE_BASE"
  printf '%s/tt  %s/?utm_source=tiktok&utm_medium=social&utm_campaign=bio  302\n' "$SITE_BASE" "$SITE_BASE"
  printf '%s/yt  %s/?utm_source=youtube&utm_medium=social&utm_campaign=bio  302\n' "$SITE_BASE" "$SITE_BASE"
  printf '%s/sc  %s/?utm_source=snapchat&utm_medium=social&utm_campaign=bio  302\n' "$SITE_BASE" "$SITE_BASE"
  printf '%s/fb  %s/?utm_source=facebook&utm_medium=social&utm_campaign=bio  302\n' "$SITE_BASE" "$SITE_BASE"
  printf '%s/play/app/*  %s/play/app/index.html  200\n' "$SITE_BASE" "$SITE_BASE"
} > dist-site/_redirects
printf '{ "rewrites": [ { "source": "%s/play/app/:path*", "destination": "%s/play/app/index.html" } ] }\n' "$SITE_BASE" "$SITE_BASE" > dist-site/vercel.json
cp dist-site/play/app/index.html dist-site/404.html
# Browser protections (Netlify and Cloudflare Pages): other sites can't put ours in a frame,
# files are never guessed to be another type, and addresses with codes aren't passed on.
cat > dist-site/_headers <<'HEADERS'
/*
  X-Frame-Options: SAMEORIGIN
  Content-Security-Policy: frame-ancestors 'self'; base-uri 'self'; object-src 'none'
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
HEADERS
touch dist-site/.nojekyll
if find dist-site -type d -name node_modules | grep -q .; then echo "❌ A node_modules folder is still in dist-site/: hosts will skip it."; exit 1; fi
echo "✅ Built dist-site/ ($(du -sh dist-site | cut -f1)). Preview: node tools/serve-site.mjs"
