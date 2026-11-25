/**
 * The website's "Play online" version (EXPO_PUBLIC_WEB_GUEST=1, built by
 * tools/build-website.sh). Everyone plays as a guest: no log-in, sign-up, purchases or ads.
 * Accounts, friends, Premium, coin packs and promo codes are in the phone app, so those
 * screens show "Get the Underdog app" instead.
 */
export const WEB_GUEST = process.env.EXPO_PUBLIC_WEB_GUEST === '1';

/** The App Store page (empty until the app is live: the button then says "Coming soon"). */
export const APP_STORE_URL = String(process.env.EXPO_PUBLIC_APP_STORE_URL ?? '');
