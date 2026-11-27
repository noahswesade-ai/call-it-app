import { Audio, Sequence } from 'remotion';
import { art, type SoundName } from '../brand/assets';

/** Plays one of the game's own sound effects at a given frame. */
export const Sfx: React.FC<{ name: SoundName; at: number; volume?: number }> = ({ name, at, volume = 0.8 }) => (
  <Sequence from={at} layout="none" name={`sfx: ${name}`}>
    <Audio src={art.sound(name)} volume={volume} />
  </Sequence>
);

/** Background music the owner supplies (file in public/music/). */
export const Music: React.FC<{ file: string; volume?: number; from?: number }> = ({ file, volume = 0.5, from = 0 }) => (
  <Sequence from={from} layout="none" name={`music: ${file}`}>
    <Audio src={art.music(file)} volume={volume} />
  </Sequence>
);
