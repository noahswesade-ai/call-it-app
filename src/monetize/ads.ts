/**
 * Ads on the web (and anywhere without the native ad code): there are none. The phone app
 * uses ads.native.ts instead; Metro picks the right file.
 */
export type AdResult = 'done' | 'dismissed' | 'unavailable';

/** True when real AdMob ads can be shown on this device. */
export const adsLive = (): boolean => false;
/** Asks for ad consent where the law requires it, then loads the first ads. */
export async function prepareAds(_opts?: { minor?: boolean }): Promise<void> {}
export async function rewardedAd(): Promise<AdResult> {
  return 'unavailable';
}
export async function interstitialAd(): Promise<AdResult> {
  return 'unavailable';
}
/** Does this player need a way to change their ad privacy choice (EU/UK)? */
export async function adPrivacyNeeded(): Promise<boolean> {
  return false;
}
export async function openAdPrivacy(): Promise<void> {}
