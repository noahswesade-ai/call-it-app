// Underdog brand tokens, matching the app (src/ui/theme.ts) and website (site.css).
export const colors = {
  bg: '#1d0740',
  bg2: '#2A0B4E',
  bgDeep: '#120328',
  surface: '#3a1466',
  ink: '#170530',
  white: '#FFFFFF',
  dim: '#cbb8ea',
  gold: '#FFC23D',
  goldLip: '#C98A12',
  pink: '#FF5C7A',
  pinkLip: '#C2384F',
  cyan: '#4CC9F0',
  cyanLip: '#2A8FB3',
  green: '#3DDC97',
  greenLip: '#22A06B',
  magenta: '#E04FB0',
  red: '#FF5D5D',
} as const;

/** Challenger A is always pink, challenger B always cyan (same as the app). */
export const A = { face: colors.pink, lip: colors.pinkLip, text: colors.white };
export const B = { face: colors.cyan, lip: colors.cyanLip, text: colors.ink };

export const fonts = {
  /** Headlines: Bricolage Grotesque 800 */
  display: "'Bricolage', 'Arial Rounded MT Bold', system-ui, sans-serif",
  /** Text: Plus Jakarta Sans 500–800 */
  body: "'Jakarta', system-ui, sans-serif",
};

/** Reel canvas: vertical 9:16. */
export const VIDEO = { width: 1080, height: 1920, fps: 30 };

/**
 * Safe zones: TikTok / Reels / Shorts put their buttons and captions on top of the video.
 * Keep important text inside this box (pixels from each edge of the 1080×1920 frame).
 */
export const SAFE = { top: 250, bottom: 420, left: 70, right: 160 };

/** The playful "overshoot" curve the website uses for pops. */
export const POP_SPRING = { damping: 11, stiffness: 160, mass: 0.7 };
