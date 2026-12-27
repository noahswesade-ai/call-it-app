import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Modal, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Pressable } from '@/ui/Press';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AnimalAvatar } from '@/avatar/AnimalAvatar';
import type { GameState } from '@/game/engine';
import type { Player } from '@/game/types';
import { useT, type StringKey } from '@/i18n';
import { addFriend, playerCard, respondToRequest, listRequests, type PlayerCard } from '@/net/friends';
import { findBlocked } from '@/net/blocks';
import { REPORT_CATEGORIES, sendPlayerReport, type ReportCategory } from '@/net/playerReports';
import { isBotId, useRoom } from '@/net/RoomProvider';
import { useAccount } from '@/state/account';
import { useBlocks } from '@/state/blocks';
import { useProfile } from '@/state/profile';
import { Icon } from '@/ui/Icon';
import { Button, Row, tap } from '@/ui/kit';
import { SlideIn } from '@/ui/motion';
import { usePhoneRect } from '@/ui/screenSize';
import { colors, fonts } from '@/ui/theme';

/** "Account" (gold tick) or "Guest" tag, so everyone can see who has an account. */
export function AccountTag({ player, small }: { player: Player; small?: boolean }) {
  const t = useT();
  if (isBotId(player.id)) return <Text style={[styles.tag, styles.guestTag, small && styles.tagSmall]}>{t('pp.bot')}</Text>;
  return player.accountId ? (
    <View style={[styles.tagRow, styles.accountTag]}>
      <Icon name="verified" size={small ? 11 : 13} color={colors.ink} strokeWidth={2.6} />
      <Text style={[styles.tagText, small && styles.tagSmall]}>{t('pp.account')}</Text>
    </View>
  ) : (
    <Text style={[styles.tag, styles.guestTag, small && styles.tagSmall]}>{t('pp.guest')}</Text>
  );
}

const CATEGORY_LABEL: Record<ReportCategory, StringKey> = {
  cheating: 'pp.cat.cheating',
  harassment: 'pp.cat.harassment',
  hate: 'pp.cat.hate',
  sexual: 'pp.cat.sexual',
  name: 'pp.cat.name',
  underage: 'pp.cat.underage',
  other: 'pp.cat.other',
};

/**
 * What you see when you tap a player (lobby avatars, or the ☰ menu's players list):
 *  - Logged-in players: their stats (games, wins, win rate, podiums, best score), Add friend,
 *    and Report.
 *  - Guests: a "Guest" tag (no stats or friends without an account), and Report.
 *  - The host also gets "Remove from the game".
 * Report asks for a category, then more detail in your own words.
 */
