import { Audio } from '@remotion/media';
import { art, type SoundName } from '../brand/assets';

/** Plays one of the game's own sound effects at a given frame. */
export const Sfx: React.FC<{ name: SoundName; at: number; volume?: number }> = ({ name, at, volume = 0.8 }) => (
  <Audio src={art.sound(name)} from={at} volume={volume} name={`sfx: ${name}`} />
);

/** Background music the owner supplies (file in public/music/). */
export const Music: React.FC<{ file: string; volume?: number; from?: number }> = ({ file, volume = 0.5, from = 0 }) => (
  <Audio src={art.music(file)} from={from} volume={volume} name={`music: ${file}`} />
);
