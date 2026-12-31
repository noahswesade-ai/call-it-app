/**
 * The website's "Play online" version (EXPO_PUBLIC_WEB_GUEST=1, built by
 * tools/build-website.sh). It opens as a guest, straight into the game (nobody has to sign up
 * to join a room), and players can create an account or log in whenever they like: the same
 * accounts as the phone app. There are no purchases or ads here. Premium comes from the owner
 * (gifts and promo codes), so Premium features open the /premium screen instead of a video.
 */
export const WEB_GUEST = process.env.EXPO_PUBLIC_WEB_GUEST === '1';

/** The App Store page (empty until the app is live: the button then says "Coming soon"). */
export const APP_STORE_URL = String(process.env.EXPO_PUBLIC_APP_STORE_URL ?? '');
