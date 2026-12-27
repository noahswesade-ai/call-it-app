import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { Pressable } from '@/ui/Press';
import { AnimalAvatar } from '@/avatar/AnimalAvatar';
import { useT } from '@/i18n';
import { showRewardedAd } from '@/monetize/store';
import {
  FRIEND_GIFT_COINS,
  addFriend,
  listFriends,
  listRequests,
  myFriendCode,
  respondToRequest,
  sendFriendGift,
  type Friend,
  type FriendRequest,
} from '@/net/friends';
import { useAccount } from '@/state/account';
import { useBlocks } from '@/state/blocks';
import { Button, Card, Dim, H2, Row, Screen, tap } from '@/ui/kit';
import { Icon } from '@/ui/Icon';
import { shareOrCopy } from '@/ui/share';
import { colors, fonts } from '@/ui/theme';

/** "2h 15m" until a gift can be sent again. */
function untilText(at: number): string {
  const ms = Math.max(0, at - Date.now());
  const h = Math.floor(ms / 3_600_000);
  const m = Math.max(1, Math.ceil((ms % 3_600_000) / 60_000));
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

/**
 * Friends: your friend code, add a friend by code, requests to answer, and your friends
 * with their stats and the daily coin gifts (100 free, then 100 more for watching an ad, per
 * friend, every 24 hours). Accounts only.
 */
export default function Friends() {
  const t = useT();
  const account = useAccount();
  const { block } = useBlocks();
  const [blocking, setBlocking] = useState<FriendRequest>();
  const [code, setCode] = useState<string>();
  const [friends, setFriends] = useState<Friend[]>();
  const [requests, setRequests] = useState<FriendRequest[]>([]);
  const [input, setInput] = useState('');
  const [note, setNote] = useState<{ text: string; ok: boolean }>();
  const [busy, setBusy] = useState<string>();
  const loggedIn = account.mode === 'cloud' && !!account.user;

  const load = useCallback(async () => {
    if (!loggedIn) return;
    try {
      const [c, f, r] = await Promise.all([myFriendCode(), listFriends(), listRequests()]);
      setCode(c);
      setFriends(f);
      setRequests(r);
    } catch {
      setNote({ text: t('friends.error'), ok: false });
    }
  }, [loggedIn, t]);
  useFocusEffect(
    useCallback(() => {
      void load();
    }, [load]),
  );

  if (!loggedIn) {
    return (
      <Screen style={{ justifyContent: 'center', gap: 16 }}>
        <Text style={styles.title}>{t('friends.title')}</Text>
        <Dim style={{ textAlign: 'center' }}>{t('friends.needAccount')}</Dim>
        <Button icon="sparkles" label={t('account.signIn')} onPress={() => router.push('/login')} />
        <Button variant="ghost" label={t('common.back')} onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} />
      </Screen>
    );
  }

  const add = async () => {
    const c = input.trim().toUpperCase();
    if (c.length < 4) return;
    setBusy('add');
    try {
      const r = await addFriend({ code: c });
      const map = { sent: 'friends.sent', accepted: 'friends.accepted', already_friends: 'friends.already', not_found: 'friends.notFound', self: 'friends.self', blocked: 'block.first' } as const;
      setNote({ text: t(map[r] ?? 'friends.error'), ok: r === 'sent' || r === 'accepted' });
      if (r === 'sent' || r === 'accepted') setInput('');
      tap(r === 'accepted' ? 'heavy' : 'light');
      await load();
    } catch {
      setNote({ text: t('friends.error'), ok: false });
    }
    setBusy(undefined);
  };

  const gift = async (f: Friend, viaAd: boolean) => {
    setBusy(f.id + (viaAd ? 'ad' : 'd'));
    try {
      if (viaAd) {
        const ad = await showRewardedAd();
        if (ad === 'unavailable') setNote({ text: t('ad.none'), ok: false });
        if (ad !== 'done') return setBusy(undefined);
      }
      const r = await sendFriendGift(f.id, viaAd);
      setNote({ text: r === 'sent' ? t('friends.giftSent', { coins: FRIEND_GIFT_COINS, name: f.name }) : t('friends.giftWait'), ok: r === 'sent' });
      if (r === 'sent') tap('heavy');
      await load();
    } catch {
      setNote({ text: t('friends.error'), ok: false });
    }
    setBusy(undefined);
  };

  const now = Date.now();
  return (
    <Screen scroll>
      <Row style={{ justifyContent: 'space-between' }}>
        <Button small variant="ghost" label={t('common.back')} onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} />
      </Row>
      <Text style={styles.title}>{t('friends.title')}</Text>

      <Card>
        <Dim>{t('friends.yourCode')}</Dim>
        <Text style={styles.code} selectable>
          {code ?? '······'}
        </Text>
        <Button
          small
          variant="secondary"
          icon="share"
          label={t('friends.share')}
          disabled={!code}
          onPress={async () => {
            const r = await shareOrCopy(t('friends.shareText', { code: code ?? '' }));
            if (r === 'copied') setNote({ text: t('friends.copied'), ok: true });
          }}
        />
      </Card>

      <Card>
        <H2>{t('friends.add')}</H2>
        <Row style={{ gap: 8 }}>
          <TextInput
            value={input}
            onChangeText={(v) => setInput(v.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 8))}
            placeholder={t('friends.codePlaceholder')}
            placeholderTextColor={colors.dim}
            autoCapitalize="characters"
            autoCorrect={false}
            onSubmitEditing={add}
            style={styles.input}
          />
          <Button small label={t('friends.addButton')} loading={busy === 'add'} disabled={input.trim().length < 4} onPress={add} />
        </Row>
        {note ? <Text style={[styles.note, { color: note.ok ? colors.green : colors.red }]}>{note.text}</Text> : null}
      </Card>

      {requests.length > 0 && (
        <Card>
          <H2>{t('friends.requests')}</H2>
          {requests.map((r) => (
            <Row key={r.id} style={{ gap: 10 }}>
              <AnimalAvatar avatar={r.avatar} size={40} mood="happy" />
              <Text style={[styles.name, { flex: 1 }]} numberOfLines={1}>
                {r.name}
              </Text>
              <Button small variant="green" label={t('friends.accept')} onPress={async () => (await respondToRequest(r.id, true), tap('heavy'), load())} />
              <Button small variant="ghost" label={t('friends.decline')} onPress={async () => (await respondToRequest(r.id, false), load())} />
              <Pressable onPress={() => setBlocking(r)} hitSlop={8} accessibilityRole="button" accessibilityLabel={`${t('block.button')}: ${r.name}`}>
                <Icon name="ban" size={20} color={colors.dim} />
              </Pressable>
            </Row>
          ))}
          {blocking ? (
            <View style={styles.friend}>
              <Text style={styles.name}>{t('block.title', { name: blocking.name })}</Text>
              <Dim>{t('block.body')}</Dim>
              <Row style={{ gap: 8 }}>
                <Button small variant="secondary" label={t('common.cancel')} onPress={() => setBlocking(undefined)} style={{ flex: 1 }} />
                <Button
                  small
                  variant="danger"
                  label={t('block.button')}
                  style={{ flex: 1 }}
                  onPress={() => {
                    block({ accountId: blocking.fromId, name: blocking.name, avatar: blocking.avatar });
                    setRequests((rs) => rs.filter((x) => x.id !== blocking.id));
                    setNote({ text: t('block.done', { name: blocking.name }), ok: true });
                    setBlocking(undefined);
                  }}
                />
              </Row>
            </View>
          ) : null}
        </Card>
      )}

      <Card>
        <H2>{t('friends.list')}</H2>
        {!friends ? <Dim>{t('friends.loading')}</Dim> : friends.length === 0 ? <Dim>{t('friends.none')}</Dim> : null}
        {friends?.map((f) => {
          const dailyReady = !f.dailyReadyAt || f.dailyReadyAt <= now;
          const adReady = !f.adReadyAt || f.adReadyAt <= now;
          return (
            <View key={f.id} style={styles.friend}>
              <Pressable style={styles.friendTop} onPress={() => router.push({ pathname: '/friend', params: { id: f.id, name: f.name } })} accessibilityRole="button">
                <AnimalAvatar avatar={f.avatar} size={48} mood="happy" premium={f.premium} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.name} numberOfLines={1}>
                    {f.name}
                  </Text>
                  <Dim>{t('friends.stats', { games: f.games, wins: f.wins })}</Dim>
                </View>
                <Text style={styles.chev}>›</Text>
              </Pressable>
              {/* One gift button: the free daily gift, then (once that's sent) one more for
                  watching an ad. The timer to the next free gift stays visible. */}
              <Button
                small
                variant={dailyReady ? 'primary' : adReady ? 'secondary' : 'ghost'}
                icon={dailyReady ? 'gift' : adReady ? 'next' : 'timer'}
                label={
                  dailyReady
                    ? t('friends.gift', { coins: FRIEND_GIFT_COINS })
                    : adReady
                      ? t('friends.giftAd', { coins: FRIEND_GIFT_COINS })
                      : t('friends.giftIn', { time: untilText(Math.min(f.dailyReadyAt!, f.adReadyAt ?? Infinity)) })
                }
                disabled={!dailyReady && !adReady}
                loading={busy === f.id + 'd' || busy === f.id + 'ad'}
                onPress={() => gift(f, !dailyReady)}
              />
              {!dailyReady && adReady ? <Dim style={styles.timer}>{t('friends.freeIn', { time: untilText(f.dailyReadyAt!) })}</Dim> : null}
            </View>
          );
        })}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { color: colors.white, fontFamily: fonts.display, fontSize: 30, textAlign: 'center' },
  code: { color: colors.gold, fontFamily: fonts.display, fontSize: 36, letterSpacing: 6, textAlign: 'center', marginVertical: 4 },
  input: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.16)',
    color: colors.white,
    fontFamily: fonts.bodyBold,
    fontSize: 17,
    letterSpacing: 2,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  note: { fontFamily: fonts.bodyBold, fontSize: 13 },
  name: { color: colors.white, fontFamily: fonts.bodyBold, fontSize: 16 },
  friend: { gap: 8, paddingVertical: 8, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.08)' },
  friendTop: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  timer: { fontSize: 12, textAlign: 'center' },
  chev: { color: colors.dim, fontSize: 26, fontFamily: fonts.bodyBold },
});
