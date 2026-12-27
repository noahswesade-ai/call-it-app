import { router } from 'expo-router';
import { useState } from 'react';
import { Modal, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Pressable } from '@/ui/Press';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AnimalAvatar } from '@/avatar/AnimalAvatar';
import type { GameState } from '@/game/engine';
import type { Player } from '@/game/types';
import { LANGUAGES, useI18n } from '@/i18n';
import { SELLING } from '@/monetize/store';
import { openPremium } from '@/monetize/openPremium';
import { isBotId, useRoom } from '@/net/RoomProvider';
import { useProfile } from '@/state/profile';
import { openFeedback } from '@/ui/BugReport';
import { Icon, type IconName } from '@/ui/Icon';
import { Button, Toggle, tap } from '@/ui/kit';
import { SlideIn } from '@/ui/motion';
import { usePhoneRect } from '@/ui/screenSize';
import { colors, fonts } from '@/ui/theme';
import { AccountTag, PlayerProfileBody } from './PlayerProfile';

/** Who would take over hosting if this host left (next in join order, still connected). */
function nextHostName(state: GameState): string | undefined {
  const line = state.players
    .filter((p) => p.id !== state.hostId && !isBotId(p.id) && p.connected !== false)
    .sort((a, b) => a.joinOrder - b.joinOrder);
  return line[0]?.name;
}

type View_ = { kind: 'menu' } | { kind: 'players' } | { kind: 'player'; id: string } | { kind: 'leave' };

/**
 * The one menu button (☰ in a circle, top-left) on the lobby and every game screen. Every
 * setting lives behind it: the players in the room (tap one for their stats, Add friend or
 * Report), sound, vibration, language, bug or feedback, how to play, Premium, back to the
 * lobby (host) and leave. The game stays visible, dimmed, behind the menu.
 */
