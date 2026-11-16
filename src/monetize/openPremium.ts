import { router } from 'expo-router';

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
  router.push({ pathname: '/paywall', params: { reason } });
}
