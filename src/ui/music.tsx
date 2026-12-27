import { createAudioPlayer, type AudioPlayer } from 'expo-audio';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { AppState, Platform } from 'react-native';
import type { Phase } from '@/game/engine';
import { useRoom } from '@/net/RoomProvider';
import { useProfile } from '@/state/profile';
import { musicHeld, onMusicHold } from './musicHold';
import { wantsMusic } from './musicRules';
import { setGameAudio } from './sound';

/** The quiet tune behind the menus and the lobby ("4D Hot Club" in tools/make_music.py, picked by the owner). Its level is set in the file. */
const TUNE = require('../../assets/sounds/music.m4a');

let player: AudioPlayer | undefined;
let level = 0;
let fade: ReturnType<typeof setInterval> | undefined;

/** Fades in slowly, out quickly, and carries on from where it stopped. */
function setPlaying(on: boolean) {
  try {
    if (!player) {
      if (!on) return;
      player = createAudioPlayer(TUNE);
      player.loop = true;
      player.volume = 0;
    }
    clearInterval(fade);
    if (on) player.play();
    const step = 50 / (on ? 1500 : 450);
    fade = setInterval(() => {
      level = Math.min(1, Math.max(0, level + (on ? step : -step)));
      if (player) player.volume = level;
      if (level === (on ? 1 : 0)) {
        clearInterval(fade);
        if (!on) player?.pause();
      }
    }, 50);
  } catch {
    // Music is a nice-to-have; never let it break the app.
  }
}

/** Mounted once, for the whole app. */
export function MenuMusic() {
  const { state, isHost } = useRoom();
  const { profile, loaded } = useProfile();
  const held = useSyncExternalStore(onMusicHold, musicHeld, musicHeld);
  const [away, setAway] = useState(false);
  // Browsers only allow sound after the first tap or key press.
  const [allowed, setAllowed] = useState(Platform.OS !== 'web');

  useEffect(() => {
    const sub = AppState.addEventListener('change', (s) => setAway(s === 'background'));
    return () => sub.remove();
  }, []);
  useEffect(() => {
    if (allowed || typeof window === 'undefined') return;
    const allow = () => setAllowed(true);
    // 'click' and 'keydown' are what iPhone browsers accept as the player's own action.
    window.addEventListener('click', allow, { once: true, capture: true });
    window.addEventListener('keydown', allow, { once: true, capture: true });
    return () => {
      window.removeEventListener('click', allow, { capture: true });
      window.removeEventListener('keydown', allow, { capture: true });
    };
  }, [allowed]);

  const phase: Phase | undefined = state?.phase;
  const inGame = !!phase && phase !== 'lobby';
  useEffect(() => setGameAudio(inGame), [inGame]);

  const on = allowed && loaded && !away && !held && profile.musicOn !== false && wantsMusic(phase, isHost);
  useEffect(() => {
    setPlaying(on);
  }, [on]);
  return null;
}
