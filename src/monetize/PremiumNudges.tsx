import { usePathname } from 'expo-router';
import { useT } from '@/i18n';
import { useEffect, useRef, useState } from 'react';
import { AppState, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { shouldShowIntro } from '@/state/intro';
import { useRoom } from '@/net/RoomProvider';
import { useProfile } from '@/state/profile';
import { useAccount } from '@/state/account';
import { launch, resetLaunch } from '@/state/launch';
import { router } from 'expo-router';
import { Icon, type IconName } from '@/ui/Icon';
import { Button, tap } from '@/ui/kit';
import { PopIn } from '@/ui/motion';
import { colors, fonts } from '@/ui/theme';
import { openPremium, premiumPrompts, type PremiumReason } from './openPremium';

/**
 * Premium prompts for free accounts, outside the game itself (Goals: revenue / Premium
 * conversion, without hurting the flow of play):
 *  1. "Upgrade to Premium" button, always on screen on the menus and the lobby, tucked into
 *     a corner that no screen uses for anything else.
 *  2. The Premium screen as the first thing on every app open (and after a long break).
 *     Not when the app was opened from a game invite: getting into the game comes first.
 *  3. Now and then, a small pop-up while moving around the menus or waiting in the lobby,
 *     capped so it never nags: at most one every 3 minutes and 4 per session, never in
 *     a round.
 */

/** Screens where the Premium prompts may appear (never during a round). */
const MENU_SCREENS = ['/', '/avatar', '/shop', '/account', '/join'];
/** Screens with the coin counter in the top-right corner: the button goes just below it. */
const COIN_SCREENS = ['/', '/avatar', '/shop'];

const POPUP_CHANCE = 0.3;
const POPUP_GAP_MS = 3 * 60_000;
const POPUP_MAX = 4;
/** Coming back to the app after this long counts as opening it again. */
const REOPEN_AFTER_MS = 30 * 60_000;

const TEASERS: { reason: PremiumReason; icon: IconName; title: string; body: string }[] = [
  { reason: 'party', icon: 'beer', title: 'Turn it into a Party', body: 'Party Mode and Spicy for your whole room. One payment, everyone plays.' },
  { reason: 'players', icon: 'users', title: 'Bring everyone', body: 'Free rooms stop at 10 players. Premium rooms have no limit.' },
  { reason: 'custom', icon: 'write', title: 'Your crew’s inside jokes', body: 'Write your own questions. They come up first in your games.' },
  { reason: 'ads', icon: 'ban', title: 'No more ads', body: 'Premium never shows ads. Pay once, keep it forever.' },
  { reason: 'avatar', icon: 'crown', title: 'Stand out', body: 'Premium-only avatar items and 2× coins on every game.' },
];

let popupsShown = 0;

function useNudgeContext() {
  const path = usePathname();
  const { state } = useRoom();
  const { profile, loaded } = useProfile();
  const inRoom = path === '/room' && !!state;
  const roomMenu = inRoom && (state!.phase === 'lobby' || state!.phase === 'podium');
  const onMenu = MENU_SCREENS.includes(path) || roomMenu;
  const free = loaded && !profile.premium;
  return { path, phase: inRoom ? state!.phase : undefined, onMenu, free, introPending: shouldShowIntro(profile.seenIntro) };
}

/** The always-visible yellow "👑 Upgrade to Premium" button. */
export function UpgradeButton() {
  const t = useT();
  const insets = useSafeAreaInsets();
  const { path, phase, onMenu, free } = useNudgeContext();
  // The podium's own reveal is busy at the top; the lobby and menus have this corner free.
  if (!free || !onMenu || phase === 'podium') return null;
  const top = insets.top + (COIN_SCREENS.includes(path) ? 62 : 14);
  const compact = path === '/room';
  return (
    <Pressable
      onPress={() => {
        tap('light');
        openPremium('general');
      }}
      accessibilityRole="button"
      accessibilityLabel={t('common.upgrade')}
      hitSlop={6}
      style={[styles.pill, compact && styles.pillCompact, { top }]}
    >
      <Icon name="crown" size={compact ? 16 : 14} color={colors.ink} strokeWidth={2.6} />
      {/* In the lobby the room logo is centred at the top: two short lines stay clear of it. */}
      <Text style={[styles.pillText, compact && styles.pillTextCompact]}>{compact ? t('common.upgradeTwoLines') : t('common.upgrade')}</Text>
    </Pressable>
  );
}

/**
 * Room under the coin counter for the Upgrade button, on screens whose content would
 * otherwise start right there (shop, avatar). Nothing for Premium accounts.
 */
export function UpgradeSpace() {
  const { profile, loaded } = useProfile();
  if (!loaded || profile.premium) return null;
  return <View style={{ height: 26 }} />;
}

/** The launch Premium screen and the occasional pop-up. */
export function PremiumNudges() {
  const { path, phase, onMenu, free, introPending } = useNudgeContext();
  const [teaser, setTeaser] = useState<(typeof TEASERS)[number]>();
  const startPath = useRef<string | undefined>(undefined);
  if (startPath.current === undefined) startPath.current = path;

  const account = useAccount();
  const [reopened, setReopened] = useState(0);

  // Opened from an invite (/join) or straight back into a running game (/room): no
  // Premium screen. Invited guests still see the sign-in screen (join.tsx); a phone
  // rejoining a game in progress (/room) skips it so the game isn't held up.
  useEffect(() => {
    if (startPath.current === '/join' || startPath.current === '/room') launch.premiumDone = true;
    if (startPath.current === '/room') launch.authDone = true;
  }, []);

  // 1. Every app open: the Premium screen for free accounts, right after the sign-in
  // screen (guests) and the one-time intro.
  useEffect(() => {
    if (launch.premiumDone || !free || introPending || !launch.authDone || path !== '/') return;
    launch.premiumDone = true;
    const t = setTimeout(() => openPremium('launch'), 600);
    return () => clearTimeout(t);
  }, [free, introPending, path, reopened, account.user]);

  // Coming back after a long break counts as a new app open: sign-in screen for guests,
  // then the Premium screen. (Never in the middle of a game.)
  const pathRef = useRef(path);
  pathRef.current = path;
  const accountRef = useRef(account);
  accountRef.current = account;
  useEffect(() => {
    let leftAt = 0;
    const sub = AppState.addEventListener('change', (s) => {
      if (s !== 'active') {
        leftAt = Date.now();
        return;
      }
      if (!leftAt || Date.now() - leftAt < REOPEN_AFTER_MS || !MENU_SCREENS.includes(pathRef.current)) return;
      resetLaunch();
      if (accountRef.current.user) launch.authDone = true;
      else router.push('/login');
      setReopened((n) => n + 1);
    });
    return () => sub.remove();
  }, []);

  // 3. Now and then, a pop-up when moving between menu screens or arriving in the lobby.
  useEffect(() => {
    if (!free || !onMenu || !launch.premiumDone || phase === 'podium') return;
    if (popupsShown >= POPUP_MAX || Date.now() - premiumPrompts.lastAt < POPUP_GAP_MS) return;
    if (Math.random() > POPUP_CHANCE) return;
    const t = setTimeout(() => {
      premiumPrompts.lastAt = Date.now();
      popupsShown += 1;
      setTeaser(TEASERS[Math.floor(Math.random() * TEASERS.length)]);
    }, 1200);
    return () => clearTimeout(t);
  }, [free, onMenu, path, phase]);

  // A game starting (or leaving the menus) closes the pop-up straight away.
  useEffect(() => {
    if (!onMenu) setTeaser(undefined);
  }, [onMenu]);

  if (!teaser) return null;
  const close = () => setTeaser(undefined);
  return (
    <Modal visible transparent animationType="fade" onRequestClose={close}>
      <Pressable style={styles.bg} onPress={close} accessibilityLabel="Close">
        <PopIn>
          <Pressable style={styles.card} onPress={() => {}}>
            <Pressable onPress={close} style={styles.x} accessibilityRole="button" accessibilityLabel="Close" hitSlop={10}>
              <Icon name="close" size={18} color={colors.white} />
            </Pressable>
            <View style={styles.crown}>
              <Icon name={teaser.icon} size={30} color={colors.ink} />
            </View>
            <Text style={styles.title}>{teaser.title}</Text>
            <Text style={styles.body}>{teaser.body}</Text>
            <Button
              icon="crown"
              label="See Premium"
              onPress={() => {
                close();
                openPremium(teaser.reason);
              }}
            />
            <Pressable onPress={close} accessibilityRole="button" style={{ padding: 6, alignSelf: 'center' }}>
              <Text style={styles.notNow}>Not now</Text>
            </Pressable>
          </Pressable>
        </PopIn>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  pill: {
    position: 'absolute',
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: colors.gold,
    borderRadius: 99,
    paddingHorizontal: 11,
    paddingVertical: 6,
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 6,
  },
  pillText: { color: colors.ink, fontFamily: fonts.bodyBold, fontSize: 13, letterSpacing: -0.1 },
  pillCompact: { borderRadius: 14, paddingHorizontal: 9, paddingVertical: 5, right: 10 },
  pillTextCompact: { fontSize: 11.5, lineHeight: 13 },
  bg: { flex: 1, backgroundColor: 'rgba(10,0,25,0.75)', alignItems: 'center', justifyContent: 'center', padding: 28 },
  card: { backgroundColor: '#2A0B52', borderRadius: 22, borderWidth: 1.5, borderColor: colors.gold, padding: 20, paddingTop: 26, gap: 10, width: 320, maxWidth: '100%', alignItems: 'stretch' },
  x: { position: 'absolute', top: 10, right: 10, width: 30, height: 30, borderRadius: 15, backgroundColor: 'rgba(255,255,255,0.12)', alignItems: 'center', justifyContent: 'center', zIndex: 2 },
  crown: { alignSelf: 'center', width: 58, height: 58, borderRadius: 29, backgroundColor: colors.gold, alignItems: 'center', justifyContent: 'center' },
  title: { color: colors.white, fontFamily: fonts.display, fontSize: 24, textAlign: 'center' },
  body: { color: '#E8DDF5', fontFamily: fonts.bodySemi, fontSize: 15, textAlign: 'center', lineHeight: 21, marginBottom: 4 },
  notNow: { color: colors.dim, fontFamily: fonts.bodyBold, fontSize: 14 },
});
