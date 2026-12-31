import { LinearGradient } from 'expo-linear-gradient';
import { t } from '@/i18n';
import React, { useEffect, useState } from 'react';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import { ActivityIndicator, Modal, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Pressable } from '@/ui/Press';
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
 * The Party / Spicy switches in the lobby's Settings box, independent of each other.
 * Without Premium, a locked one opens for a game with a short video. Guests (not
 * `interactive`) just see whether each one is on.
 */
export function ModeRows({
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
  const row = (title: string, icon: React.ReactNode, on: boolean, locked: boolean, onChange?: (v: boolean) => void) => (
    <Pressable
      disabled={!interactive || busy}
      accessibilityRole="switch"
      accessibilityState={{ checked: on }}
      accessibilityLabel={title}
      hitSlop={4}
      onPress={() => {
        tap('medium');
        onChange?.(!on);
      }}
      style={styles.modeRow}
    >
      <View style={{ width: 22, alignItems: 'center' }}>{icon}</View>
      <View style={{ flex: 1 }}>
        <Text style={styles.modeTitle} numberOfLines={1}>
          {title}
        </Text>
        {interactive && locked && !on ? (
          <Text style={styles.modeSub} numberOfLines={WEB_GUEST ? 2 : 1} adjustsFontSizeToFit minimumFontScale={0.8}>
            {t(WEB_GUEST ? 'web.needPremium' : 'lobby.watchAd')}
          </Text>
        ) : null}
      </View>
      {interactive ? <ModeSwitch on={on} locked={locked && !on} /> : <Text style={[styles.modeState, on && { color: colors.green }]}>{t(on ? 'lobby.on' : 'lobby.off')}</Text>}
    </Pressable>
  );
  return (
    <View style={{ gap: 6 }}>
      {row('Party', <Icon name="beer" size={19} color={colors.gold} />, party, partyLocked, onParty)}
      {row('Spicy', <Text style={{ fontSize: 16 }}>🌶️</Text>, spicy, spicyLocked, onSpicy)}
    </View>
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
 * "Add your own questions" box: on every lobby screen, whatever the mode. Open when the host has
 * Premium or watched a video for this room; until then the host's card offers the video.
 */
export function AddQuestionBox({ state, small }: { state: GameState; small?: boolean }) {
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
  const action = unlocked ? t('lobby.write') : t(!isHost ? 'lx.hostUnlocks' : WEB_GUEST ? 'web.needPremium' : 'lobby.watchAd');
  return (
    <>
      <Pressable
        style={styles.addBox}
        disabled={busy || (!unlocked && !isHost)}
        onPress={() => void onPress()}
        accessibilityRole="button"
        accessibilityLabel={`${t('lx.addOwn')}. ${action}`}
      >
        <Text style={styles.addTitle}>{t('lx.addOwn')}</Text>
        {small && !count ? null : (
          <Text style={styles.addSub}>
            {small ? '' : t('lobby.jokes') + ' '}
            {count ? t('lobby.added', { n: count }) : ''}
          </Text>
        )}
        <View style={{ flex: 1 }} />
        {!unlocked && !isHost ? (
          <IconLabel icon="lock" size={13} textStyle={styles.modeSub}>{action}</IconLabel>
        ) : (
          <BoxButton icon={unlocked ? 'write' : 'unlock'} label={action} color="pink" loading={busy} />
        )}
      </Pressable>
      <AddQuestionSheet state={state} visible={open} onClose={() => setOpen(false)} />
    </>
  );
}

/**
 * The button at the bottom of a half-width lobby box. Only its looks: the box around it (or
 * `onPress`) does the pressing. The label shrinks a little before it would ever be cut off.
 */
export function BoxButton({ icon, label, color, loading, onPress }: { icon: IconName; label: string; color: 'violet' | 'pink'; loading?: boolean; onPress?: () => void }) {
  const face = color === 'pink' ? (['#FF7AB6', '#DD3F8D', '#C52F7A'] as const) : (['#8A55D6', '#6231AE', '#53269A'] as const);
  const body = (
    <View style={[styles.boxBtnLip, { backgroundColor: color === 'pink' ? '#74103F' : '#2D1160' }]}>
      <LinearGradient colors={face} style={styles.boxBtn}>
        {loading ? (
          <ActivityIndicator color={colors.white} />
        ) : (
          <>
            <Icon name={icon} size={17} color={colors.white} strokeWidth={2.4} />
            <View style={{ flexShrink: 1 }}>
              <Text style={styles.boxBtnText} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>
                {label}
              </Text>
            </View>
          </>
        )}
      </LinearGradient>
    </View>
  );
  if (!onPress) return body;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={() => {
        tap('medium');
        onPress();
      }}
      style={({ pressed }) => (pressed ? { opacity: 0.8 } : null)}
    >
      {body}
    </Pressable>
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
  modeRow: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 32 },
  modeTitle: { color: colors.white, fontFamily: fonts.display, fontSize: 16 },
  modeSub: { color: colors.dim, fontFamily: fonts.bodySemi, fontSize: 11, lineHeight: 13 },
  modeState: { color: colors.dim, fontFamily: fonts.bodyBold, fontSize: 14 },
  addBox: { flex: 1, backgroundColor: 'rgba(221,63,141,0.17)', borderRadius: 20, borderWidth: 1.5, borderColor: 'rgba(255,122,182,0.6)', padding: 12, gap: 6 },
  boxBtnLip: { borderRadius: 14, paddingBottom: 4, borderWidth: 2, borderColor: '#12031F' },
  boxBtn: { borderRadius: 12, minHeight: 42, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, paddingHorizontal: 5, overflow: 'hidden', borderTopWidth: 1.5, borderTopColor: 'rgba(255,255,255,0.45)' },
  boxBtnText: { color: colors.white, fontFamily: fonts.display, fontSize: 15 },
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
  addTitle: { color: colors.white, fontFamily: fonts.display, fontSize: 17, lineHeight: 20, letterSpacing: -0.2 },
  addSub: { color: '#E8DDF5', fontFamily: fonts.bodySemi, fontSize: 12.5, lineHeight: 16 },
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
