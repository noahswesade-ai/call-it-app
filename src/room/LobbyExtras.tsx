import { LinearGradient } from 'expo-linear-gradient';
import { t } from '@/i18n';
import { useEffect, useState } from 'react';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { availableCategories, CATEGORIES } from '@/content/categories';
import { CategoryIcon } from '@/content/CategoryIcon';
import { randomId } from '@/game/rng';
import type { Category, Difficulty, Question, QuestionType } from '@/game/types';
import { Button, LiftRing, Segmented, tap, useLift } from '@/ui/kit';
import { PopIn, Pulse } from '@/ui/motion';
import { colors, fonts } from '@/ui/theme';
import { CUSTOM_ONLY_MIN, isUnlocked, type GameState } from '@/game/engine';
import { router } from 'expo-router';
import { useProfile } from '@/state/profile';
import { MyQuestionsList } from './MyQuestions';
import { isAllowedQuestion } from '@/content/moderation';
import { useRoom } from '@/net/RoomProvider';
import { Icon, IconLabel, type IconName } from '@/ui/Icon';
import { unlockWithAd } from '@/monetize/unlock';
import { WEB_GUEST } from '@/state/webGuest';

/**
 * The two big Party / Spicy switches, independent of each other. Always on the lobby screen.
 * Without Premium, a locked one opens for a game with a short video.
 */
export function ModeTiles({
  party,
  spicy,
  partyLocked,
  spicyLocked,
  busy,
  interactive,
  onParty,
  onSpicy,
}: {
  party: boolean;
  spicy: boolean;
  /** Needs a video (or Premium) before it can be switched on. */
  partyLocked: boolean;
  spicyLocked: boolean;
  /** A video is loading or playing. */
  busy?: boolean;
  interactive: boolean;
  onParty?: (v: boolean) => void;
  onSpicy?: (v: boolean) => void;
}) {
  return (
    <View style={styles.tiles}>
      <Tile
        on={party}
        locked={partyLocked}
        interactive={interactive && !busy}
        emoji=""
        icon="beer"
        title={t('home.party')}
        sub={t('lx.partySub')}
        colorsOn={['#B03A8C', '#5B2A9E']}
        onPress={() => onParty?.(!party)}
      />
      <Tile
        on={spicy}
        locked={spicyLocked}
        interactive={interactive && !busy}
        emoji="🌶️"
        title="Spicy"
        sub={t('lx.spicySub')}
        colorsOn={['#D8434F', '#8E1F4A']}
        onPress={() => onSpicy?.(!spicy)}
      />
    </View>
  );
}

/** What opening a locked feature takes: a video in the app, the app itself on the website. */
const unlockText = () => t(WEB_GUEST ? 'web.getApp' : 'lx.watchUnlock');