export function GameMenu({ state }: { state: GameState }) {
  const insets = useSafeAreaInsets();
  const { t, lang, setLang } = useI18n();
  const { myId, leaveRoom, dispatch } = useRoom();
  const { profile, update } = useProfile();
  const [view, setView] = useState<View_ | null>(null);
  const isHost = state.hostId === myId;
  const inGame = state.phase !== 'lobby';
  const next = nextHostName(state);
  const close = () => setView(null);
  const phone = usePhoneRect();

  const leave = () => {
    close();
    leaveRoom();
    router.replace('/');
  };

  const item = (icon: IconName, label: string, onPress: () => void, opts?: { color?: string; right?: string }) => (
    <Pressable
      key={label}
      onPress={() => {
        tap('light');
        onPress();
      }}
      style={({ pressed }) => [styles.item, pressed && { backgroundColor: 'rgba(255,255,255,0.08)' }]}
      accessibilityRole="button"
    >
      <Icon name={icon} size={20} color={opts?.color ?? colors.white} />
      <Text style={[styles.itemText, opts?.color ? { color: opts.color } : null]}>{label}</Text>
      {opts?.right ? <Text style={styles.itemRight}>{opts.right}</Text> : null}
    </Pressable>
  );

  const player = view?.kind === 'player' ? state.players.find((p) => p.id === view.id) : undefined;

  return (
    <>
      <Pressable
        onPress={() => {
          tap('light');
          setView({ kind: 'menu' });
        }}
        style={[styles.btn, { top: insets.top + 8 }]}
        accessibilityRole="button"
        accessibilityLabel={t('menu.a11y')}
        hitSlop={8}
      >
        <Icon name="menu" size={20} color={colors.white} strokeWidth={2.4} />
      </Pressable>

      <Modal visible={!!view} transparent animationType="fade" onRequestClose={close}>
        {/* Dimmed, not hidden: you can still follow the game behind the menu. */}
        <Pressable style={[styles.dim, phone]} onPress={close} accessibilityLabel={t('common.close')}>
          <View style={[styles.head, { top: insets.top + 8 }]}>
            <View style={[styles.btn, styles.btnOpen]}>
              <Icon name="close" size={20} color={colors.ink} strokeWidth={2.6} />
            </View>
          </View>
          <SlideIn from="left" distance={30} style={[styles.panelWrap, { top: insets.top + 58 }, (view?.kind === 'players' || view?.kind === 'player') && { width: phone.width - 20 }]}>
            <Pressable onPress={() => {}} style={styles.panel}>
              <ScrollView automaticallyAdjustKeyboardInsets keyboardDismissMode="on-drag" keyboardShouldPersistTaps="handled" contentContainerStyle={{ gap: 2 }}>
                {view?.kind === 'menu' && (
                  <>
                    {item('users', t('menu.players'), () => setView({ kind: 'players' }), { right: String(state.players.length) })}
                    <View style={styles.sep} />
                    <Toggle icon="sound" label={t('account.sound')} value={profile.soundOn !== false} onChange={(v) => update({ soundOn: v })} />
                    <Toggle icon="music" label={t('account.music')} value={profile.musicOn !== false} onChange={(v) => update({ musicOn: v })} />
                    <Toggle icon="vibrate" label={t('account.vibration')} value={profile.hapticsOn !== false} onChange={(v) => update({ hapticsOn: v })} />
                    <View style={styles.langs}>
                      <Icon name="globe" size={17} color={colors.dim} />
                      {LANGUAGES.map((l) => (
                        <Pressable
                          key={l.id}
                          onPress={() => {
                            tap();
                            setLang(l.id);
                          }}
                          style={[styles.lang, lang === l.id && styles.langOn]}
                          accessibilityRole="button"
                          accessibilityLabel={l.label}
                          accessibilityState={{ selected: lang === l.id }}
                        >
                          <Text style={[styles.langText, lang === l.id && { color: colors.ink }]}>{l.id.toUpperCase()}</Text>
                        </Pressable>
                      ))}
                    </View>
                    <View style={styles.sep} />
                    {item('feedback', t('bug.a11y'), () => {
                      close();
                      setTimeout(() => openFeedback('bug'), 250);
                    })}
                    {item('book', t('menu.howToPlay'), () => {
                      close();
                      router.push('/welcome');
                    })}
                    {SELLING && !profile.premium &&
                      item('crown', t('common.upgrade'), () => {
                        close();
                        openPremium('general');
                      }, { color: colors.gold })}
                    <View style={styles.sep} />
                    {isHost && inGame &&
                      item('users', t('home.backToLobby'), () => {
                        tap('heavy');
                        close();
                        dispatch({ type: 'backToLobby' });
                      })}
                    {item('leave', inGame ? t('menu.leaveGame') : t('menu.leaveLobby'), () => setView({ kind: 'leave' }), { color: colors.red })}
                  </>
                )}

                {view?.kind === 'players' && (
                  <>
                    <View style={styles.subHead}>
                      <Pressable onPress={() => setView({ kind: 'menu' })} hitSlop={10} accessibilityRole="button" accessibilityLabel={t('common.back')}>
                        <Icon name="back" size={22} color={colors.white} />
                      </Pressable>
                      <Text style={styles.subTitle}>{t('menu.playersN', { n: state.players.length })}</Text>
                    </View>
                    <Text style={styles.hint}>{t('menu.playersHint')}</Text>
                    {state.players.map((p) => (
                      <PlayerRow key={p.id} player={p} me={p.id === myId} onPress={() => setView({ kind: 'player', id: p.id })} />
                    ))}
                  </>
                )}

                {view?.kind === 'player' && (
                  <>
                    <View style={styles.subHead}>
                      <Pressable onPress={() => setView({ kind: 'players' })} hitSlop={10} accessibilityRole="button" accessibilityLabel={t('common.back')}>
                        <Icon name="back" size={22} color={colors.white} />
                      </Pressable>
                      <Text style={styles.subTitle}>{t('menu.players')}</Text>
                    </View>
                    {player ? <PlayerProfileBody key={player.id} player={player} state={state} onClose={close} /> : <Text style={styles.hint}>{t('menu.playerLeft')}</Text>}
                  </>
                )}

                {view?.kind === 'leave' && (
                  <View style={{ gap: 12 }}>
                    <Text style={styles.leaveTitle}>{t('home.leaveSure')}</Text>
                    {isHost && (
                      <Text style={styles.hint}>
                        {next ? t('home.takeOver', { name: next }) : t('home.onlyPlayer')}
                        {inGame ? ' ' + t('home.orEnd') : ''}
                      </Text>
                    )}
                    <Button variant="green" label={t('home.stay')} onPress={close} />
                    <Button variant="danger" label={isHost && next ? t('home.leaveHandOver') : t('pod.leave')} onPress={leave} />
                  </View>
                )}
              </ScrollView>
            </Pressable>
          </SlideIn>
        </Pressable>
      </Modal>
    </>
  );
}

