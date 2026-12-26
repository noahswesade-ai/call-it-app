import QRCode from 'react-native-qrcode-svg';
import { shareOrCopy } from '@/ui/share';
import { Platform } from 'react-native';
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Modal, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { AnimalAvatar } from '@/avatar/AnimalAvatar';
import { availableCategories, CATEGORIES, CATEGORY_BY_ID } from '@/content/categories';
import { canJoin, challengerPool, CUSTOM_ONLY_MIN, customOnlyStatus, FREE_MAX_PLAYERS, FREE_ROUNDS, host, isUnlocked, type GameState } from '@/game/engine';
import { notEveryoneWillPlay } from '@/game/selection';
import type { Category, Difficulty, GameSettings, Mode } from '@/game/types';
import { useRoom } from '@/net/RoomProvider';
import { partyFree } from '@/state/access';
import { SELLING } from '@/monetize/store';
import { unlockWithAd } from '@/monetize/unlock';
import { CategoryIcon } from '@/content/CategoryIcon';
import { onOnlineStatus } from '@/net/status';
import { useScreenSize } from '@/ui/screenSize';
import { useProfile } from '@/state/profile';
import { Body, Button, Card, Dim, H2, Row, Segmented, Toggle, tap } from '@/ui/kit';
import { Bob, PopIn, Pulse, SlideIn } from '@/ui/motion';
import { colors, fonts } from '@/ui/theme';
import { PlayerBadge } from './shared';
import { isBotId } from '@/net/RoomProvider';
import { AddQuestionBox, BoxButton, ModeRows } from './LobbyExtras';
import { KeyboardSafe } from '@/ui/keyboard';
import { Pressable } from '@/ui/Press';
import { playPop } from '@/ui/sound';
import { Icon, IconLabel, type IconName } from '@/ui/Icon';
import { Logo } from '@/ui/Logo';
import { openPremium } from '@/monetize/openPremium';
import { t, useT } from '@/i18n';
import { InviteFriendsSheet } from './InviteFriends';
import { WEB_GUEST } from '@/state/webGuest';
import { PlayerSheet } from './PlayerProfile';

/**
 * Link that opens the Join screen with the room code filled in. On the web it keeps
 * the site's sub-path (e.g. /call-it-app on GitHub Pages), which expo-linking drops.
 */
/** Difficulty chips in More settings (same look as the category chips). */
const DIFFS: { id: Difficulty; label: string; color: string }[] = [
  { id: 'E', get label() { return t('diff.E'); }, color: colors.green },
  { id: 'M', get label() { return t('diff.M'); }, color: colors.gold },
  { id: 'H', get label() { return t('diff.H'); }, color: colors.red },
];

export function inviteLink(code: string): string {
  // Website version (the game lives at …/play/app/ inside the Play page): link to the
  // Play page itself, which opens the game straight into this room.
  if (WEB_GUEST && typeof window !== 'undefined') {
    const play = window.location.pathname.replace(/\/app(\/.*)?$/, '/');
    return `${window.location.origin}${play}?join=${code}`;
  }
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    const base = window.location.pathname.replace(/\/(room|join|avatar|shop|paywall|welcome)?\/?$/, '');
    return `${window.location.origin}${base}/join?code=${code}`;
  }
  // From the phone app: the website, which works for everyone, with or without the app.
  // (An underdog:// link would do nothing on a phone that doesn't have the app.)
  return `https://playunderdog.online/play/?join=${code}`;
}

/** Adults only: Party & Spicy. */
export const ADULT_AGE = 18;

/**
 * Neutral age check before Party / Spicy: asks for a birth year instead of a
 * "Yes, I'm old enough" button (FTC COPPA guidance on neutral age screens). An
 * under-age answer is remembered, so going back and retrying doesn't unlock it.
 */
