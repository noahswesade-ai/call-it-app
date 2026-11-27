// One place to point at the game's real art and sounds (copied into public/ by scripts/sync-assets.mjs).
import { staticFile } from 'remotion';

export const ANIMALS = [
  'axolotl', 'bear', 'beaver', 'bunny', 'cat', 'chameleon', 'dog', 'dragon', 'fawn', 'flamingo', 'fox',
  'frog', 'koala', 'lamb', 'narwhal', 'owl', 'panda', 'pangolin', 'pig', 'redpanda', 'seal', 'squirrel',
] as const;
export type Animal = (typeof ANIMALS)[number];
export type Mood = 'happy' | 'neutral' | 'sad';

export const CATEGORY_IDS = [
  'geography', 'history', 'basic', 'popculture', 'sports', 'physical', 'kyf', 'random', 'minigame',
] as const;
export type CategoryId = (typeof CATEGORY_IDS)[number];

/** Same colours and English names as the app's wheel. */
export const CATEGORY_INFO: Record<CategoryId, { label: string; color: string }> = {
  geography: { label: 'Geography', color: '#3BA7FF' },
  history: { label: 'History', color: '#C98B4A' },
  basic: { label: 'Basic Knowledge', color: '#8B6CFF' },
  popculture: { label: 'Pop Culture', color: '#FF5FA2' },
  sports: { label: 'Sports', color: '#FF8A3D' },
  physical: { label: 'Physical', color: '#2ED18B' },
  kyf: { label: 'Know Your Friends', color: '#FFC83D' },
  random: { label: 'Random', color: '#FF4D4D' },
  minigame: { label: 'Minigame', color: '#00C2C7' },
};

export const SOUNDS = [
  'coin', 'ding', 'drumroll', 'fanfare', 'jackpot', 'land', 'lose', 'podium', 'pop', 'reveal', 'riser', 'tick',
  'underdog', 'whoosh',
] as const;
export type SoundName = (typeof SOUNDS)[number];

/** Accessory file names in assets/accessories (e.g. 'crown', 'partyhat', 'heartglasses'). */
export type Accessory = string;

export const art = {
  logo: () => staticFile('brand/logo.png'),
  logoSmall: () => staticFile('brand/logo-small.png'),
  avatar: (animal: Animal, mood: Mood = 'neutral') => staticFile(`avatars/${animal}-${mood}.png`),
  accessory: (name: Accessory) => staticFile(`accessories/${name}.png`),
  category: (id: CategoryId) => staticFile(`categories/${id}.png`),
  sound: (name: SoundName) => staticFile(`sounds/${name}.wav`),
  /** Music the owner supplies goes in public/music/. */
  music: (file: string) => staticFile(`music/${file}`),
};
