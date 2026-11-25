import { WEB_GUEST } from './webGuest';

/**
 * What happens when the app opens (every launch, and after a 30+ minute break):
 *  1. Guests (not logged in) see the sign up / log in screen first.
 *  2. First-time players see the "how to play" intro.
 *  3. Free accounts see the Premium screen.
 * Opening the app from a game invite (/join) still shows 1, then goes straight on to the
 * game; it skips 3. Reopening straight into a running game (/room) skips both.
 */
export const launch = {
  /** The sign-in screen has been shown (or skipped) this launch. */
  authDone: WEB_GUEST,
  /** The Premium screen has been shown (or skipped) this launch. */
  premiumDone: WEB_GUEST,
};

/** Coming back after a long break counts as opening the app again. */
export function resetLaunch() {
  // The website's guest-only game never shows the sign-in or Premium launch screens.
  launch.authDone = WEB_GUEST;
  launch.premiumDone = WEB_GUEST;
}
