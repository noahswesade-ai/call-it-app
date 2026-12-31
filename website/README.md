# The Underdog website

Three pages, plain HTML/CSS/JS (no framework, nothing to install):

| Page | File | What it does |
|---|---|---|
| Home | `index.html` | Landing page: App Store / Google Play (coming soon) / Play online buttons, how it works, a playable "who are you backing?" demo, modes, FAQ. |
| Play online | `play/index.html` | The game in the browser. Opens as a guest; players can sign up or log in (same accounts as the app) and enter promo codes. No purchases or ads. Invite links look like `…/play/?join=ABCD`. |
| Creators | `creators/index.html` | Creator (UGC) program page with a 2-step application form. Applications go to the "Creator applications" tab of the Google Doc and to your email. |

Everything you'd normally change is in **`assets/js/config.js`**: the App Store and Google Play links, the official badges switch, the form address and your contact email.

## Build and preview
```bash
bash tools/build-website.sh      # builds everything into dist-site/ (about 2 minutes)
node tools/serve-site.mjs        # preview at http://localhost:8090
```
`dist-site/` is the folder you upload to a host. Rebuild after any change to the game or the site.

## Your steps

### 1. Put the site online (free, about 10 minutes)
Netlify is the simplest (drag and drop, free, custom domains, and it understands the game's links):
1. Run `bash tools/build-website.sh`.
2. Go to **app.netlify.com/drop**, sign up with your email, and drag the **dist-site** folder onto the page.
3. You get an address like `https://random-name.netlify.app`. Open it and check all three pages.
4. To update the site later: Netlify → your site → **Deploys** → drag the new `dist-site` folder onto it.

(Cloudflare Pages and Vercel work too; the build includes `_redirects` and `vercel.json` for them.)

### 2. Connect your domain (once you've bought it, Launch Plan Phase 1)
Netlify → your site → **Domain management** → **Add a domain** → type it (e.g. `playunderdog.com`) → follow the instructions it shows for your domain registrar (two DNS records). HTTPS is switched on automatically.
Then:
- In Supabase → Authentication → URL Configuration, add `https://yourdomain/play/app/confirmed` under Redirect URLs.
- In App Store Connect, use `https://yourdomain` as the Marketing URL and `https://yourdomain/#faq` (or a support page) as the Support URL.

### 3. When the app is on the App Store
1. Copy the App Store link (App Store Connect → your app → App Information → "View on App Store").
2. Paste it into `appStoreUrl` in `assets/js/config.js`, rebuild and re-upload. All "Coming soon" labels on App Store buttons disappear, and the "Get the app" screens in the web game link there too.
3. Do the same with `googlePlayUrl` when the Android app is out.

### 4. Official store badges (recommended before launch)
Apple and Google ask that sites use their official badges. Until you add them, the site draws its own black buttons.
1. Apple: search "App Store marketing guidelines badges" → download the "Download on the App Store" badge (black, your language) as SVG.
2. Google: search "Google Play badge" → download the "Get it on Google Play" badge.
3. Save them as `assets/img/badges/app-store.svg` and `assets/img/badges/google-play.svg`.
4. In `config.js` set `useOfficialBadges: true`, rebuild and re-upload. (Badges appear once each store link is filled in.)

### 5. Turn on creator applications
Applications use the same Apps Script as bug and player reports. Update it once (if you already did this for player reports after 25 Nov, you're done):
1. Underdog Google Doc → Extensions → Apps Script → replace all the code with `tools/bug-report-script.gs` → Save.
2. Pick `testCreatorApplication` at the top → Run → allow access if asked. You should get a test email and a test entry in the "Creator applications" tab (delete it).
3. Deploy → Manage deployments → pencil → Version: New version → Deploy.

### 6. Contact email and privacy policy
- Put your support email in `contactEmail` in `config.js` (it shows in the footer and in form errors).
- The creators form collects personal data (name, email, social handles). Before you share the page widely, add a privacy policy page and link it in the footer. Your app needs one for the stores anyway (Launch Plan, Phase 1). Ask Claude to add the page once you have the text.