function Tile({
  on,
  locked,
  interactive,
  emoji,
  icon,
  title,
  sub,
  colorsOn,
  onPress,
}: {
  on: boolean;
  locked: boolean;
  interactive: boolean;
  emoji: string;
  icon?: IconName;
  title: string;
  sub: string;
  colorsOn: [string, string];
  onPress: () => void;
}) {
  // A wide row: icon, name and description, and a clear on/off switch on the right.
  const body = (
    <View style={[styles.tile, on ? styles.tileOn : locked ? styles.tileLocked : styles.tileOff]}>
      <LinearGradient
        colors={on ? colorsOn : locked ? ['#3E1670', '#300F58'] : ['rgba(255,255,255,0.07)', 'rgba(255,255,255,0.03)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.tileIcon}>
        {icon ? <Icon name={icon} size={24} color={colors.white} /> : <Text style={styles.tileEmoji}>{emoji}</Text>}
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.tileTitle}>{title}</Text>
        <Text style={styles.tileSub}>{locked ? unlockText() : sub}</Text>
      </View>
      <ModeSwitch on={on} locked={locked} />
    </View>
  );
  const pulsing = interactive && !on;
  const tappable = interactive;
  const { scaleStyle, ringStyle, handlers } = useLift(tappable);
  return (
    <Pressable
      disabled={!tappable}
      {...handlers}
      accessibilityRole="switch"
      accessibilityState={{ checked: on }}
      accessibilityLabel={title}
      onPress={() => {
        tap('medium');
        onPress();
      }}
    >
      <Animated.View style={scaleStyle}>
        <LiftRing style={ringStyle} radius={16} />
        {pulsing ? (
          <Pulse scale={1.015} duration={900}>
            {body}
          </Pulse>
        ) : (
          body
        )}
      </Animated.View>
    </Pressable>
  );
}

/** The on/off switch on a mode row (a padlock knob while it's locked). */
function ModeSwitch({ on, locked }: { on: boolean; locked: boolean }) {
  const x = useSharedValue(on ? 1 : 0);
  useEffect(() => {
    x.value = withTiming(on ? 1 : 0, { duration: 180 });
  }, [on, x]);
  const knob = useAnimatedStyle(() => ({ transform: [{ translateX: x.value * 22 }] }));
  return (
    <View style={[styles.switch, on ? { backgroundColor: colors.green } : locked ? { backgroundColor: 'rgba(255,194,61,0.35)' } : null]}>
      <Animated.View style={[styles.knob, knob]}>{locked ? <Icon name="lock" size={12} color={colors.ink} strokeWidth={2.6} /> : null}</Animated.View>
    </View>
  );
}

const KINDS: { value: QuestionType; label: string; hint: string }[] = [
  { value: 'SPOKEN_EXACT', get label() { return t('lx.kAnswer'); }, get hint() { return t('lx.kAnswerHint'); } },
  { value: 'SPOKEN_CLOSEST', get label() { return t('lx.kNumber'); }, get hint() { return t('lx.kNumberHint'); } },
  { value: 'TURN_BASED', get label() { return t('lx.kTurns'); }, get hint() { return t('lx.kTurnsHint'); } },
  { value: 'HOST_JUDGED', get label() { return t('lx.kChallenge'); }, get hint() { return t('lx.kChallengeHint'); } },
];

/**
 * "Add your own questions": on every lobby screen, whatever the mode. Open when the host has
 * Premium or watched a video for this room; until then the host's card offers the video.
 */
export function AddQuestionButton({ state }: { state: GameState }) {
  const [open, setOpen] = useState(false);
  const { isHost, dispatch } = useRoom();
  const [busy, setBusy] = useState(false);
  const unlocked = isUnlocked(state, 'custom');
  const onPress = async () => {
    tap('medium');
    if (unlocked) return setOpen(true);
    setBusy(true);
    const ok = await unlockWithAd();
    setBusy(false);
    if (!ok) return;
    dispatch({ type: 'unlock', feature: 'custom' });
    setOpen(true);
  };
  const count = state.custom?.length ?? 0;
  const { scaleStyle, ringStyle, handlers } = useLift();
  return (
    <>
      <Pressable
        {...handlers}
        disabled={busy || (!unlocked && !isHost)}
        onPress={() => void onPress()}
        accessibilityRole="button"
        accessibilityLabel={t('lx.addOwn')}
      >
        <Animated.View style={scaleStyle}>
          <LiftRing style={ringStyle} radius={20} />
          <AddCard locked={!unlocked} isHost={isHost} count={count} />
        </Animated.View>
      </Pressable>
      <AddQuestionSheet state={state} visible={open} onClose={() => setOpen(false)} />
    </>
  );
}

/** Examples that rotate inside the button: shows what "your own questions" feel like. */
const EXAMPLES = ['lx.ex1', 'lx.ex2', 'lx.ex3', 'lx.ex4', 'lx.ex5'] as const;

function AddCard({ locked, isHost, count }: { locked: boolean; isHost: boolean; count: number }) {
  const [i, setI] = useState(0);
  const fade = useSharedValue(1);
  const sweep = useSharedValue(0);
  useEffect(() => {
    const id = setInterval(() => {
      fade.value = withSequence(withTiming(0, { duration: 250 }), withTiming(1, { duration: 350 }));
      setTimeout(() => setI((n) => (n + 1) % EXAMPLES.length), 250);
    }, 3200);
    sweep.value = withRepeat(withSequence(withTiming(0, { duration: 2400 }), withTiming(1, { duration: 1100, easing: Easing.inOut(Easing.quad) })), -1);
    return () => clearInterval(id);
  }, [fade, sweep]);
  const fadeStyle = useAnimatedStyle(() => ({ opacity: fade.value }));
  const sweepStyle = useAnimatedStyle(() => ({ transform: [{ translateX: -160 + sweep.value * 720 }, { rotate: '20deg' }] }));
  return (
    <LinearGradient colors={[colors.gold, '#FF8A5C', colors.pink]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.addBorder}>
      <View style={styles.addInner}>
        <LinearGradient colors={['rgba(255,194,61,0.22)', 'rgba(255,92,122,0.12)']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
        <Animated.View pointerEvents="none" style={[styles.addSweep, sweepStyle]} />
        <View style={styles.addTop}>
          <View style={styles.addIcon}>
            <Icon name="write" size={22} color={colors.gold} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.addTitle}>{t('lx.addOwn')}</Text>
            <Text style={styles.addSub}>
              {count ? t('lx.countInLobby', { n: count }) : t('lx.crewJokes')}
            </Text>
          </View>
          {!locked && <Text style={styles.addPlus}>＋</Text>}
        </View>
        <Animated.View style={[styles.addExample, fadeStyle]}>
          <Text style={styles.addExampleText} numberOfLines={2}>
            “{t(EXAMPLES[i])}”
          </Text>
        </Animated.View>
        {locked && (
          <View style={styles.addPremium}>
            <IconLabel icon={isHost ? 'unlock' : 'lock'} textStyle={styles.addPremiumText}>{isHost ? unlockText() : t('lx.hostUnlocks')}</IconLabel>
          </View>
        )}
      </View>
      {locked && (
        <View style={styles.lockCorner}>
          <Icon name="lock" size={12} color={colors.ink} strokeWidth={2.6} />
        </View>
      )}
    </LinearGradient>
  );
}

const norm = (p: string) => p.trim().toLowerCase().replace(/\s+/g, ' ');

function AddQuestionSheet({ state, visible, onClose }: { state: GameState; visible: boolean; onClose: () => void }) {
  const { dispatch, myId } = useRoom();
  const { profile, saveQuestions } = useProfile();
  const [tab, setTab] = useState<'write' | 'mine' | 'lobby'>('write');
  const [blocked, setBlocked] = useState(false);
  const isHost = state.hostId === myId;
  const available = availableCategories(state.settings.mode, state.settings.spicy);
  const cats = CATEGORIES.filter((c) => available.includes(c.id));
  const [category, setCategory] = useState<Category>(cats[0]?.id ?? 'basic');
  const [kind, setKind] = useState<QuestionType>('SPOKEN_EXACT');
  const [difficulty, setDifficulty] = useState<Difficulty>('M');
  const [prompt, setPrompt] = useState('');
  const [answer, setAnswer] = useState('');
  const [added, setAdded] = useState(0);
  const needsAnswer = kind === 'SPOKEN_EXACT' || kind === 'SPOKEN_CLOSEST';
  const numeric = Number(answer.replace(/[^0-9.\-]/g, ''));
  const valid = prompt.trim().length > 4 && (!needsAnswer || answer.trim().length > 0) && (kind !== 'SPOKEN_CLOSEST' || Number.isFinite(numeric));

  const lobbyQs = state.custom ?? [];
  const inLobby = new Set(lobbyQs.map((q) => norm(q.prompt)));
  const mine = (profile.myQuestions ?? []).filter((q) => available.includes(q.category));
  const notYet = mine.filter((q) => !inLobby.has(norm(q.prompt)));
  const allIn = mine.length > 0 && notYet.length === 0;
  // Lobby copies of my questions that I'm allowed to take back out (mine, or any if host).
  const lobbyCopies = (qs: Question[]) => {
    const keys = new Set(qs.map((q) => norm(q.prompt)));
    return lobbyQs.filter((q) => keys.has(norm(q.prompt)) && (isHost || q.addedBy === myId)).map((q) => q.id);
  };
  const setInLobby = (qs: Question[], select: boolean) => {
    if (select) {
      const add = qs.filter((q) => !inLobby.has(norm(q.prompt)));
      if (add.length) dispatch({ type: 'addCustomMany', questions: add, by: myId });
    } else {
      const ids = lobbyCopies(qs);
      if (ids.length) dispatch({ type: 'removeCustomMany', ids, by: myId, now: Date.now() });
    }
  };
  const hiddenCount = (profile.myQuestions ?? []).length - mine.length;

  const submit = () => {
    if (!valid) return;
    if (!isAllowedQuestion(`${prompt} ${answer}`)) {
      setBlocked(true);
      return;
    }
    setBlocked(false);
    const question: Question = {
      id: `custom-${myId.slice(0, 6)}-${randomId()}`,
      category,
      type: kind,
      difficulty,
      prompt: prompt.trim(),
      answer: needsAnswer ? answer.trim() : undefined,
      numericAnswer: kind === 'SPOKEN_CLOSEST' ? numeric : undefined,
      custom: true,
    };
    dispatch({ type: 'addCustom', question, by: myId });
    // Every question you write is also kept in "My questions" for future lobbies.
    saveQuestions([question]);
    tap('heavy');
    setPrompt('');
    setAnswer('');
    setAdded((n) => n + 1);
  };

  const lobbyCounts = cats
    .filter((c) => state.settings.categories.includes(c.id))
    .map((c) => ({ c, n: (state.custom ?? []).filter((q) => q.category === c.id).length }));

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.sheetBg}>
        <View style={styles.sheet}>
          <ScrollView automaticallyAdjustKeyboardInsets keyboardDismissMode="on-drag" contentContainerStyle={{ gap: 10 }} keyboardShouldPersistTaps="handled">
            <IconLabel icon="write" size={22} gap={8} textStyle={styles.sheetTitle}>{t('lx.ownQuestions')}</IconLabel>
            <Segmented<'write' | 'mine' | 'lobby'>
              options={[
                { value: 'write', label: t('lx.write'), icon: 'write' },
                { value: 'mine', label: t('lx.mine', { n: mine.length }), icon: 'book' },
                { value: 'lobby', label: t('lx.lobby', { n: state.custom?.length ?? 0 }), icon: 'users' },
              ]}
              value={tab}
              onChange={setTab}
            />
            <View style={styles.countRow}>
              {lobbyCounts.map(({ c, n }) => (
                <View key={c.id} style={[styles.countChip, n >= CUSTOM_ONLY_MIN && { borderColor: colors.green }]}>
                  <CategoryIcon category={c.id} size={14} />
                  <Text style={styles.countText}>{n}</Text>
                </View>
              ))}
            </View>
            <Text style={styles.hint}>{t('lx.byCategory')}</Text>

            {tab === 'write' ? (
              <>
                <Text style={styles.label}>{t('lx.category')}</Text>
                <View style={styles.cats}>
                  {cats.map((c) => (
                    <Pressable
                      key={c.id}
                      accessibilityRole="button"
                      accessibilityState={{ selected: category === c.id }}
                      onPress={() => setCategory(c.id)}
                      style={[styles.cat, { borderColor: category === c.id ? colors.white : colors.cardBorder, backgroundColor: category === c.id ? colors.white : 'transparent' }]}
                    >
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                        <CategoryIcon category={c.id} size={18} />
                        <Text style={[styles.catText, category === c.id && { color: colors.ink }]}>{c.label}</Text>
                      </View>
                    </Pressable>
                  ))}
                </View>
                <Text style={styles.label}>{t('lx.type')}</Text>
                <Segmented<QuestionType> options={KINDS.map((k) => ({ value: k.value, label: k.label }))} value={kind} onChange={setKind} />
                <Text style={styles.hint}>{KINDS.find((k) => k.value === kind)?.hint}</Text>
                <Text style={styles.label}>{t('lob.difficulty')}</Text>
                <Segmented<Difficulty>
                  options={[
                    { value: 'E', label: t('diff.E') },
                    { value: 'M', label: t('diff.M') },
                    { value: 'H', label: t('diff.H') },
                  ]}
                  value={difficulty}
                  onChange={setDifficulty}
                />
                <TextInput
                  value={prompt}
                  onChangeText={setPrompt}
                  placeholder={kind === 'HOST_JUDGED' ? t('lx.phChallenge') : kind === 'TURN_BASED' ? t('lx.phTurns') : t('lx.phQuestion')}
                  placeholderTextColor="#8A84A6"
                  multiline
                  maxLength={240}
                  style={[styles.input, { minHeight: 70 }]}
                />
                {needsAnswer && (
                  <TextInput
                    value={answer}
                    onChangeText={setAnswer}
                    placeholder={kind === 'SPOKEN_CLOSEST' ? t('lx.phNumber') : t('lx.phAnswer')}
                    placeholderTextColor="#8A84A6"
                    keyboardType={kind === 'SPOKEN_CLOSEST' ? 'numeric' : 'default'}
                    style={styles.input}
                  />
                )}
                <Text style={styles.hint}>
                  {t('lx.keepFun')}
                </Text>
                {blocked && <Text style={styles.blocked}>{t('lx.blocked')}</Text>}
                {added > 0 && (
                  <PopIn key={added}>
                    <Text style={styles.added}>{t('lx.added')}</Text>
                  </PopIn>
                )}
                <Button label={t('lx.addQuestion')} variant="green" disabled={!valid} onPress={submit} />
              </>
            ) : tab === 'lobby' ? (
              <>
                <Text style={styles.hint}>
                  {isHost ? t('lx.lobbyHintHost') : t('lx.lobbyHint')}
                </Text>
                {(state.custom ?? []).length === 0 ? (
                  <Text style={styles.hint}>{t('lx.noneYet')}</Text>
                ) : (
                  (state.custom ?? []).map((q) => (
                    <View key={q.id} style={styles.lobbyRow}>
                      <CategoryIcon category={q.category} size={16} />
                      <Text style={styles.lobbyPrompt}>{q.prompt}</Text>
                      {(isHost || q.addedBy === myId) && (
                        <Pressable
                          accessibilityRole="button"
                          accessibilityLabel={t('lx.removeA11y')}
                          onPress={() => {
                            tap('medium');
                            dispatch({ type: 'removeCustom', id: q.id, by: myId, now: Date.now() });
                          }}
                        >
                          <Icon name="trash" size={18} color={colors.dim} />
                        </Pressable>
                      )}
                    </View>
                  ))
                )}
              </>
            ) : (
              <>
                {mine.length === 0 ? (
                  <Text style={styles.hint}>
                    {t('lx.mineEmpty')}
                  </Text>
                ) : (
                  <>
                    <View style={styles.selectRow}>
                      <Text style={[styles.hint, { flex: 1 }]}>
                        {t('lx.mineCount', { n: mine.length - notYet.length, total: mine.length })}
                      </Text>
                      <Pressable
                        accessibilityRole="button"
                        style={styles.selectAll}
                        onPress={() => {
                          tap('medium');
                          setInLobby(mine, !allIn);
                        }}
                      >
                        <Text style={styles.selectAllText}>{allIn ? t('lx.unselectAll') : t('lx.selectAll')}</Text>
                      </Pressable>
                    </View>
                    <MyQuestionsList questions={mine} isSelected={(q) => inLobby.has(norm(q.prompt))} onToggle={(q, on) => setInLobby([q], on)} />
                  </>
                )}
                {hiddenCount > 0 && <Text style={styles.hint}>{t('lx.hidden', { n: hiddenCount })}</Text>}
              </>
            )}
            <Button label={t('common.done')} variant="ghost" onPress={onClose} />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  tiles: { gap: 10 },
  tile: { borderRadius: 16, overflow: 'hidden', paddingVertical: 12, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1.5 },
  tileOn: { borderColor: 'rgba(255,255,255,0.3)', shadowColor: colors.neon, shadowOpacity: 0.45, shadowRadius: 12, shadowOffset: { width: 0, height: 0 } },
  tileOff: { borderColor: colors.cardBorder },
  tileLocked: { borderColor: 'rgba(255,194,61,0.55)' },
  tileIcon: { width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.12)', alignItems: 'center', justifyContent: 'center' },
  tileEmoji: { fontSize: 24 },
  tileTitle: { color: colors.white, fontFamily: fonts.display, fontSize: 18, letterSpacing: -0.2 },
  tileSub: { color: '#E2D8F2', fontFamily: fonts.bodySemi, fontSize: 12.5, marginTop: 1 },
  tileLock: { position: 'absolute', top: 6, right: 6, width: 20, height: 20, borderRadius: 10, backgroundColor: colors.gold, alignItems: 'center', justifyContent: 'center' },
  switch: { width: 52, height: 30, borderRadius: 15, padding: 3, backgroundColor: 'rgba(255,255,255,0.22)', justifyContent: 'center' },
  knob: { width: 24, height: 24, borderRadius: 12, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' },
  sheetBg: { flex: 1, backgroundColor: 'rgba(5,3,12,0.7)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: colors.surface, borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 18, maxHeight: '92%', maxWidth: 560, width: '100%', alignSelf: 'center' },
  sheetTitle: { color: colors.white, fontFamily: fonts.display, fontSize: 24, letterSpacing: -0.4 },
  label: { color: colors.dim, fontFamily: fonts.bodyBold, fontSize: 12, letterSpacing: 1, textTransform: 'uppercase' },
  hint: { color: colors.dim, fontFamily: fonts.body, fontSize: 13 },
  cats: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  cat: { borderWidth: 1.5, borderRadius: 99, paddingHorizontal: 10, paddingVertical: 5 },
  catText: { color: colors.white, fontFamily: fonts.bodyBold, fontSize: 13 },
  input: { backgroundColor: colors.white, borderRadius: 14, padding: 12, fontSize: 17, fontFamily: fonts.bodySemi, color: colors.ink },
  addBorder: { borderRadius: 20, padding: 1.5 },
  addInner: { borderRadius: 19, backgroundColor: '#341059', padding: 14, gap: 10, overflow: 'hidden' },
  addSweep: { position: 'absolute', top: -40, bottom: -40, width: 60, backgroundColor: 'rgba(255,255,255,0.10)' },
  addTop: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  addIcon: { width: 44, height: 44, borderRadius: 12, backgroundColor: 'rgba(255,194,61,0.18)', alignItems: 'center', justifyContent: 'center' },
  addTitle: { color: colors.white, fontFamily: fonts.display, fontSize: 19, letterSpacing: -0.3 },
  addSub: { color: '#E8DDF5', fontFamily: fonts.bodySemi, fontSize: 12.5, marginTop: 1 },
  addPremium: { backgroundColor: colors.gold, borderRadius: 10, paddingVertical: 8, alignItems: 'center' },
  addPremiumText: { color: colors.ink, fontFamily: fonts.display, fontSize: 15 },
  addPlus: { color: colors.gold, fontFamily: fonts.display, fontSize: 28 },
  addExample: { borderRadius: 12, backgroundColor: 'rgba(0,0,0,0.25)', paddingHorizontal: 12, paddingVertical: 9 },
  addExampleText: { color: colors.white, fontFamily: fonts.bodySemi, fontStyle: 'italic', fontSize: 13.5, lineHeight: 18 },
  lockCorner: {
    position: 'absolute',
    top: -8,
    right: -6,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.gold,
    borderWidth: 2,
    borderColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  blocked: { color: colors.red, fontFamily: fonts.bodyBold, fontSize: 14, textAlign: 'center' },
  lobbyRow: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 12, padding: 8 },
  lobbyPrompt: { flex: 1, color: colors.white, fontFamily: fonts.bodySemi, fontSize: 14 },
  countRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 5 },
  countChip: { flexDirection: 'row', alignItems: 'center', gap: 3, borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.3)', borderRadius: 99, paddingHorizontal: 7, paddingVertical: 2 },
  countText: { color: colors.white, fontFamily: fonts.bodyBold, fontSize: 12 },
  selectRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  selectAll: { borderRadius: 99, backgroundColor: colors.white, paddingHorizontal: 14, paddingVertical: 7 },
  selectAllText: { color: colors.ink, fontFamily: fonts.bodyBold, fontSize: 13 },
  added: { color: colors.green, fontFamily: fonts.bodyBold, fontSize: 15, textAlign: 'center' },
});
