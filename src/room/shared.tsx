import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AnimalAvatar, type Mood } from '@/avatar/AnimalAvatar';
import { Easing, ReduceMotion, useSharedValue, withTiming } from 'react-native-reanimated';
import type { GameState } from '@/game/engine';
import type { Player } from '@/game/types';
import { useRoom } from '@/net/RoomProvider';
import { Bob, Sway } from '@/ui/motion';
import { colors, fonts } from '@/ui/theme';

/** Milliseconds left in the current timed phase, corrected for the host's clock. */
export function useTimeLeft(endsAt: number | undefined): number {
  const { clockOffset } = useRoom();
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (endsAt === undefined) return;
    const t = setInterval(() => setNow(Date.now()), 100);
    return () => clearInterval(t);
  }, [endsAt]);
  if (endsAt === undefined) return 0;
  return Math.max(0, endsAt - (now + clockOffset));
}

/** Whole seconds left: redraws once a second instead of ten times. */
export function useSecondsLeft(endsAt: number | undefined): number {
  const { clockOffset } = useRoom();
  const read = () => (endsAt === undefined ? 0 : Math.max(0, Math.ceil((endsAt - Date.now() - clockOffset) / 1000)));
  const [secs, setSecs] = useState(read);
  useEffect(() => {
    setSecs(read());
    if (endsAt === undefined) return;
    const t = setInterval(() => setSecs(read()), 200);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [endsAt, clockOffset]);
  return secs;
}

/**
 * How much of a timed phase has passed (0 to 1), moving smoothly on the animation thread.
 * It always runs, even with the phone's "reduce motion" on: a frozen timer would mislead.
 */
export function useTimeProgress(endsAt: number | undefined, total: number) {
  const { clockOffset } = useRoom();
  const v = useSharedValue(0);
  // The host's clock is re-measured now and then; ignore changes too small to matter.
  const offset = Math.round(clockOffset / 100) * 100;
  useEffect(() => {
    if (endsAt === undefined) return;
    const left = Math.max(0, endsAt - Date.now() - offset);
    v.value = Math.max(0, Math.min(1, 1 - left / total));
    v.value = withTiming(1, { duration: left, easing: Easing.linear, reduceMotion: ReduceMotion.Never });
  }, [endsAt, total, offset, v]);
  return v;
}

export function playerById(state: GameState, id: string | undefined): Player | undefined {
  return state.players.find((p) => p.id === id);
}

export function PlayerBadge({
  player,
  size = 56,
  mood,
  label,
  color,
  bob,
  nameSize,
  width,
}: {
  player?: Player;
  size?: number;
  mood?: Mood;
  label?: string;
  color?: string;
  bob?: boolean;
  nameSize?: number;
  /** Fixed width (tight grids): the name gets all of it, without the little symbol. */
  width?: number;
}) {
  if (!player) return null;
  const avatar = (
    <Sway deg={size > 80 ? 4 : 6}>
      <AnimalAvatar avatar={player.avatar} size={size} mood={mood} premium={player.premium} />
    </Sway>
  );
  return (
    <View style={{ alignItems: 'center', width: width ?? size + 24 }}>
      {bob ? (
        <Bob amount={Math.max(3, size / 16)} duration={800 + (player.id.charCodeAt(0) % 5) * 120} delay={(player.id.charCodeAt(1) % 7) * 90}>
          {avatar}
        </Bob>
      ) : (
        avatar
      )}
      {width && label ? (
        <View style={styles.tag}>
          <Text style={styles.tagText} numberOfLines={1}>
            {label.replace(/^[^A-Za-zÀ-ÿ]+/, '')}
          </Text>
        </View>
      ) : null}
      <Text style={[styles.name, color ? { color } : null, { fontSize: nameSize ?? (size > 90 ? 22 : 14) }]} numberOfLines={1}>
        {width ? '' : player.isHost ? '🎙️ ' : player.premium ? '👑 ' : ''}
        {player.name}
      </Text>
      {label && !width ? <Text style={styles.label}>{label}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  name: { color: colors.white, fontFamily: fonts.display, textAlign: 'center' },
  // Sits over the avatar's lower edge, so everyone's name stays on one line across the row.
  tag: { height: 15, marginTop: -13, marginBottom: -2, paddingHorizontal: 6, borderRadius: 8, backgroundColor: colors.gold, justifyContent: 'center' },
  tagText: { color: colors.ink, fontFamily: fonts.bodyBold, fontSize: 10, lineHeight: 12 },
  label: { color: colors.gold, fontSize: 12, fontFamily: fonts.bodyBold },
});