export function AgeGate({ visible, onConfirm, onCancel }: { visible: boolean; onConfirm: () => void; onCancel: () => void }) {
  const { profile, update } = useProfile();
  const [year, setYear] = useState('');
  const thisYear = new Date().getFullYear();
  const y = Number(year);
  const valid = /^\d{4}$/.test(year) && y > thisYear - 120 && y <= thisYear;
  const tooYoung = profile.birthYear !== undefined && thisYear - profile.birthYear < ADULT_AGE;
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <KeyboardSafe style={styles.modalBg} onClose={onCancel}>
        <PopIn>
          <View style={styles.gate}>
            <Text style={{ fontSize: 54, textAlign: 'center' }}>🍻</Text>
            {tooYoung ? (
              <>
                <Text style={styles.gateTitle}>{t('lob.adults')}</Text>
                <Text style={styles.gateBody}>{t('lob.classicYours')}</Text>
                <Button label={t('join.back')} onPress={onCancel} />
              </>
            ) : (
              <>
                <Text style={styles.gateTitle}>{t('lob.partyAge', { n: ADULT_AGE })}</Text>
                <Text style={styles.gateBody}>{t('lob.birthYear')}</Text>
                <TextInput
                  value={year}
                  onChangeText={(v) => setYear(v.replace(/[^0-9]/g, '').slice(0, 4))}
                  placeholder={t('lob.yyyy')}
                  placeholderTextColor="#8A84A6"
                  keyboardType="number-pad"
                  maxLength={4}
                  style={styles.yearInput}
                  accessibilityLabel={t('lob.birthYearA11y')}
                />
                <Text style={styles.gateSmall}>
                  {t('lob.drinkResponsibly')}
                </Text>
                <Button
                  label={t('lob.continue')}
                  disabled={!valid}
                  onPress={() => {
                    const adult = thisYear - y >= ADULT_AGE;
                    update({ birthYear: y, ...(adult ? { ageConfirmed: true } : {}) });
                    setYear('');
                    if (adult) onConfirm();
                  }}
                />
                <Button label={t('common.cancel')} variant="ghost" onPress={onCancel} />
              </>
            )}
          </View>
        </PopIn>
      </KeyboardSafe>
    </Modal>
  );
}

/** "Waiting for host…" with bouncing dots. */
function WaitingDots({ text }: { text: string }) {
  return (
    <Row style={{ justifyContent: 'center', gap: 4 }}>
      <Text style={styles.waiting}>{text}</Text>
      {[0, 1, 2].map((i) => (
        <Bob key={i} amount={6} duration={350} delay={i * 120}>
          <Text style={styles.waiting}>•</Text>
        </Bob>
      ))}
    </Row>
  );
}

/** The code, and the three ways to get friends in: a link, a QR code, or an invite to a friend. */
function CodeCard({ code, connection, onShare, shared, onQr, onFriends }: { code: string; connection?: string; onShare: () => void; shared: boolean; onQr: () => void; onFriends: () => void }) {
  const practice = connection === 'practice';
  const live = connection === 'relay' || connection === 'supabase';
  const [online, setOnline] = useState(false);
  useEffect(() => onOnlineStatus(setOnline), []);
  const small = useScreenSize().height < SHORT;
  const way = (icon: IconName, label: string, onPress: () => void) => (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={() => (tap('light'), onPress())} style={({ pressed }) => [styles.way, small && { height: 40 }, pressed && { opacity: 0.6 }]}>
      <Icon name={icon} size={17} color={colors.gold} strokeWidth={2.4} />
      <Text style={styles.wayText} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8}>
        {label}
      </Text>
    </Pressable>
  );
  return (
    <View style={[styles.half, small && styles.halfSmall, { alignItems: 'center' }]}>
      {/* The dot shows whether this phone reaches the game server: green when friends can join. */}
      <Row style={{ gap: 5 }}>
        {live ? <View style={[styles.liveDot, { backgroundColor: online ? colors.green : colors.red }]} /> : null}
        <Text style={styles.halfLabel}>{t(practice ? 'lobby.practice' : live && !online ? 'lobby.connecting' : 'lobby.code')}</Text>
      </Row>
      <Row style={{ gap: 4 }}>
        {code.split('').map((ch, i) => (
          <PopIn key={i} delay={i * 90}>
            <View style={[styles.codeTile, small && { height: 38 }]}>
              <Text style={styles.codeChar}>{ch}</Text>
            </View>
          </PopIn>
        ))}
      </Row>
      {practice ? (
        <View />
      ) : (
        <Row style={{ gap: 5, alignSelf: 'stretch' }}>
          {way(shared ? 'check' : 'share', t('lobby.share'), onShare)}
          {way('qr', 'QR', onQr)}
          {way('users', t('home.friends'), onFriends)}
        </Row>
      )}
    </View>
  );
}

