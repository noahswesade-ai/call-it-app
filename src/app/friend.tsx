import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AnimalAvatar } from '@/avatar/AnimalAvatar';
import { useT, type StringKey } from '@/i18n';
import { headToHead, listFriends, playerStats, removeFriend, type Friend, type HeadToHead, type PlayerStats } from '@/net/friends';
import { useAccount } from '@/state/account';
import { useBlocks } from '@/state/blocks';
import { useProfile } from '@/state/profile';
import { Button, Card, Dim, H2, Row, Screen } from '@/ui/kit';
import { colors, fonts } from '@/ui/theme';

/** A friend's stats next to yours, plus your head-to-head record from games played together. */
export default function FriendProfile() {
  const t = useT();
  const { id, name: nameParam } = useLocalSearchParams<{ id: string; name?: string }>();
  const { profile } = useProfile();
  const account = useAccount();
  const [friend, setFriend] = useState<Friend>();
  const [mine, setMine] = useState<PlayerStats>();
  const [theirs, setTheirs] = useState<PlayerStats>();
  const [h2h, setH2h] = useState<HeadToHead>();
  const [confirm, setConfirm] = useState<'remove' | 'block'>();
  const { block } = useBlocks();
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!id || !account.user) return;
    Promise.all([listFriends(), playerStats(account.user.id), playerStats(id), headToHead(id)])
      .then(([fs, a, b, h]) => {
        setFriend(fs.find((f) => f.id === id));
        setMine(a);
        setTheirs(b);
        setH2h(h);
      })
      .catch(() => setError(true));
  }, [id, account.user]);

  const name = friend?.name ?? nameParam ?? '';
  const rate = (s?: PlayerStats) => (s && s.games ? Math.round((s.wins / s.games) * 100) : 0);
  const rows: [StringKey, (s?: PlayerStats) => number, string?][] = [
    ['friend.games', (s) => s?.games ?? 0],
    ['friend.wins', (s) => s?.wins ?? 0],
    ['friend.winRate', rate, '%'],
    ['friend.podiums', (s) => s?.podiums ?? 0],
    ['friend.bestScore', (s) => s?.bestPoints ?? 0],
    ['friend.correctCalls', (s) => s?.correctCalls ?? 0],
  ];

  return (
    <Screen scroll>
      <Row style={{ justifyContent: 'space-between' }}>
        <Button small variant="ghost" label={t('common.back')} onPress={() => (router.canGoBack() ? router.back() : router.replace('/friends'))} />
      </Row>

      <Row style={{ justifyContent: 'center', gap: 14 }}>
        <View style={{ alignItems: 'center', gap: 4 }}>
          <AnimalAvatar avatar={profile.avatar} size={84} mood="happy" premium={profile.premium} />
          <Text style={styles.who}>{t('friend.you')}</Text>
        </View>
        <Text style={styles.vs}>VS</Text>
        <View style={{ alignItems: 'center', gap: 4 }}>
          {friend ? <AnimalAvatar avatar={friend.avatar} size={84} mood="happy" premium={friend.premium} /> : <View style={{ width: 84, height: 84 }} />}
          <Text style={styles.who} numberOfLines={1}>
            {name}
          </Text>
        </View>
      </Row>

      {error ? <Dim style={{ textAlign: 'center' }}>{t('friends.error')}</Dim> : null}

      <Card>
        <H2>{t('friend.compare', { name })}</H2>
        {rows.map(([label, get, unit]) => {
          const a = get(mine);
          const b = get(theirs);
          return (
            <Row key={label} style={styles.row}>
              <Text style={[styles.val, a > b && styles.lead]}>
                {mine ? a : '–'}
                {unit ?? ''}
              </Text>
              <Text style={styles.label}>{t(label)}</Text>
              <Text style={[styles.val, b > a && styles.lead]}>
                {theirs ? b : '–'}
                {unit ?? ''}
              </Text>
            </Row>
          );
        })}
      </Card>

      <Card>
        <H2>{t('friend.headToHead')}</H2>
        {!h2h ? (
          <Dim>{t('friends.loading')}</Dim>
        ) : h2h.gamesTogether === 0 ? (
          <Dim>{t('friend.noGames', { name })}</Dim>
        ) : (
          <>
            <Dim>{t('friend.together', { n: h2h.gamesTogether })}</Dim>
            <Row style={styles.row}>
              <Text style={[styles.big, h2h.myWins > h2h.theirWins && styles.lead]}>{h2h.myWins}</Text>
              <Text style={styles.label}>
                {t('friend.youAhead')}
                {'\n'}
                {t('friend.theyAhead', { name })}
              </Text>
              <Text style={[styles.big, h2h.theirWins > h2h.myWins && styles.lead]}>{h2h.theirWins}</Text>
            </Row>
          </>
        )}
      </Card>

      {confirm ? (
        <Card>
          <Text style={styles.label}>{confirm === 'block' ? `${t('block.title', { name })} ${t('block.body')}` : t('friend.removeConfirm', { name })}</Text>
          <Row style={{ gap: 8 }}>
            <Button small variant="secondary" label={t('common.cancel')} onPress={() => setConfirm(undefined)} style={{ flex: 1 }} />
            <Button
              small
              variant={confirm === 'block' ? 'danger' : 'ghost'}
              label={confirm === 'block' ? t('block.button') : t('friend.remove')}
              style={{ flex: 1 }}
              onPress={async () => {
                if (id && confirm === 'block') block({ accountId: id, name, avatar: friend?.avatar });
                else if (id) await removeFriend(id).catch(() => {});
                router.back();
              }}
            />
          </Row>
        </Card>
      ) : (
        <Row style={{ gap: 8 }}>
          <Button small variant="ghost" label={t('friend.remove')} onPress={() => setConfirm('remove')} style={{ flex: 1 }} />
          <Button small variant="ghost" icon="ban" label={t('block.button')} onPress={() => setConfirm('block')} style={{ flex: 1 }} />
        </Row>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  who: { color: colors.white, fontFamily: fonts.bodyBold, fontSize: 15, maxWidth: 120 },
  vs: { color: colors.gold, fontFamily: fonts.display, fontSize: 28 },
  row: { justifyContent: 'space-between', paddingVertical: 6, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.08)' },
  val: { width: 70, textAlign: 'center', color: colors.white, fontFamily: fonts.display, fontSize: 20 },
  big: { width: 70, textAlign: 'center', color: colors.white, fontFamily: fonts.display, fontSize: 32 },
  lead: { color: colors.gold },
  label: { flex: 1, textAlign: 'center', color: colors.dim, fontFamily: fonts.bodySemi, fontSize: 13 },
});
