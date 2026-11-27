// A player's cartoon animal (the app's real art) with optional accessories,
// placed exactly like the app does (positions from the app's src/avatar/fit.json).
import { Img, useCurrentFrame, useVideoConfig } from 'remotion';
import FIT from '../../../src/avatar/fit.json';
import { art, type Animal, type Mood } from '../brand/assets';
import { bob, sway } from '../brand/motion';
import { staticFile } from 'remotion';

type Rect = [number, number, number, number, boolean, (number[] | null)?, string?];
const FITS = FIT as unknown as Record<string, Record<string, Rect[]>>;
const WORN = new Set(['gemcollar', 'spikedcollar', 'scarf', 'headphones-cups']);

const accessoryUrl = (id: string, variant?: string) => {
  const key = variant ? `${id}-${variant}` : id;
  return WORN.has(key) ? staticFile(`accessories/worn/${key}.png`) : art.accessory(id);
};

export interface AvatarProps {
  animal: Animal;
  mood?: Mood;
  size?: number;
  /** Accessory ids, e.g. ['crown'] or ['partyhat', 'heartglasses']. */
  accessories?: string[];
  /** Pixels of up/down float (0 = still). */
  bobAmount?: number;
  /** Degrees of side-to-side tilt (0 = still). */
  swayDegrees?: number;
  /** Phase offset in seconds so several avatars don't move in sync. */
  offset?: number;
  /** Turn the drop shadow off. */
  flat?: boolean;
  style?: React.CSSProperties;
}

export const Avatar: React.FC<AvatarProps> = ({
  animal, mood = 'neutral', size = 300, accessories = [], bobAmount = 14, swayDegrees = 4, offset = 0, flat, style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fits = FITS[animal] ?? FITS.dog;
  const layers = accessories.flatMap((id) => (fits[id] ?? []).map((rect, i) => ({ id, rect, key: `${id}-${i}` })));
  const behind = layers.filter((l) => l.rect[4]);
  const front = layers.filter((l) => !l.rect[4]);

  return (
    <div
      style={{
        position: 'relative', width: size, height: size,
        transform: `translateY(${bob(frame, fps, bobAmount, 3.2, offset)}px) rotate(${sway(frame, fps, swayDegrees, 2.6, offset)}deg)`,
        filter: flat ? undefined : `drop-shadow(0 ${size * 0.06}px ${size * 0.07}px rgba(0,0,0,0.45))`,
        ...style,
      }}
    >
      {behind.map((l) => <Layer key={l.key} id={l.id} rect={l.rect} size={size} />)}
      <Img src={art.avatar(animal, mood)} style={{ width: size, height: size, position: 'absolute', inset: 0 }} />
      {front.map((l) => <Layer key={l.key} id={l.id} rect={l.rect} size={size} />)}
    </div>
  );
};

const Layer: React.FC<{ id: string; rect: Rect; size: number }> = ({ id, rect, size }) => {
  const [l, t, w, h, , crop, variant] = rect;
  const box = { left: l * size, top: t * size, width: w * size, height: h * size };
  const src = accessoryUrl(id, variant ?? undefined);
  if (!crop) return <Img src={src} style={{ position: 'absolute', ...box }} />;
  const [y0, y1, x0, x1] = crop;
  return (
    <div
      style={{
        position: 'absolute', overflow: 'hidden',
        left: box.left + x0 * box.width, top: box.top + y0 * box.height,
        width: (x1 - x0) * box.width, height: (y1 - y0) * box.height,
      }}
    >
      <Img src={src} style={{ width: box.width, height: box.height, marginLeft: -x0 * box.width, marginTop: -y0 * box.height }} />
    </div>
  );
};
