/**
 * Purchases and ads (PLAN.md §6–7).
 *
 * Ads are real in the phone app (ads.native.ts). PLACEHOLDER: purchases (RevenueCat) need native modules (a development build,
 * not Expo Go) and real account keys. Until those exist, every function here
 * simulates success so the whole app can be played and tested. When the owner
 * has created the accounts, replace the bodies below with the real SDK calls;
 * the rest of the app only talks to this file.
 */

import { WEB_GUEST } from '@/state/webGuest';
import { withoutMusic } from '@/ui/musicHold';
import { adsLive, interstitialAd, rewardedAd, type AdResult } from './ads';

export const STORE_IS_PLACEHOLDER = true;

/**
 * Is anything for sale? While false, the app shows no prices, coin packs or Premium offers at
 * all (Apple rejects buy buttons that don't work). Premium still comes from promo codes and
 * gifts, and Party, Spicy and own questions each open with a video (unlock.ts).
 */
export const SELLING = !STORE_IS_PLACEHOLDER;

/**
 * The "Have a promo code?" box in the shop. Off: Apple doesn't allow codes that unlock paid
 * features outside its own system (rule 3.1.1). Premium and coins can still be given to an
 * account from the dashboard (the Commands tab). On the website, which isn't in Apple's store, it's on.
 */
export const PROMO_CODES: boolean = WEB_GUEST;

export const PREMIUM_PRICE = '$4.99';

/**
 * Coin packs (see PRICING.md). Base rate $0.99 = 500 coins; bigger packs add a
 * growing bonus so the $9.99 "Most popular" and $49.99 "Best value" anchors pull
 * buyers up the ladder.
 */
export const TOKEN_PACKS = [
  { id: 'coins_500', tokens: 500, price: '$0.99', bonus: 0, tag: undefined },
  { id: 'coins_2750', tokens: 2750, price: '$4.99', bonus: 10, tag: undefined },
  { id: 'coins_6000', tokens: 6000, price: '$9.99', bonus: 20, tag: 'MOST POPULAR' },
  { id: 'coins_13000', tokens: 13000, price: '$19.99', bonus: 30, tag: undefined },
  { id: 'coins_35000', tokens: 35000, price: '$49.99', bonus: 40, tag: 'BEST VALUE' },
] as const;

/** One-time starter pack: ~4× the value of the base pack. Offered from a player's 3rd game until bought (no countdown). */
export const STARTER_PACK = {
  id: 'starter_pack',
  price: '$1.99',
  tokens: 2000,
  accessory: 'starglasses',
  offerAfterGames: 3,
} as const;

/**
 * Coins per rewarded video, and the daily cap (so ads don't replace buying). 50 a video
 * (300 a day at most) makes a common item a day of videos, while epic and legendary
 * items still take weeks without buying coins (PRICING.md).
 */
export const AD_REWARD = 50;
export const AD_DAILY_CAP = 6;

/** Shown when someone tries to buy before the stores are connected. */
export const STORE_NOT_LIVE = 'Payments aren’t switched on yet, so nothing can be bought right now.';

export async function purchasePremium(): Promise<boolean> {
  // TODO(RevenueCat): Purchases.purchasePackage(offerings.current.lifetime)
  // Until then nothing is sold: Premium is only given by the owner (gifts).
  return !STORE_IS_PLACEHOLDER;
}

export async function restorePurchases(): Promise<boolean> {
  // TODO(RevenueCat): Purchases.restorePurchases() → check the "premium" entitlement
  return false;
}

export async function purchaseTokenPack(_id: string): Promise<boolean> {
  // TODO(RevenueCat): consumable product purchase, then credit tokens server-side
  return !STORE_IS_PLACEHOLDER;
}

/** A video for a reward. 'unavailable' = no ad to show right now (never the player's fault). */
export async function showRewardedAd(): Promise<AdResult> {
  // Web preview and Expo Go have no ads: give the reward so the flow can be tested.
  return adsLive() ? withoutMusic(rewardedAd) : 'done';
}

/**
 * The skippable ad after the last round (only on a free host's phone, before the final
 * standings) and for an extra question swap (see AdBreak.tsx). If no ad is available the
 * game simply carries on.
 */
export async function showEndOfGameAd(): Promise<void> {
  await withoutMusic(interstitialAd);
}
