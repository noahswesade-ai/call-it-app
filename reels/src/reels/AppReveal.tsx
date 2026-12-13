// The app's "THE ROOM HAS SPOKEN" bets reveal + the green UNDERDOG takeover, rebuilt for reels from the app's own code
// (call-it-app/src/room/Phases.tsx BetsReveal + revealTimeline, src/room/Underdog.tsx UnderdogAlert, en strings, theme
// colours). No screen recording of this animation exists, so it is recreated 1:1 in layout, text and colour, with the
// app's timing compressed ~25% so the reel never waits (owner, 10 Dec). Render it as AppPhone children (fills the screen).
import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Avatar } from '../components/Avatar';
import type { Animal } from '../brand/assets';
import { fonts } from '../brand/theme';

const C = { bg: '#2A0B4E', ink: '#170530', white: '#F7F5FF', dim: '#B9A6D9', gold: '#FFC23D', pink: '#FF5C7A', cyan: '#4CC9F0' };
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

export type RevealPlayer = { name: string; animal: Animal };

export const AppReveal: React.FC<{
  at: number; // frame the reveal screen appears
  alertAt: number; // frame the UNDERDOG takeover starts
  width: number; // phone screen width in px (app is laid out at 390 pt)
  a: RevealPlayer; b: RevealPlayer; // challengers; A is the underdog
  backA: RevealPlayer[]; backB: RevealPlayer[];
  party?: boolean;
  lang?: 'en' | 'es'; // Spanish strings = the app's own (src/i18n/game/es.ts)
}> = ({ at, alertAt, width, a, b, backA, backB, party = true, lang = 'en' }) => {
  const es = lang === 'es';
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = frame - at;
  if (f < 0) return null;
  const u = width / 390;
  const total = backA.length + backB.length;
  const pct = (n: number) => Math.round((n / total) * 100);
  const VOTES_AT = 6, STEP = 4, PCT_AT = VOTES_AT + Math.max(backA.length, backB.length) * STEP + 8, CALLOUT_AT = PCT_AT + 18;
  const pop = (d: number) => spring({ frame: f - d, fps, config: { stiffness: 260, damping: 16, mass: 0.6 } });
  const g = frame - alertAt;

  const column = (p: RevealPlayer, backers: RevealPlayer[], color: string, side: 'A' | 'B', dog: boolean) => {
    const slide = interpolate(f, [0, 9], [side === 'A' ? -120 : 120, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
    const share = pct(backers.length);
    const shown = Math.round(interpolate(f, [PCT_AT, PCT_AT + 20], [0, share], { ...clamp, easing: Easing.out(Easing.cubic) }));
    const ring = f >= CALLOUT_AT ? 1 + 0.18 * Math.abs(Math.sin(((f - CALLOUT_AT) / 10) * Math.PI)) : 0;
    return (
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 * u }}>
        <div style={{ transform: `translateX(${slide * u}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Avatar animal={p.animal} mood={dog ? 'sad' : 'neutral'} size={92 * u} bobAmount={4} swayDegrees={4} flat />
          <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 20 * u, color }}>{p.name}</div>
        </div>
        <div style={{ position: 'relative', transform: `scale(${pop(PCT_AT)})` }}>
          {dog && ring > 0 && (
            <div style={{ position: 'absolute', left: '50%', top: '50%', width: 132 * u, height: 76 * u, marginLeft: -66 * u, marginTop: -40 * u, borderRadius: 38 * u, border: `${5 * u}px solid ${C.gold}`, background: 'rgba(255,201,60,0.18)', transform: `scale(${ring})` }} />
          )}
          <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 44 * u, color, position: 'relative' }}>{shown}%</div>
        </div>
        <div style={{ width: '100%', height: 18 * u, borderRadius: 9 * u, background: 'rgba(255,255,255,0.15)', overflow: 'hidden' }}>
          <div style={{ height: '100%', borderRadius: 9 * u, background: color, width: `${interpolate(f, [PCT_AT, PCT_AT + 20], [0, share], { ...clamp, easing: Easing.out(Easing.cubic) })}%` }} />
        </div>
        {dog && f >= CALLOUT_AT + 4 && (
          <div style={{ transform: `scale(${interpolate(f, [CALLOUT_AT + 4, CALLOUT_AT + 10], [2, 1], clamp)})`, fontFamily: fonts.display, fontWeight: 800, fontSize: 15 * u, color: C.gold }}>{es ? '⬆ 33 % o menos' : '⬆ 33% or less'}</div>
        )}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 4 * u }}>
          {backers.map((pl, j) => {
            const d = VOTES_AT + j * STEP;
            if (f < d) return null;
            const y = interpolate(f, [d, d + 7], [-50, 0], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
            return (
              <div key={pl.name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 52 * u, transform: `translateY(${y * u}px)`, opacity: interpolate(f, [d, d + 3], [0, 1], clamp) }}>
                <Avatar animal={pl.animal} size={40 * u} bobAmount={0} swayDegrees={5} offset={j * 7} flat />
                <div style={{ fontFamily: fonts.body, fontWeight: 600, fontSize: 11 * u, color: C.white }}>{pl.name}</div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const slam = interpolate(f, [0, 10], [1.6, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <AbsoluteFill style={{ padding: `0 ${16 * u}px`, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 16 * u }}>
        <div style={{ textAlign: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: 34 * u, color: C.white, transform: `scale(${slam})`, opacity: interpolate(f, [0, 4], [0, 1], clamp) }}>{es ? 'EL GRUPO HA HABLADO' : 'THE ROOM HAS SPOKEN'}</div>
        <div style={{ display: 'flex', gap: 10 * u, alignItems: 'flex-start' }}>
          {column(a, backA, C.pink, 'A', true)}
          {column(b, backB, C.cyan, 'B', false)}
        </div>
      </AbsoluteFill>
      {g >= 0 && <UnderdogTakeover g={g} u={u} dog={a} backers={backA} share={pct(backA.length)} party={party} fps={fps} es={es} />}
    </AbsoluteFill>
  );
};

const UnderdogTakeover: React.FC<{ g: number; u: number; dog: RevealPlayer; backers: RevealPlayer[]; share: number; party: boolean; fps: number; es?: boolean }> = ({ g, u, dog, backers, share, party, fps, es = false }) => {
  const pop = (d: number, from = 3) => {
    const s = spring({ frame: g - d, fps, config: { stiffness: 240, damping: 14, mass: 0.6 } });
    return g < d ? 0 : from + (1 - from) * s;
  };
  const slideUp = (d: number) => interpolate(g, [d, d + 9], [60, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  const vis = (d: number) => interpolate(g, [d, d + 4], [0, 1], clamp);
  const throb = g > 12 ? 1 + 0.06 * Math.abs(Math.sin(((g - 12) / 10) * Math.PI)) : 1;
  const x3 = g < 5 ? 0 : (4 + (1 - 4) * spring({ frame: g - 5, fps, config: { stiffness: 200, damping: 12, mass: 0.6 } })) * throb;
  const shake = g < 14 ? Math.sin(g * 2.2) * 8 * u * (1 - g / 14) : 0;
  const rays = Array.from({ length: 12 });
  return (
    <AbsoluteFill style={{ opacity: interpolate(g, [0, 4], [0, 1], clamp) }}>
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, #02391F 0%, #0B8A4F 50%, #034D2A 100%)' }} />
      <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <svg width={900 * u} height={900 * u} viewBox="-450 -450 900 900" style={{ position: 'absolute', transform: `rotate(${g * 8.6}deg)` }}>
          {rays.map((_, i) => <path key={i} d={`M0 0 L${450 * Math.cos((i * 30 - 6) * Math.PI / 180)} ${450 * Math.sin((i * 30 - 6) * Math.PI / 180)} L${450 * Math.cos((i * 30 + 6) * Math.PI / 180)} ${450 * Math.sin((i * 30 + 6) * Math.PI / 180)} Z`} fill="rgba(255,255,255,0.12)" />)}
        </svg>
      </AbsoluteFill>
      {Array.from({ length: 10 }).map((_, i) => (
        <div key={i} style={{ position: 'absolute', left: `${(i * 37) % 100}%`, top: `${((g * (2.2 + (i % 3) * 0.6) + i * 61) % 130) - 15}%`, fontSize: 28 * u, transform: `rotate(${(i * 47 + g * 4) % 360}deg)` }}>🐶</div>
      ))}
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8 * u }}>
        <div style={{ transform: `scale(${pop(0, 3)}) translateX(${shake}px)`, fontFamily: fonts.display, fontWeight: 800, fontSize: 42 * u, color: C.white, textShadow: `0 ${5 * u}px ${8 * u}px rgba(0,0,0,0.35)` }}>🐶 UNDERDOG</div>
        <div style={{ position: 'relative', transform: `scale(${x3}) rotate(-3deg)` }}>
          <div style={{ position: 'absolute', left: '50%', top: '50%', width: 300 * u, height: 90 * u, marginLeft: -150 * u, marginTop: -45 * u, borderRadius: 45 * u, background: 'rgba(255,214,90,0.45)', filter: `blur(${14 * u}px)` }} />
          <div style={{ position: 'relative', fontFamily: fonts.display, fontWeight: 800, fontSize: (es ? 36 : 46) * u, lineHeight: `${54 * u}px`, color: C.gold, textShadow: `0 ${4 * u}px 0 #7A4A00, 0 0 ${26 * u}px #FFF3A6` }}>{es ? 'MULTIPLICADOR 3×' : '3× MULTIPLIER'}</div>
        </div>
        <div style={{ transform: `scale(${pop(8, 0.5)})`, background: 'rgba(0,0,0,0.3)', borderRadius: 99, padding: `${5 * u}px ${16 * u}px`, fontFamily: fonts.display, fontWeight: 800, fontSize: 18 * u, color: C.white }}>{es ? (party ? 'Todos los puntos y sorbos ×3' : 'Todos los puntos ×3') : party ? 'All points & sips ×3' : 'All points ×3'}</div>
        <div style={{ opacity: vis(12), transform: `translateY(${slideUp(12) * u}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center', background: 'rgba(0,0,0,0.35)', border: `${4 * u}px solid ${C.gold}`, borderRadius: 28 * u, padding: `${12 * u}px ${22 * u}px ${10 * u}px`, boxShadow: `0 0 ${24 * u}px ${C.gold}`, maxWidth: 340 * u }}>
          <Avatar animal={dog.animal} mood="sad" size={96 * u} bobAmount={6} swayDegrees={4} flat />
          <div style={{ background: C.gold, borderRadius: 99, padding: `${3 * u}px ${14 * u}px`, marginTop: 4 * u, fontFamily: fonts.display, fontWeight: 800, fontSize: 22 * u, color: C.ink }}>{dog.name}</div>
          <div style={{ fontFamily: fonts.body, fontWeight: 700, fontSize: 15 * u, color: '#D8FFE9', marginTop: 6 * u }}>{es ? `Solo el ${share} % cree en esta persona` : `Only ${share}% believe in them`}</div>
          <div style={{ fontFamily: fonts.body, fontWeight: 700, fontSize: 13 * u, color: C.white, marginTop: 2 * u, textAlign: 'center' }}>{es ? (party ? 'Si gana: ella y quienes creyeron puntúan ×3, los que dudaron beben ×3' : 'Si gana: ella y quienes creyeron puntúan ×3') : party ? 'If they win: they and their believers score ×3, doubters drink ×3' : 'If they win: they and their believers score ×3'}</div>
        </div>
        {backers.length > 0 && (
          <div style={{ opacity: vis(18), transform: `translateY(${slideUp(18) * u}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 * u, marginTop: 4 * u }}>
            <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 13 * u, letterSpacing: 2 * u, color: C.gold }}>{es ? 'VALIENTES' : 'BRAVE CALLERS'}</div>
            <div style={{ display: 'flex', gap: 4 * u }}>
              {backers.map((p) => (
                <div key={p.name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 58 * u }}>
                  <Avatar animal={p.animal} mood="happy" size={36 * u} bobAmount={0} swayDegrees={6} flat />
                  <div style={{ fontFamily: fonts.body, fontWeight: 700, fontSize: 11 * u, color: C.white }}>{p.name}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </AbsoluteFill>
      <AbsoluteFill style={{ background: '#fff', opacity: interpolate(g, [0, 5, 20], [0, 0.3, 0], clamp) }} />
    </AbsoluteFill>
  );
};
