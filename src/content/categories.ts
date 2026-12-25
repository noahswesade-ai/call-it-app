import type { Category, Difficulty, Mode } from '@/game/types';
import { t, type StringKey } from '@/i18n/core';

export interface CategoryInfo {
  id: Category;
  label: string;
  emoji: string;
  color: string;
  /** One short line shown in the box after the wheel lands. */
  description: string;
  /** Only on the wheel in Party mode. */
  partyOnly?: boolean;
  /** Only when the Spicy toggle is on (with or without Party mode). */
  spicyOnly?: boolean;
  /** Not yet playable in this build; hidden from the wheel. */
  comingSoon?: boolean;
}

type Raw = Omit<CategoryInfo, 'label' | 'description'>;

const RAW: Raw[] = [
  { id: 'geography', emoji: '🌍', color: '#3BA7FF' },
  { id: 'history', emoji: '🏛️', color: '#C98B4A' },
  { id: 'basic', emoji: '🧠', color: '#8B6CFF' },
  { id: 'popculture', emoji: '🎬', color: '#FF5FA2' },
  { id: 'sports', emoji: '🏀', color: '#FF8A3D' },
  { id: 'physical', emoji: '💪', color: '#2ED18B' },
  { id: 'minigame', emoji: '🎮', color: '#00C2C7', comingSoon: true },
  { id: 'kyf', emoji: '👯', color: '#FFC83D' },
  { id: 'party', emoji: '🍻', color: '#FF4D4D', partyOnly: true },
  { id: 'spicy', emoji: '🌶️', color: '#E0245E', spicyOnly: true },
];

/** Label and description follow the phone's language (read each time they're shown). */
export const CATEGORIES: CategoryInfo[] = RAW.map((c) => ({
  ...c,
  get label() {
    return t(`cat.${c.id}` as StringKey);
  },
  get description() {
    return t(`cat.${c.id}.desc` as StringKey);
  },
}));

export const randomDescription = () => t('cat.random.desc');

export const CATEGORY_BY_ID = Object.fromEntries(CATEGORIES.map((c) => [c.id, c])) as Record<
  Category,
  CategoryInfo
>;

export const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  get E() {
    return t('diff.E');
  },
  get M() {
    return t('diff.M');
  },
  get H() {
    return t('diff.H');
  },
};

/** Categories that may appear on the wheel for these settings (before any host toggles). */
export function availableCategories(mode: Mode, spicy: boolean): Category[] {
  return CATEGORIES.filter(
    (c) => !c.comingSoon && (!c.partyOnly || mode === 'party') && (!c.spicyOnly || spicy),
  ).map((c) => c.id);
}