/** Your own animal and name. Customizing happens here while waiting for the host. */
function YouCard() {
  const { profile, update } = useProfile();
  const [name, setName] = useState(profile.name);
  const [editing, setEditing] = useState(!profile.namedByUser);
  const small = useScreenSize().height < SHORT;
  const ring = useSharedValue(0);
  useEffect(() => {
    ring.value = withRepeat(withTiming(1, { duration: 900, easing: Easing.inOut(Easing.sin) }), -1, true);
  }, [ring]);
  const ringStyle = useAnimatedStyle(() => ({ opacity: profile.namedByUser ? 0 : 0.4 + ring.value * 0.6 }));

  const save = () => {
    const n = name.trim();
    if (n) update({ name: n, namedByUser: true });
    else setName(profile.name);
    setEditing(false);
  };

  return (
    <View style={[styles.half, small && styles.halfSmall, styles.you]}>
      <Row style={{ gap: 8 }}>
        <Pressable onPress={() => router.push('/avatar')} accessibilityRole="button" accessibilityLabel={t('lob.customizeA11y')}>
          <Bob amount={3} duration={900}>
            <AnimalAvatar avatar={profile.avatar} size={editing ? 40 : small ? 52 : 58} mood="happy" premium={profile.premium} />
          </Bob>
        </Pressable>
        <View style={{ flex: 1, gap: 2 }}>
          {editing ? <Text style={styles.youLabel}>{t('lob.yourName')}</Text> : null}
          {editing ? (
            <View>
              <Animated.View style={[styles.nameRing, ringStyle]} pointerEvents="none" />
              <TextInput
                value={name}
                onChangeText={setName}
                onBlur={save}
                onSubmitEditing={save}
                maxLength={16}
                autoFocus={profile.namedByUser}
                selectTextOnFocus
                placeholder={t('lob.yourName')}
                placeholderTextColor="#8A84A6"
                style={styles.nameInput}
              />
            </View>
          ) : (
            <Pressable onPress={() => setEditing(true)} style={styles.nameStatic} accessibilityRole="button" accessibilityLabel={`${t('lob.yourName')}: ${profile.name}`}>
              <Row style={{ gap: 5 }}>
                <Text style={styles.youLabel}>{t('lobby.you')}</Text>
                <Icon name="edit" size={12} color={colors.gold} />
              </Row>
              <Text style={styles.nameText} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.65}>
                {profile.name}
              </Text>
            </Pressable>
          )}
        </View>
      </Row>
      <BoxButton icon="palette" label={t('lobby.customize')} color="violet" onPress={() => router.push('/avatar')} />
    </View>
  );
}

/** Below this screen height (iPhone SE and the like) the lobby uses tighter spacing. */
export const SHORT = 740;
const PER_ROW = 5;

/**
 * Everyone in the lobby, five to a row. The box takes whatever height is left on this phone,
 * and the avatars are sized to fit it, so the lobby never needs to scroll or shrink.
 */