export function PlayerProfileBody({ player, state, onClose }: { player: Player; state: GameState; onClose: () => void }) {
  const t = useT();
  const account = useAccount();
  const { profile } = useProfile();
  const { myId, isHost, dispatch, leaveRoom } = useRoom();
  const { block, unblock, blocked } = useBlocks();
  const loggedIn = account.mode === 'cloud' && !!account.user;
  const [card, setCard] = useState<PlayerCard>();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<'card' | 'report' | 'sent' | 'kick' | 'block' | 'blocked'>('card');
  const [category, setCategory] = useState<ReportCategory>();
  const [details, setDetails] = useState('');
  const [busy, setBusy] = useState(false);
  const [friendNote, setFriendNote] = useState<string>();
  const me = player.id === myId;
  const bot = isBotId(player.id);
  const entry = findBlocked(blocked, player);
  const isBlocked = !!entry;
  const [name] = useState(entry?.name ?? player.name);

  useEffect(() => {
    if (!player.accountId || !loggedIn || isBlocked) return;
    setLoading(true);
    playerCard(player.accountId)
      .then(setCard)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [player.accountId, loggedIn, isBlocked]);

  const add = async () => {
    if (!player.accountId) return;
    setBusy(true);
    try {
      if (card?.friendship === 'received') {
        const req = (await listRequests()).find((r) => r.fromId === player.accountId);
        if (req) await respondToRequest(req.id, true);
        setCard({ ...card, friendship: 'friends' });
        setFriendNote(t('freq.nowFriends', { name: player.name }));
      } else {
        const r = await addFriend({ accountId: player.accountId });
        setCard((c) => (c ? { ...c, friendship: r === 'accepted' || r === 'already_friends' ? 'friends' : 'sent' } : c));
        setFriendNote(r === 'accepted' ? t('freq.nowFriends', { name: player.name }) : t('pp.requestSent'));
      }
      tap('heavy');
    } catch {
      setFriendNote(t('friends.error'));
    }
    setBusy(false);
  };

  const sendReport = async () => {
    if (!category || (category === 'other' && details.trim().length < 3)) return;
    setBusy(true);
    await sendPlayerReport({
      category,
      details: details.trim(),
      reported: { name, accountId: player.accountId },
      reporter: { name: profile.name, accountId: loggedIn ? account.user!.id : undefined },
      roomCode: state.code,
      context: `room ${state.code} · phase ${state.phase}${state.round ? ` · round ${state.round.number}` : ''} · ${state.players.length} players`,
    });
    setBusy(false);
    setStep('sent');
    tap('medium');
  };

  // ---------- Report: pick a category, then say more ----------
  if (step === 'report') {
    return (
      <View style={styles.body}>
        <Row style={{ gap: 8 }}>
          <Pressable onPress={() => setStep('card')} hitSlop={10} accessibilityRole="button" accessibilityLabel={t('common.back')}>
            <Icon name="back" size={22} color={colors.white} />
          </Pressable>
          <Text style={styles.title} numberOfLines={1}>
            {t('pp.reportTitle', { name })}
          </Text>
        </Row>
        <Text style={styles.dim}>{t('pp.reportWhy')}</Text>
        <View style={styles.cats}>
          {REPORT_CATEGORIES.map((c) => (
            <Pressable
              key={c}
              onPress={() => {
                tap();
                setCategory(c);
              }}
              style={[styles.cat, category === c && styles.catOn]}
              accessibilityRole="radio"
              accessibilityState={{ selected: category === c }}
            >
              <Text style={[styles.catText, category === c && { color: colors.white }]}>{t(CATEGORY_LABEL[c])}</Text>
            </Pressable>
          ))}
        </View>
        {category ? (
          <>
            <Text style={styles.dim}>{category === 'other' ? t('pp.detailsRequired') : t('pp.details')}</Text>
            <TextInput
              value={details}
              onChangeText={setDetails}
              placeholder={t('pp.detailsPlaceholder')}
              placeholderTextColor="#8A84A6"
              multiline
              maxLength={1000}
              style={styles.input}
            />
            <Button
              variant="danger"
              icon="report"
              label={t('pp.sendReport')}
              loading={busy}
              disabled={category === 'other' && details.trim().length < 3}
              onPress={sendReport}
            />
          </>
        ) : null}
      </View>
    );
  }

  if (step === 'sent') {
    return (
      <View style={[styles.body, { alignItems: 'center' }]}>
        <Icon name="yes" size={44} color={colors.green} />
        <Text style={styles.title}>{t('pp.thanks')}</Text>
        <Text style={[styles.dim, { textAlign: 'center' }]}>{isHost ? t('pp.thanksHost') : t('pp.thanksBody')}</Text>
        {isHost && !me ? <Button variant="secondary" label={t('pp.kick')} onPress={() => setStep('kick')} /> : null}
        {!me && !isBlocked ? <Button variant="secondary" icon="ban" label={t('block.button')} onPress={() => setStep('block')} /> : null}
        <Button variant="ghost" label={t('common.close')} onPress={onClose} />
      </View>
    );
  }

  if (step === 'block') {
    return (
      <View style={styles.body}>
        <Text style={[styles.title, { textAlign: 'center' }]}>{t('block.title', { name })}</Text>
        <Text style={[styles.dim, { textAlign: 'center' }]}>
          {t('block.body')}
          {isHost ? ' ' + t('block.bodyHost') : ''}
        </Text>
        <Row>
          <Button style={{ flex: 1 }} variant="secondary" label={t('common.cancel')} onPress={() => setStep('card')} />
          <Button
            style={{ flex: 1 }}
            variant="danger"
            label={t('block.button')}
            onPress={() => {
              tap('heavy');
              block({ id: player.id, accountId: player.accountId, name, avatar: player.avatar });
              setCard(undefined);
              setFriendNote(undefined);
              if (isHost) {
                const theirs = (state.custom ?? []).filter((q) => q.addedBy === player.id).map((q) => q.id);
                if (theirs.length) dispatch({ type: 'removeCustomMany', ids: theirs, by: myId, now: Date.now() });
                dispatch({ type: 'kick', playerId: player.id });
                onClose();
              } else setStep('blocked');
            }}
          />
        </Row>
      </View>
    );
  }

  if (step === 'blocked') {
    return (
      <View style={styles.body}>
        <Text style={[styles.title, { textAlign: 'center' }]}>{t('block.done', { name })}</Text>
        <Text style={[styles.dim, { textAlign: 'center' }]}>{t('block.leaveBody')}</Text>
        <Button label={t('block.stay')} onPress={onClose} />
        <Button
          variant="ghost"
          icon="leave"
          label={t('block.leave')}
          onPress={() => {
            onClose();
            leaveRoom();
            router.replace('/');
          }}
        />
      </View>
    );
  }

  if (step === 'kick') {
    return (
      <View style={styles.body}>
        <Text style={[styles.title, { textAlign: 'center' }]}>{t('lob.kickConfirm', { name: player.name })}</Text>
        <Row>
          <Button style={{ flex: 1 }} variant="green" label={t('lob.keepThem')} onPress={() => setStep('card')} />
          <Button
            style={{ flex: 1 }}
            variant="danger"
            label={t('lob.remove')}
            onPress={() => {
              tap('heavy');
              dispatch({ type: 'kick', playerId: player.id });
              onClose();
            }}
          />
        </Row>
      </View>
    );
  }

  // ---------- The card ----------
  const s = card;
  const rate = s && s.games ? Math.round((s.wins / s.games) * 100) : 0;
  const stats: [StringKey, string][] = s
    ? [
        ['friend.games', String(s.games)],
        ['friend.wins', String(s.wins)],
        ['friend.winRate', `${rate}%`],
        ['friend.podiums', String(s.podiums)],
        ['friend.bestScore', String(s.bestPoints)],
      ]
    : [];
  return (
    <View style={styles.body}>
      <View style={{ alignItems: 'center', gap: 6 }}>
        <AnimalAvatar avatar={player.avatar} size={92} mood="happy" premium={player.premium} />
        <Text style={styles.name} numberOfLines={1}>
          {player.name}
          {me ? ` (${t('friend.you')})` : ''}
        </Text>
        <Row style={{ gap: 6, justifyContent: 'center' }}>
          <AccountTag player={player} />
          {player.isHost ? <Text style={[styles.tag, styles.hostTag]}>{t('pp.host')}</Text> : null}
          {player.premium ? <Text style={[styles.tag, styles.hostTag]}>Premium</Text> : null}
        </Row>
      </View>

      {bot || isBlocked ? null : !player.accountId ? (
        <Text style={[styles.dim, { textAlign: 'center' }]}>{t('pp.guestBody')}</Text>
      ) : !loggedIn ? (
        <Text style={[styles.dim, { textAlign: 'center' }]}>{t('pp.logInToSee')}</Text>
      ) : loading && !s ? (
        <Text style={[styles.dim, { textAlign: 'center' }]}>{t('friends.loading')}</Text>
      ) : s ? (
        <View style={styles.stats}>
          {stats.map(([label, value]) => (
            <View key={label} style={styles.stat}>
              <Text style={styles.statValue}>{value}</Text>
              <Text style={styles.statLabel}>{t(label)}</Text>
            </View>
          ))}
        </View>
      ) : null}

      {!me && !bot && !isBlocked && player.accountId && loggedIn && s ? (
        s.friendship === 'friends' ? (
          <Button
            variant="secondary"
            icon="friend"
            label={t('pp.friends')}
            onPress={() => {
              onClose();
              router.push({ pathname: '/friend', params: { id: player.accountId!, name: player.name } });
            }}
          />
        ) : s.friendship === 'sent' ? (
          <Button variant="secondary" icon="check" label={t('pp.requestSent')} disabled onPress={() => {}} />
        ) : (
          <Button icon="addFriend" label={s.friendship === 'received' ? t('pp.acceptRequest') : t('pp.addFriend')} loading={busy} onPress={add} />
        )
      ) : null}
      {friendNote ? <Text style={styles.note}>{friendNote}</Text> : null}

      {!me && !bot ? (
        <Row style={{ gap: 8 }}>
          <Button small variant="ghost" icon="report" label={t('pp.report')} onPress={() => setStep('report')} style={{ flex: 1 }} />
          {isBlocked ? (
            <Button
              small
              variant="secondary"
              label={t('block.unblock')}
              loading={busy}
              onPress={async () => {
                setBusy(true);
                const ok = await unblock(entry!);
                setBusy(false);
                setFriendNote(ok ? undefined : t('friends.error'));
              }}
              style={{ flex: 1 }}
            />
          ) : (
            <Button small variant="ghost" icon="ban" label={t('block.button')} onPress={() => setStep('block')} style={{ flex: 1 }} />
          )}
        </Row>
      ) : null}
      {!me && !bot && isHost ? <Button small variant="ghost" icon="leave" label={t('pp.kick')} onPress={() => setStep('kick')} /> : null}
    </View>
  );
}

/** The lobby's version: a sheet that slides up from the bottom over the lobby. */
export function PlayerSheet({ player, state, onClose }: { player?: Player; state: GameState; onClose: () => void }) {
  const insets = useSafeAreaInsets();
  const phone = usePhoneRect();
  return (
    <Modal visible={!!player} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={[styles.sheetBg, phone]} onPress={onClose} accessibilityLabel="Close">
        <SlideIn from="bottom" distance={60} style={{ width: '100%', maxWidth: 480 }}>
          <Pressable onPress={() => {}} style={[styles.sheet, { paddingBottom: insets.bottom + 16 }]}>
            <View style={styles.grabber} />
            <ScrollView automaticallyAdjustKeyboardInsets keyboardDismissMode="on-drag" keyboardShouldPersistTaps="handled" contentContainerStyle={{ flexGrow: 0 }}>
              {player ? <PlayerProfileBody key={player.id} player={player} state={state} onClose={onClose} /> : null}
            </ScrollView>
          </Pressable>
        </SlideIn>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  body: { gap: 12 },
  title: { color: colors.white, fontFamily: fonts.display, fontSize: 22, flex: 1 },
  name: { color: colors.white, fontFamily: fonts.display, fontSize: 26, maxWidth: 300 },
  dim: { color: colors.dim, fontFamily: fonts.bodySemi, fontSize: 14 },
  note: { color: colors.green, fontFamily: fonts.bodyBold, fontSize: 13, textAlign: 'center' },
  tagRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  tag: { fontFamily: fonts.bodyBold, fontSize: 12, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 99, overflow: 'hidden' },
  tagText: { color: colors.ink, fontFamily: fonts.bodyBold, fontSize: 12 },
  tagSmall: { fontSize: 10 },
  accountTag: { backgroundColor: colors.gold, paddingHorizontal: 7, paddingVertical: 2, borderRadius: 99 },
  guestTag: { color: colors.white, backgroundColor: 'rgba(255,255,255,0.16)' },
  hostTag: { color: colors.white, backgroundColor: colors.surfaceHi },
  stats: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8 },
  stat: { width: '30%', minWidth: 90, alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 14, paddingVertical: 8 },
  statValue: { color: colors.gold, fontFamily: fonts.display, fontSize: 22 },
  statLabel: { color: colors.dim, fontFamily: fonts.bodySemi, fontSize: 11, textAlign: 'center' },
  cats: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  cat: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 99, borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.25)' },
  catOn: { backgroundColor: colors.red, borderColor: colors.red },
  catText: { color: colors.white, fontFamily: fonts.bodyBold, fontSize: 13 },
  input: { backgroundColor: colors.white, borderRadius: 12, padding: 12, minHeight: 90, textAlignVertical: 'top', fontSize: 15, fontFamily: fonts.bodySemi, color: colors.ink },
  sheetBg: { flex: 1, backgroundColor: 'rgba(10,0,25,0.6)', justifyContent: 'flex-end', alignItems: 'center' },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderWidth: 2,
    borderBottomWidth: 0,
    borderColor: colors.gold,
    padding: 18,
    paddingTop: 10,
    maxHeight: 640,
    width: '100%',
  },
  grabber: { alignSelf: 'center', width: 44, height: 5, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.3)', marginBottom: 10 },
});
