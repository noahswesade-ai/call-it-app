import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import { prefs } from './prefs';

/**
 * Tiny sound-effects helper. The wheel's tick fires many times a second while
 * spinning fast, so a small pool of players is rotated to let clicks overlap.
 */

const TICK = require('../../assets/sounds/tick.wav');
const DING = require('../../assets/sounds/ding.wav');

let ready = false;
let tickPool: AudioPlayer[] = [];
let tickIndex = 0;
let ding: AudioPlayer | undefined;
let lastTick = 0;

let loudOnSilent = false;
/**
 * In a game, sounds play even when the phone's silent switch is on (party game!). On the menus
 * the switch is respected, so opening the app somewhere quiet never plays music out loud.
 */
export function setGameAudio(inGame: boolean) {
  if (loudOnSilent === inGame && ready) return;
  loudOnSilent = inGame;
  if (ready) void setAudioModeAsync({ playsInSilentMode: inGame, interruptionMode: 'mixWithOthers' }).catch(() => {});
  else init();
}

function init() {
  if (ready) return;
  ready = true;
  void setAudioModeAsync({ playsInSilentMode: loudOnSilent, interruptionMode: 'mixWithOthers' }).catch(() => {});
  try {
    tickPool = Array.from({ length: 4 }, () => createAudioPlayer(TICK));
    ding = createAudioPlayer(DING);
  } catch {
    tickPool = [];
  }
}

function replay(p: AudioPlayer | undefined, volume = 1) {
  if (!p || !prefs.sound) return;
  try {
    p.volume = volume;
    void p.seekTo(0).then(() => p.play()).catch(() => p.play());
  } catch {
    // Sound is a nice-to-have; never let it break the game.
  }
}

/** One wheel-peg click. Rate-limited so a very fast spin doesn't turn into noise. */
export function playTick(volume = 0.25) {
  init();
  const now = Date.now();
  if (now - lastTick < 30) return;
  lastTick = now;
  replay(tickPool[tickIndex++ % Math.max(1, tickPool.length)], volume);
}

export function playDing() {
  init();
  replay(ding, 0.35);
}

const SFX = {
  whoosh: require('../../assets/sounds/whoosh.wav'),
  land: require('../../assets/sounds/land.wav'),
  fanfare: require('../../assets/sounds/fanfare.wav'),
  underdog: require('../../assets/sounds/underdog.wav'),
  dogbed: require('../../assets/sounds/dogbed.wav'),
  tally: require('../../assets/sounds/tally.wav'),
  clock1: require('../../assets/sounds/clock1.wav'),
  clock2: require('../../assets/sounds/clock2.wav'),
  click1: require('../../assets/sounds/click1.wav'),
  click2: require('../../assets/sounds/click2.wav'),
  on: require('../../assets/sounds/on.wav'),
  off: require('../../assets/sounds/off.wav'),
  coin: require('../../assets/sounds/coin.wav'),
  lose: require('../../assets/sounds/lose.wav'),
  reveal: require('../../assets/sounds/reveal.wav'),
  pop1: require('../../assets/sounds/pop1.wav'),
  pop2: require('../../assets/sounds/pop2.wav'),
  pop3: require('../../assets/sounds/pop3.wav'),
  drumroll: require('../../assets/sounds/drumroll.wav'),
  finalroll: require('../../assets/sounds/finalroll.wav'),
  trumpet: require('../../assets/sounds/trumpet.wav'),
  yay: require('../../assets/sounds/yay.wav'),
  riser: require('../../assets/sounds/riser.wav'),
  jackpot: require('../../assets/sounds/jackpot.wav'),
} as const;
export type Sfx = keyof typeof SFX;
const sfxPlayers: Partial<Record<Sfx, AudioPlayer>> = {};
// Quiet by design: they add life to what moves on screen. Only the UNDERDOG voice is loud.
const sfxVolume: Record<Sfx, number> = {
  whoosh: 0.3,
  land: 0.4,
  fanfare: 0.35,
  underdog: 0.9,
  dogbed: 0.7,
  tally: 0.4,
  clock1: 0.2,
  clock2: 0.2,
  click1: 0.3,
  click2: 0.3,
  on: 0.3,
  off: 0.3,
  coin: 0.25,
  lose: 0.3,
  reveal: 0.35,
  pop1: 0.4,
  pop2: 0.4,
  pop3: 0.4,
  drumroll: 0.3,
  finalroll: 0.5,
  trumpet: 0.6,
  yay: 0.55,
  riser: 0.35,
  jackpot: 0.55,
};

/** One-shot game sound (tools/make_sounds.py). `level` turns this one time down further (0 to 1). */
export function playSfx(name: Sfx, level = 1) {
  init();
  try {
    if (!sfxPlayers[name]) sfxPlayers[name] = createAudioPlayer(SFX[name]);
    replay(sfxPlayers[name], sfxVolume[name] * level);
  } catch {
    // ignore
  }
}

let popIndex = 0;
/** A soft bubble as someone pops onto the screen. Three slightly different ones take turns. */
export function playPop(level = 1) {
  playSfx((['pop1', 'pop2', 'pop3'] as const)[popIndex++ % 3], level);
}

/** One second passing while people vote: tick, tock. Barely there, a little firmer at the end. */
export function playClock(second: number, level = 1) {
  playSfx(second % 2 ? 'clock1' : 'clock2', level);
}

let inRound = false;
/** During a round the menu clicks are silent, so they never get in the way of the game's sounds. */
export function setInRound(v: boolean) {
  inRound = v;
}
let clickIndex = 0;
/** Pressing something outside of a round. Two slightly different clicks take turns. */
export function playUi(kind: 'click' | 'on' | 'off' = 'click') {
  if (inRound) return;
  playSfx(kind === 'click' ? (clickIndex++ % 2 ? 'click2' : 'click1') : kind);
}

/** Call early (e.g. on game start) so the first tick isn't delayed by loading. */
export function preloadSounds() {
  init();
  for (const k of Object.keys(SFX) as Sfx[]) {
    try {
      if (!sfxPlayers[k]) sfxPlayers[k] = createAudioPlayer(SFX[k]);
    } catch {
      // ignore
    }
  }
}