function PlayersBox({ state, small, popDelay, onPlayer, onInvite }: { state: GameState; small: boolean; popDelay: Record<string, number>; onPlayer: (id: string) => void; onInvite?: () => void }) {
  const [box, setBox] = useState({ w: 0, h: 0 });
  const invite = onInvite && canJoin(state);
  const cells = state.players.length + (invite ? 1 : 0);
  const perRow = cells > 12 ? 7 : cells > 10 ? 6 : PER_ROW;
  const rows = Math.max(1, Math.ceil(cells / perRow));
  const cellW = Math.floor(box.w / perRow);
  const cellH = Math.min(112, Math.floor(box.h / rows));
  // The name under each avatar takes about 20.
  const size = Math.max(26, Math.min(64, cellW - 8, cellH - 21));
  return (
    <View style={[styles.half, small && styles.halfSmall, { flex: 0, flexGrow: 1, gap: 4 }]}>
      <Row style={{ justifyContent: 'space-between' }}>
        <Text style={styles.boxTitle}>{t('lob.players')}</Text>
        <Text style={styles.count}>
          {state.players.length}
          {host(state)?.premium ? '' : ` / ${FREE_MAX_PLAYERS}`}
        </Text>
      </Row>
      <View style={{ flexGrow: 1, minHeight: rows * (rows > 2 ? 47 : small ? 56 : 62) }} onLayout={(e) => setBox({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}>
        {box.w > 0 && (
          <View style={styles.players}>
            {state.players.map((p) => (
              <PopIn key={p.id} delay={popDelay[p.id]} from={0.2} style={{ width: cellW, height: cellH, alignItems: 'center' }}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={t('lob.playerA11y', { name: p.name })}
                  onPress={() => {
                    tap('light');
                    onPlayer(p.id);
                  }}
                >
                  <PlayerBadge player={p} size={size} width={cellW} nameSize={13} bob label={p.isHost ? (p.playing ? t('lob.hostBadge') : t('lob.judgingBadge')) : undefined} />
                  {p.accountId ? (
                    <View style={[styles.accountDot, { right: (cellW - size) / 2 - 4 }]} accessibilityLabel={t('pp.account')}>
                      <Icon name="verified" size={11} color={colors.ink} strokeWidth={2.6} />
                    </View>
                  ) : null}
                </Pressable>
              </PopIn>
            ))}
            {invite ? (
              <Pressable accessibilityRole="button" accessibilityLabel={t('invite.button')} onPress={() => (tap('light'), onInvite())} style={{ width: cellW, height: cellH, alignItems: 'center' }}>
                <View style={[styles.slot, { width: size - 4, height: size - 4, borderRadius: size, margin: 2 }]}>
                  <Icon name="plus" size={20} color={colors.dim} />
                </View>
                <Text style={styles.slotText} numberOfLines={1}>
                  {t('invite.send')}
                </Text>
              </Pressable>
            ) : null}
          </View>
        )}
      </View>
    </View>
  );
}

/** Host only: hand hosting to another player (in "More settings"). */
function HandOver({
  state,
  myId,
  target,
  onPick,
  onConfirm,
}: {
  state: GameState;
  myId: string;
  target?: { id: string; name: string };
  onPick: (t?: { id: string; name: string }) => void;
  onConfirm: () => void;
}) {
  const others = state.players.filter((p) => p.id !== myId && !isBotId(p.id) && p.connected !== false);
  if (others.length === 0) return null;
  return (
    <View style={{ gap: 6 }}>
      <IconLabel icon="crown" textStyle={{ color: colors.white, fontSize: 16, fontFamily: fonts.bodySemi }}>{t('lob.makeHostTitle')}</IconLabel>
      {target ? (
        <View style={styles.handConfirm}>
          <Text style={styles.gateBody}>{t('lob.makeHostConfirm', { name: target.name })}</Text>
          <Row>
            <Button style={{ flex: 1 }} small variant="ghost" label={t('common.cancel')} onPress={() => onPick(undefined)} />
            <Button style={{ flex: 1 }} small variant="green" label={t('lob.yesName', { name: target.name })} onPress={onConfirm} />
          </Row>
        </View>
      ) : (
        <View style={styles.cats}>
          {others.map((p) => (
            <Pressable key={p.id} onPress={() => onPick({ id: p.id, name: p.name })} style={styles.handChip} accessibilityRole="button" accessibilityLabel={t('lob.makeHostA11y', { name: p.name })}>
              <AnimalAvatar avatar={p.avatar} size={26} mood="happy" />
              <Text style={styles.catText}>{p.name}</Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}

/** Time between two avatars popping in (ms). */
const POP_STEP = 120;

export function Lobby({ state }: { state: GameState }) {
  const { isHost, dispatch, connection, leaveRoom, myId } = useRoom();
  // The player whose card is open (tap an avatar: stats, Add friend, Report; host: Remove).
  const [profileOf, setProfileOf] = useState<string>();
  const [shared, setShared] = useState(false);
  const small = useScreenSize().height < SHORT;
  const [showQr, setShowQr] = useState(false);
  const [showFriends, setShowFriends] = useState(false);
  useT(); // re-render when the language changes
  const { profile, update } = useProfile();
  const [ageGateFor, setAgeGateFor] = useState<'party' | 'spicy' | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const s = state.settings;
  const hostPlayer = host(state);
  const hostPremium = !!hostPlayer?.premium;
  const partyOpen = isUnlocked(state, 'party') || partyFree(profile);
  const spicyOpen = isUnlocked(state, 'spicy');
  const [adBusy, setAdBusy] = useState(false);
  // Premium-only settings: hidden from free hosts while Premium can't be bought.
  const showPremiumSettings = hostPremium || SELLING;

  const set = (patch: Partial<GameSettings>) => dispatch({ type: 'updateSettings', patch });

  const applyMode = (mode: Mode, spicy: boolean) => {
    const avail = availableCategories(mode, spicy);
    // Free hosts always have every category on; Premium keeps their toggles.
    const categories = hostPremium ? avail.filter((c) => s.categories.includes(c) || (c === 'party' && s.mode !== 'party') || (c === 'spicy' && !s.spicy)) : avail;
    if (s.onlyCustom && !customOnlyStatus(state, categories).ready) {
      setOnlyWarn(customOnlyStatus(state, categories).short);
      return set({ mode, spicy, categories, onlyCustom: false });
    }
    set({ mode, spicy, categories });
  };
  // Party and Spicy are separate switches: either one, both or neither.
  const switchOn = async (what: 'party' | 'spicy') => {
    if (!(what === 'party' ? partyOpen : spicyOpen)) {
      if (adBusy) return;
      setAdBusy(true);
      const ok = await unlockWithAd();
      setAdBusy(false);
      if (!ok) return;
      dispatch({ type: 'unlock', feature: what });
    }
    if (what === 'party') applyMode('party', s.spicy);
    else applyMode(s.mode, true);
  };
  // Age first: nobody under 18 is shown a video for an 18+ mode.
  const askFor = (what: 'party' | 'spicy') => (profile.ageConfirmed ? void switchOn(what) : setAgeGateFor(what));
  const setParty = (v: boolean) => (v ? askFor('party') : applyMode('classic', s.spicy));
  const setSpicy = (v: boolean) => (v ? askFor('spicy') : applyMode(s.mode, false));
  const toggleCategory = (c: Category) => {
    if (!hostPremium) return openPremium('categories');
    const on = s.categories.includes(c);
    if (on && s.categories.length <= 1) return;
    const categories = on ? s.categories.filter((x) => x !== c) : [...s.categories, c];
    // Adding a category the lobby hasn't written 10 questions for switches "only ours" off.
    if (s.onlyCustom && !customOnlyStatus(state, categories).ready) {
      setOnlyWarn(customOnlyStatus(state, categories).short);
      return set({ categories, onlyCustom: false });
    }
    set({ categories });
  };
  const [onlyWarn, setOnlyWarn] = useState<{ category: Category; count: number }[]>();
  const setOnlyCustom = (v: boolean) => {
    if (!hostPremium) return openPremium('custom');
    if (!v) return set({ onlyCustom: false });
    const st = customOnlyStatus(state);
    if (!st.ready) return setOnlyWarn(st.short);
    set({ onlyCustom: true });
  };
  const [handTo, setHandTo] = useState<{ id: string; name: string }>();

  // A pop for every avatar as it appears: the ones already here one after another, then each
  // new player the moment they join.
  const popped = useRef(new Set<string>());
  const popDelay = useRef<Record<string, number>>({});
  const fresh = state.players.filter((p) => !(p.id in popDelay.current));
  fresh.forEach((p, i) => (popDelay.current[p.id] = Math.min(i, 9) * POP_STEP));
  const ids = state.players.map((p) => p.id).join(',');
  useEffect(() => {
    const now = state.players.filter((p) => !popped.current.has(p.id));
    now.forEach((p) => {
      popped.current.add(p.id);
      setTimeout(() => playPop(1.7), popDelay.current[p.id] + 40);
    });
    // Someone who leaves and comes back pops again.
    for (const id of [...popped.current]) {
      if (!state.players.some((p) => p.id === id)) {
        popped.current.delete(id);
        delete popDelay.current[id];
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids]);

  const guestNeedsAgeGate = !isHost && (s.mode === 'party' || s.spicy) && !profile.ageConfirmed;
  const pool = challengerPool(state);
  const link = inviteLink(state.code);
  const ready = pool.length >= 2;

  return (
    <View style={{ gap: small ? 7 : 10, flexGrow: 1 }}>
      {/* The ☰ menu button sits left of the logo (GameMenu, drawn by the room screen). */}
      <Logo width={small ? 44 : 62} style={{ alignSelf: 'center' }} />
      <View style={[styles.two, { gap: small ? 7 : 10 }]}>
        <YouCard />
        <CodeCard
          code={state.code}
          connection={connection}
          shared={shared}
          onShare={async () => {
            const r = await shareOrCopy(t('lob.shareInvite', { code: state.code }), link);
            if (r !== 'copied' && r !== 'shared') return;
            setShared(true);
            setTimeout(() => setShared(false), 2500);
          }}
          onQr={() => setShowQr(true)}
          onFriends={() => setShowFriends(true)}
        />
      </View>
      <InviteFriendsSheet
        visible={showFriends}
        onClose={() => setShowFriends(false)}
        code={state.code}
        inLobby={state.players.map((p) => p.accountId).filter((x): x is string => !!x)}
      />
      <Modal visible={showQr} transparent animationType="fade" onRequestClose={() => setShowQr(false)}>
        <Pressable style={styles.modalBg} onPress={() => setShowQr(false)} accessibilityLabel={t('lob.closeQr')}>
          <PopIn>
            <View style={styles.qrCard}>
              <Text style={styles.gateTitle}>{t('lob.scan')}</Text>
              <View style={styles.qrWhite}>
                <QRCode value={link} size={220} />
              </View>
              <Text style={styles.gateBody}>{t('lob.scanBody')}</Text>
              <Text style={styles.gateSmall}>{t('lob.tapClose')}</Text>
            </View>
          </PopIn>
        </Pressable>
      </Modal>
      {connection === 'broadcast' && <Dim style={{ textAlign: 'center', fontSize: 13 }}>{t('lob.testMode')}</Dim>}

      <PlayersBox state={state} small={small} popDelay={popDelay.current} onPlayer={setProfileOf} onInvite={connection === 'practice' ? undefined : () => setShowFriends(true)} />

      <View style={[styles.two, { gap: small ? 7 : 10 }]}>
        <View style={[styles.half, small && styles.halfSmall, s.mode === 'party' && { borderColor: colors.neon, backgroundColor: 'rgba(42,10,74,0.75)' }]}>
          <Text style={styles.boxTitle}>{t('lobby.settings')}</Text>
          <ModeRows
            party={s.mode === 'party'}
            spicy={s.spicy}
            partyLocked={!partyOpen}
            spicyLocked={!spicyOpen}
            busy={adBusy}
            interactive={isHost}
            onParty={setParty}
            onSpicy={setSpicy}
          />
          {small && isHost ? null : <Dim style={{ fontSize: 12.5, lineHeight: 16 }}>{t('lobby.sum', { r: s.rounds, s: s.betSeconds ?? 30 })}</Dim>}
          {isHost ? <BoxButton icon="settings" label={t('lobby.more')} color="violet" onPress={() => setShowSettings(true)} /> : null}
        </View>
        <AddQuestionBox state={state} small={small} />
      </View>

      {isHost ? (
        <Pulse active={ready} scale={1.03} duration={700}>
          <Button
            big={!small}
            huge={ready}
            variant="green"
            label={ready ? t('lob.letsPlay') : t('lob.waitingPlayers')}
            disabled={!ready}
            onPress={() => {
              if (s.mode === 'party' && !isUnlocked(state, 'party')) update({ partyTrialUsed: true });
              dispatch({ type: 'start', now: Date.now() });
            }}
          />
        </Pulse>
      ) : (
        <View style={styles.waitBox}>
          <WaitingDots text={t('lob.waitingHost', { name: hostPlayer?.name ?? t('ph.theHost') })} />
        </View>
      )}
      <PlayerSheet player={state.players.find((p) => p.id === profileOf)} state={state} onClose={() => setProfileOf(undefined)} />

      <Modal visible={showSettings} transparent animationType="slide" onRequestClose={() => setShowSettings(false)}>
        <View style={styles.sheetBg}>
          <View style={styles.sheet}>
           <ScrollView contentContainerStyle={{ gap: 10 }}>
            <IconLabel icon="settings" size={20} textStyle={{ color: colors.white, fontSize: 20, fontFamily: fonts.display }}>{t('lob.settings')}</IconLabel>
            {s.mode === 'party' && (
              <View style={styles.sipRules}>
                <Text style={styles.sipRulesText}>{t('lob.sipRule1')}</Text>
                <Text style={styles.sipRulesText}>{t('lob.sipRule2')}</Text>
              </View>
            )}
            {!canJoin(state) && <Dim style={{ color: colors.gold }}>{t(SELLING ? 'lob.roomFull' : 'lob.roomFullFree')}</Dim>}
            {showPremiumSettings && (
              <Toggle
                icon="write"
                label={t('lob.onlyOurs')}
                hint={t('lob.onlyOursHint', { n: CUSTOM_ONLY_MIN })}
                locked={!hostPremium}
                value={!!s.onlyCustom}
                onChange={setOnlyCustom}
              />
            )}
            <Toggle
              label={t('lob.imPlaying')}
              hint={t('lob.imPlayingHint')}
              value={!!hostPlayer?.playing}
              onChange={(v) => dispatch({ type: 'setHostPlaying', playing: v })}
            />
            <Body>{t('lob.bettingTime')}</Body>
            <Segmented<number>
              options={[30, 45, 60].map((n) => ({ value: n, label: `${n}s` }))}
              value={s.betSeconds ?? 30}
              onChange={(n) => set({ betSeconds: n })}
            />
            <Dim style={{ fontSize: 12, marginTop: -4 }}>{t('lob.bettingHint')}</Dim>
            {showPremiumSettings && (
              <>
                <Body>{t('lob.rounds')}</Body>
                <Segmented<number>
                  locked={!hostPremium}
                  options={[5, 10, 15, 20].map((n) => ({ value: n, label: String(n) }))}
                  value={s.rounds}
                  onChange={(n) => (hostPremium ? set({ rounds: n }) : n !== FREE_ROUNDS && openPremium('rounds'))}
                />
              </>
            )}
            {notEveryoneWillPlay(pool.length, s.rounds) && (
              <Dim>
                {t('lob.notEveryone', { r: s.rounds, p: pool.length })}
              </Dim>
            )}
            {showPremiumSettings && (
              <>
                <Row style={{ gap: 6 }}>
                  <Body>{t('lob.categories')}</Body>
                  {hostPremium ? null : <Icon name="lock" size={15} color={colors.gold} />}
                </Row>
                <View style={styles.cats}>
                  {CATEGORIES.filter((c) => availableCategories(s.mode, s.spicy).includes(c.id)).map((c) => {
                    const on = s.categories.includes(c.id);
                    return (
                      <Pressable
                        key={c.id}
                        accessibilityRole="switch"
                        accessibilityState={{ checked: on }}
                        onPress={() => {
                          tap();
                          toggleCategory(c.id);
                        }}
                        style={[styles.cat, { borderColor: c.color, backgroundColor: on ? c.color : 'transparent' }]}
                      >
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                          <CategoryIcon category={c.id} size={22} />
                          <Text style={[styles.catText, on && { color: colors.ink }]}>{c.label}</Text>
                        </View>
                      </Pressable>
                    );
                  })}
                </View>
                <Row style={{ gap: 6 }}>
                  <Body>{t('lob.difficulty')}</Body>
                  {hostPremium ? null : <Icon name="lock" size={15} color={colors.gold} />}
                </Row>
                <View style={styles.cats}>
                  {DIFFS.map((d) => {
                    const chosen = s.difficulties?.length ? s.difficulties : DIFFS.map((x) => x.id);
                    const on = chosen.includes(d.id);
                    return (
                      <Pressable
                        key={d.id}
                        accessibilityRole="switch"
                        accessibilityState={{ checked: on }}
                        accessibilityLabel={t('lob.diffA11y', { d: d.label })}
                        onPress={() => {
                          tap();
                          if (!hostPremium) return openPremium('categories');
                          if (on && chosen.length <= 1) return; // at least one stays on
                          const next = on ? chosen.filter((x) => x !== d.id) : [...chosen, d.id];
                          set({ difficulties: next.length === 3 ? [] : DIFFS.map((x) => x.id).filter((x) => next.includes(x)) });
                        }}
                        style={[styles.cat, { borderColor: d.color, backgroundColor: on ? d.color : 'transparent' }]}
                      >
                        <Text style={[styles.catText, on && { color: colors.ink }]}>{d.label}</Text>
                      </Pressable>
                    );
                  })}
                </View>
                <Dim style={{ fontSize: 12 }}>{t('lob.diffHint')}</Dim>
              </>
            )}
            <HandOver state={state} myId={myId} target={handTo} onPick={setHandTo} onConfirm={() => {
              if (handTo) dispatch({ type: 'transferHost', to: handTo.id });
              setHandTo(undefined);
              setShowSettings(false);
            }} />
            <Button label={t('common.done')} onPress={() => setShowSettings(false)} />
           </ScrollView>
            {onlyWarn && (
              <View style={styles.warnWrap}>
                <PopIn>
                  <View style={styles.gate}>
                    <Text style={{ fontSize: 44, textAlign: 'center' }}>✍️</Text>
                    <Text style={[styles.gateTitle, { fontSize: 24 }]}>{t('lob.notEnoughTitle')}</Text>
                    <Text style={styles.gateBody}>
                      {t('lob.notEnoughBody', { n: CUSTOM_ONLY_MIN })}
                    </Text>
                    {onlyWarn.map((x) => (
                      <Text key={x.category} style={styles.gateSmall}>
                        {CATEGORY_BY_ID[x.category]?.emoji} {CATEGORY_BY_ID[x.category]?.label}: {x.count} / {CUSTOM_ONLY_MIN}
                      </Text>
                    ))}
                    <Text style={styles.gateSmall}>{t('lob.notEnoughHint')}</Text>
                    <Button label={t('lob.gotIt')} onPress={() => setOnlyWarn(undefined)} />
                  </View>
                </PopIn>
              </View>
            )}
          </View>
        </View>
      </Modal>
      <AgeGate
        visible={ageGateFor !== null || guestNeedsAgeGate}
        onConfirm={() => {
          update({ ageConfirmed: true });
          const what = ageGateFor;
          setAgeGateFor(null);
          if (what) void switchOn(what);
        }}
        onCancel={() => {
          setAgeGateFor(null);
          if (guestNeedsAgeGate) {
            leaveRoom();
            router.replace('/');
          }
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  two: { flexDirection: 'row', alignItems: 'stretch' },
  half: { flex: 1, backgroundColor: colors.card, borderRadius: 20, borderWidth: 1.5, borderColor: colors.cardBorder, padding: 12, gap: 9, justifyContent: 'space-between' },
  halfSmall: { padding: 9, gap: 6 },
  halfLabel: { color: colors.dim, fontFamily: fonts.bodyBold, fontSize: 12.5 },
  boxTitle: { color: colors.white, fontFamily: fonts.display, fontSize: 17 },
  liveDot: { width: 8, height: 8, borderRadius: 4 },
  codeTile: {
    width: 32,
    height: 44,
    borderRadius: 10,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 4,
    borderBottomColor: '#C9B8F0',
  },
  codeChar: { color: colors.ink, fontFamily: fonts.display, fontSize: 25, lineHeight: 31 },
  way: { flex: 1, height: 46, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.09)', borderWidth: 1, borderColor: colors.cardBorder, alignItems: 'center', justifyContent: 'center', gap: 1, paddingHorizontal: 2 },
  wayText: { color: colors.white, fontFamily: fonts.bodyBold, fontSize: 11 },
  you: { backgroundColor: 'rgba(255,201,60,0.12)', borderColor: 'rgba(255,201,60,0.5)' },
  youLabel: { color: colors.gold, fontFamily: fonts.bodyBold, fontSize: 12.5 },
  nameRing: { position: 'absolute', top: -3, left: -3, right: -3, bottom: -3, borderRadius: 12, borderWidth: 2.5, borderColor: colors.gold },
  nameInput: { backgroundColor: colors.white, color: colors.ink, fontFamily: fonts.display, fontSize: 16, paddingHorizontal: 8, paddingVertical: 6, borderRadius: 10, width: '100%' },
  nameStatic: { gap: 1 },
  nameText: { color: colors.white, fontFamily: fonts.display, fontSize: 19 },
  slot: { borderWidth: 2, borderStyle: 'dashed', borderColor: 'rgba(255,255,255,0.28)', alignItems: 'center', justifyContent: 'center' },
  slotText: { color: colors.dim, fontFamily: fonts.bodyBold, fontSize: 12.5 },
  waitBox: { borderRadius: 22, borderWidth: 1.5, borderColor: colors.cardBorder, backgroundColor: colors.card, minHeight: 60, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 12 },
  sipRules: { backgroundColor: 'rgba(0,0,0,0.25)', borderRadius: 14, padding: 10, gap: 2 },
  sipRulesText: { color: colors.white, fontFamily: fonts.bodySemi, fontSize: 14 },
  count: { color: colors.gold, fontFamily: fonts.display, fontSize: 20 },
  players: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, flexDirection: 'row', flexWrap: 'wrap', alignContent: 'space-evenly' },
  // Gold tick on avatars of players with an account (guests have none).
  accountDot: {
    position: 'absolute',
    top: 0,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.gold,
    borderWidth: 2,
    borderColor: colors.bgBottom,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cats: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  cat: { borderWidth: 2.5, borderRadius: 99, paddingHorizontal: 12, paddingVertical: 7 },
  catText: { color: colors.white, fontFamily: fonts.display, fontSize: 15 },
  waiting: { color: colors.white, fontFamily: fonts.bodySemi, fontSize: 16 },
  sheetBg: { flex: 1, backgroundColor: 'rgba(10,0,25,0.7)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: '#2A0E55', borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 20, maxHeight: '92%', maxWidth: 560, width: '100%', alignSelf: 'center' },
  modalBg: { flex: 1, backgroundColor: 'rgba(10,0,25,0.8)', alignItems: 'center', justifyContent: 'center', padding: 20 },
  qrCard: { backgroundColor: '#2A0E55', borderColor: colors.gold, borderWidth: 3, borderRadius: 28, padding: 22, gap: 12, alignItems: 'center', maxWidth: 380 },
  qrWhite: { backgroundColor: colors.white, padding: 14, borderRadius: 18 },
  warnWrap: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(10,0,25,0.85)', borderTopLeftRadius: 28, borderTopRightRadius: 28, alignItems: 'center', justifyContent: 'center', padding: 14 },
  handChip: { flexDirection: 'row', alignItems: 'center', gap: 6, borderWidth: 2, borderColor: colors.gold, borderRadius: 99, paddingLeft: 4, paddingRight: 12, paddingVertical: 3 },
  handConfirm: { backgroundColor: 'rgba(0,0,0,0.3)', borderRadius: 16, padding: 10, gap: 8 },
  gate: {
    backgroundColor: colors.party,
    borderColor: colors.neon,
    borderWidth: 3,
    borderRadius: 28,
    padding: 22,
    gap: 12,
    maxWidth: 420,
    width: '100%',
  },
  yearInput: {
    backgroundColor: colors.white,
    color: colors.ink,
    fontFamily: fonts.display,
    fontSize: 30,
    textAlign: 'center',
    letterSpacing: 6,
    borderRadius: 14,
    paddingVertical: 8,
    alignSelf: 'center',
    width: 170,
  },
  gateTitle: { color: colors.white, fontFamily: fonts.display, fontSize: 30, textAlign: 'center' },
  gateBody: { color: colors.white, fontFamily: fonts.bodySemi, fontSize: 17, textAlign: 'center' },
  gateSmall: { color: '#E9C9F5', fontFamily: fonts.body, fontSize: 14, textAlign: 'center' },
});