function PlayerRow({ player, me, onPress }: { player: Player; me: boolean; onPress: () => void }) {
  const { t } = useI18n();
  return (
    <Pressable
      onPress={() => {
        tap('light');
        onPress();
      }}
      style={({ pressed }) => [styles.row, pressed && { backgroundColor: 'rgba(255,255,255,0.08)' }]}
      accessibilityRole="button"
      accessibilityLabel={player.name}
    >
      <AnimalAvatar avatar={player.avatar} size={40} mood="happy" premium={player.premium} />
      <View style={{ flex: 1, gap: 3 }}>
        <Text style={styles.rowName} numberOfLines={1}>
          {player.name}
          {me ? ` (${t('friend.you')})` : ''}
          {player.isHost ? ' · ' + t('pp.host') : ''}
        </Text>
        <View style={{ flexDirection: 'row' }}>
          <AccountTag player={player} small />
        </View>
      </View>
      {player.connected === false ? <Text style={styles.away}>{t('menu.away')}</Text> : null}
      <Icon name="next" size={18} color={colors.dim} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    position: 'absolute',
    left: 10,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(20,4,40,0.7)',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 50,
  },
  btnOpen: { position: 'relative', left: 0, backgroundColor: colors.gold, borderColor: colors.gold },
  dim: { flex: 1, backgroundColor: 'rgba(10,0,25,0.55)' },
  head: { position: 'absolute', left: 10 },
  panelWrap: { position: 'absolute', left: 10, bottom: 20, width: 268, maxWidth: '94%', justifyContent: 'flex-start' },
  panel: {
    backgroundColor: 'rgba(42,14,85,0.95)',
    borderColor: colors.gold,
    borderWidth: 2,
    borderRadius: 22,
    padding: 12,
    maxHeight: '100%',
    shadowColor: '#000',
    shadowOpacity: 0.5,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 12,
  },
  item: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 11, paddingHorizontal: 8, borderRadius: 12 },
  itemText: { flex: 1, color: colors.white, fontFamily: fonts.bodyBold, fontSize: 15 },
  itemRight: { color: colors.ink, backgroundColor: colors.gold, fontFamily: fonts.display, fontSize: 13, paddingHorizontal: 8, borderRadius: 99, overflow: 'hidden' },
  sep: { height: 1, backgroundColor: 'rgba(255,255,255,0.1)', marginVertical: 4 },
  langs: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 6, paddingHorizontal: 2 },
  lang: { flex: 1, alignItems: 'center', paddingVertical: 6, borderRadius: 10, borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.2)' },
  langOn: { backgroundColor: colors.gold, borderColor: colors.gold },
  langText: { color: colors.white, fontFamily: fonts.bodyBold, fontSize: 13 },
  subHead: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingBottom: 6 },
  subTitle: { color: colors.white, fontFamily: fonts.display, fontSize: 22 },
  hint: { color: colors.dim, fontFamily: fonts.bodySemi, fontSize: 13, paddingBottom: 4 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 8, paddingHorizontal: 6, borderRadius: 12 },
  rowName: { color: colors.white, fontFamily: fonts.bodyBold, fontSize: 15 },
  away: { color: colors.dim, fontFamily: fonts.bodySemi, fontSize: 12 },
  leaveTitle: { color: colors.white, fontFamily: fonts.display, fontSize: 24, textAlign: 'center' },
});
