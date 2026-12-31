import { router } from 'expo-router';
import { WEB_GUEST } from '@/state/webGuest';
import { SELLING } from './store';

/** Why the Premium screen was opened: it leads with the matching benefit. */
export type PremiumReason =
  | 'party'
  | 'spicy'
  | 'players'
  | 'custom'
  | 'avatar'
  | 'categories'
  | 'rounds'
  | 'regen'
  | 'ads'
  | 'launch'
  | 'general';

/** When a Premium prompt last appeared (any kind), so unprompted ones can keep their distance. */
export const premiumPrompts = { lastAt: 0 };

export function openPremium(reason: PremiumReason = 'general') {
  premiumPrompts.lastAt = Date.now();
  if (!SELLING) {
    // Nothing to buy yet. The website explains how to get Premium (account + promo code).
    if (WEB_GUEST) router.push('/premium');
    return;
  }
  router.push({ pathname: '/paywall', params: { reason } });
}
