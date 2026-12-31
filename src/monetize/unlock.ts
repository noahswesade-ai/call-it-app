import { WEB_GUEST } from '@/state/webGuest';
import { openPremium } from './openPremium';
import { showRewardedAd } from './store';

/**
 * Opens a Premium feature with a short video instead of Premium. True = open it.
 * If there is no video to show, it opens anyway: that's never the player's fault, and a
 * button that does nothing would look broken. Closing the video early doesn't count.
 */
export async function unlockWithAd(): Promise<boolean> {
  if (WEB_GUEST) {
    // The website has no ads: it shows how to get Premium.
    openPremium('party');
    return false;
  }
  return (await showRewardedAd()) !== 'dismissed';
}
