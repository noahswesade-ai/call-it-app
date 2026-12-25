// U6 · "¡Una ronda más!" (25 Dec 2026) · the daily Spanish reel (es-419, ef_dora).
// Format copy of the 360K-view / 710×-share Spanish sofa mini-sitcom (RANKED_BACKLOG #2, ig_padconsole.es_DfPsBNLgruM):
// "N amigos. 1 sofá. 0 planes." + a live boredom meter → the idea → a quick setup → one game told as emotion
// labels (RIVALIDAD, NERVIOS, ¡SORPRESA!, LOCURA) → 03:12 "solo una partida, dijimos…" → ¡UNA RONDA MÁS!
// Locked sofa camera like the original; ours adds voice-over (rule) and six friends so 1 of 4 bets = 25 % (underdog).
import React, { useMemo } from 'react';
import { AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import { ThreeCanvas } from '@remotion/three';
import { EndCard, Fx, lin } from '../kit';
import { colors, fonts } from '../../brand/theme';
import TL_U6 from '../uU6_timeline.json';
import { Armchair, BetBar, Bubble, CamRig, Card, COL, Coin, Confetti, Cup, Dashes, Flash, Glowy, Halo, L, OneWord, Phone, Stamp, Sx, useSp, V, Vignette, wAt, type Eyes, type Key, type TL, type Who } from './kit3d';

const FIX: Record<string, string> = { '6': 'Seis', '1': 'un', '0': 'cero', '3': 'tres', '12': 'doce', 'Gana.': '¡gana!', 'Y': '¡Y', 'tengo': '¡tengo', 'idea.': 'idea!', 'Una': '¡Una', 'más.': 'más!' };
const raw = TL_U6 as TL;
const t: TL = { ...raw, words: raw.words.filter((w) => !(w.line === 'f11' && w.w === 'A')).map((w) => (w.line === 'f11' && w.w === 'las' ? { ...w, w: 'Las' } : FIX[w.w] ? { ...w, w: FIX[w.w] } : w)) };
export const U6_ID = 'U6-UnaRondaMas-LA';
export const U6_TOTAL = t.total;
const v = t.vo;

// sofa row, left → right. Sofía = zoe, Hugo = leo, Carla = maya, Pablo = sam.
const ROW: Who[] = ['zoe', 'leo', 'jordan', 'maya', 'sam', 'ava'];
const NAME: Partial<Record<Who, string>> = { zoe: 'SOFÍA', leo: 'HUGO', maya: 'CARLA', sam: 'PABLO' };
const BETTORS: Who[] = ['zoe', 'jordan', 'sam', 'ava'];
const DOUBTERS: Who[] = ['zoe', 'jordan', 'ava'];
const seatX = (i: number) => -3.25 + i * 1.3;
const seat = (w: Who) => V(seatX(ROW.indexOf(w)), 0, 0);
const DUEL = { leo: V(-0.8, 0, 2.6), maya: V(0.8, 0, 2.6) };
const SOFA = '#E86A6A';

const K = {
  plans: wAt(t, 'f1', 'planes'),
  idea0: v.f2, idea: wAt(t, 'f2', 'tengo'),
  bet: v.f3, points: wAt(t, 'f3', 'puntos'), sips: wAt(t, 'f3', 'tragos'),
  phones: v.f4, nav: wAt(t, 'f4', 'navegador'),
  riv: v.f5, hugo: wAt(t, 'f5', 'hugo'), carla: wAt(t, 'f5', 'carla'), pulso: wAt(t, 'f5', 'pulso'),
  nerv: v.f6, todos: wAt(t, 'f6', 'todos'), pablo: wAt(t, 'f6', 'pablo'),
  third: v.f7, underdog: wAt(t, 'f7', 'underdog'),
  wins: v.f8, triple: v.f9, tragos3: wAt(t, 'f9', 'tres'),
  final: v.f10, doble: wAt(t, 'f10', 'doble'), seis: wAt(t, 'f10', 'seis'),
  night: v.f11, solo: wAt(t, 'f11', 'solo'),
  more: v.f12, cta: v.f13, free: wAt(t, 'f13', 'gratis'),
};
const END = Math.min(K.free - 4, t.total - 60);
const WIDE = V(0, 4.2, 15.2), WL = V(0, 2.6, 0);

const camKeys = (): Key[] => [
  [0, WIDE, WL, 50],
  [K.riv + 6, WIDE, WL, 50],
  [K.carla + 6, V(0, 4.0, 9.4), V(0, 2.2, 2.2), 46],
  [K.nerv - 2, V(0, 4.0, 9.4), V(0, 2.2, 2.2), 46],
  [K.nerv + 16, WIDE, WL, 50],
  [K.wins, WIDE, WL, 50],
  [K.wins + 8, V(1.2, 3.8, 8.2), V(0.6, 2.3, 2.4), 44],
  [K.triple + 30, V(1.0, 4.0, 8.8), V(0.6, 2.3, 2.2), 44],
  [K.tragos3 - 10, WIDE, WL, 50],
  [t.total, V(0, 4.4, 15.8), WL, 50],
];

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSp();
  const up = L(f, K.hugo - 6, K.hugo + 14, 0, 1, Easing.out(Easing.back(1.3))); // Hugo + Carla step out to the duel
  const back = L(f, K.night - 10, K.night + 6); // everyone back on the sofa at 03:12
  const isDuel = (w: Who) => w === 'leo' || w === 'maya';
  const out = Math.min(1, up) * (1 - back);
  const pos = (w: Who) => (isDuel(w) ? seat(w).lerp(DUEL[w as 'leo' | 'maya'], out) : seat(w));
  const bored = f < K.idea;
  const wrestle = f >= K.pulso && f < K.wins;
  const won = f >= K.wins && f < K.night;
  const eyesOf = (w: Who, i: number): Eyes => {
    if (bored) return (i % 2 ? f > 30 : f > 45) ? 'closed' : 'narrow';
    if (f >= K.idea && f < K.bet) return w === 'zoe' ? 'happy' : 'wide';
    if (f >= K.more) return 'happy';
    if (won) {
      if (w === 'maya' || w === 'sam') return 'happy';
      if (w === 'leo') return 'closed';
      return f >= K.tragos3 ? 'wide' : 'open';
    }
    if (wrestle && isDuel(w)) return 'narrow';
    if (f >= K.nerv && f < K.wins && !isDuel(w)) return 'wide';
    if (f >= K.night) return 'narrow';
    return 'open';
  };
  const phoneAt = (w: Who) => seat(w).add(V(0, 1.55, 0.55));
  const cupAt = (w: Who) => seat(w).add(V(0.38, 1.4, 0.5));
  const night = L(f, K.night - 6, K.night + 6) * L(f, K.more, K.more + 6, 1, 0.4);
  return (
    <>
      <CamRig keys={useMemo(camKeys, [])} drift={0.6} shake={(x) => (x >= K.wins && x < K.wins + 6 ? 0.14 : x >= K.seis && x < K.seis + 8 ? 0.18 : 0)} />
      <color attach="background" args={[night > 0.5 ? '#0d0726' : '#2a1250']} />
      <ambientLight intensity={0.6 - night * 0.25} color="#ffe6d0" />
      <hemisphereLight args={['#ffd9b8', '#2a0f40', 0.6]} />
      <directionalLight position={[3, 8, 9]} intensity={1.4 - night * 0.5} color="#FFE0C0" />
      <pointLight position={[0, 4.2, 4]} intensity={18} distance={14} color={night > 0.5 ? '#7aa8ff' : '#ffb36b'} />
      {/* floor, back wall */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[60, 60]} /><meshStandardMaterial color="#3a1d4e" roughness={1} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 2.2]}><circleGeometry args={[3.6, 48]} /><meshStandardMaterial color="#5a2a5e" roughness={1} /></mesh>
      <mesh position={[0, 4, -1.6]}><planeGeometry args={[40, 9]} /><meshStandardMaterial color="#4b2470" roughness={1} /></mesh>
      {[-2.6, 0, 2.6].map((x, i) => <Armchair key={i} pos={V(x, 0, 0)} rotY={0} color={SOFA} s={sp(-20 + i * 2, 10, 160, 0.7)} wide={2.1} />)}
      {/* the arm-wrestling table */}
      {out > 0.05 && (
        <group position={[0, 0, 2.6]} scale={Math.min(1, out)}>
          <mesh position={[0, 0.55, 0]}><cylinderGeometry args={[0.5, 0.5, 0.1, 32]} /><meshStandardMaterial color="#F3D9BC" /></mesh>
          <mesh position={[0, 0.27, 0]}><cylinderGeometry args={[0.08, 0.12, 0.55, 16]} /><meshStandardMaterial color="#c9a27e" /></mesh>
        </group>
      )}
      {ROW.map((w, i) => {
        const k = sp(-16 + i * 2.6, 10, 160, 0.7);
        const p = pos(w);
        const standing = isDuel(w) && out > 0.5;
        const ry = standing ? (w === 'leo' ? Math.PI / 2 : -Math.PI / 2) * 0.75 : 0;
        const jump = isDuel(w) && out > 0 && out < 1 ? Math.sin(out * Math.PI) * 0.8 : 0;
        const happyHop = ((w === 'maya' || w === 'sam') && f >= K.wins && f < K.night) || f >= K.more ? Math.abs(Math.sin(f / 5 + i)) * 0.3 : 0;
        const leanW = wrestle && isDuel(w) ? Math.sin((f - K.pulso) / 6) * 0.25 * (w === 'leo' ? 1 : -1) + 0.15 : 0;
        const gold = (w === 'maya' || w === 'sam') && f >= K.triple && f < K.night ? L(f, K.triple, K.triple + 8) : 0;
        const dim = w === 'leo' && won ? L(f, K.wins, K.wins + 10) * 0.8 : 0;
        const bob = bored ? Math.sin(f / 18 + i) * 0.03 : 0;
        return <Glowy key={w} who={w} pos={p.clone().add(V(0, standing ? 0 : 0.06 + bob, 0))} rotY={ry} pop={Math.min(1, k) * (standing ? 1.2 : 1)} hop={jump + happyHop}
          eyes={eyesOf(w, i)} gaze={bored ? [0, -0.6] : [Math.sin(f / 40 + i * 1.3) * 0.5, 0]} seated={!standing} seed={w} lean={leanW} dim={dim} gold={gold}
          glow={L(f, -4 + i * 2, 10 + i * 2, 0.35, 1)} shakeHead={w === 'leo' && f >= K.wins && f < K.wins + 30 ? L(f, K.wins, K.wins + 30) : 0} />;
      })}
      {/* boredom: zzz */}
      {bored && f > 30 && (['jordan', 'ava'] as Who[]).map((w, i) => <Bubble key={w} text="z z z" bg="transparent" fg="#d8d0ff" pos={seat(w).add(V(0.3, 3.2 + ((f / 30 + i * 0.5) % 1) * 0.4, 0))} s={sp(30 + i * 8, 9)} scale={0.8} px={90} tail={false} />)}
      {/* the idea */}
      {f >= K.idea0 + 4 && f < K.bet && <Bubble text="💡" bg="transparent" pos={seat('zoe').add(V(0.85, 2.5 + Math.abs(Math.sin(f / 6)) * 0.12, 0.3))} s={sp(K.idea0 + 4, 8)} scale={2.4} px={200} tail={false} w={256} />}
      {/* points / sips */}
      {f >= K.points - 2 && f < K.sips + 8 && ROW.map((w, i) => <Coin key={w} color={COL[w]} pos={seat(w).add(V(0, 3.2 + Math.sin(f / 8 + i) * 0.06, 0.2))} spin={f / 6 + i} s={sp(K.points - 2 + i, 9) * L(f, K.sips - 2, K.sips + 6, 1, 0)} />)}
      {f >= K.sips - 2 && f < K.night && ROW.filter((w) => !(isDuel(w) && out > 0.3)).map((w, i) => {
        const drinking = DOUBTERS.includes(w) && f >= K.tragos3 && f < K.final;
        const cyc = (f - K.tragos3 - i * 3) / 16;
        const tilt = drinking && cyc > 0 && cyc < 3 ? Math.sin((cyc % 1) * Math.PI) * 1.0 : 0;
        return <Cup key={w} pos={cupAt(w).add(V(0, tilt * 0.3, 0))} tilt={-tilt} s={sp(K.sips - 2 + i, 9) * 1.05} />;
      })}
      {/* phones */}
      {f >= K.phones && f < K.wins && BETTORS.map((w, i) => <Phone key={w} pos={phoneAt(w)} rotY={0} rotX={-0.4} glow={0.7} s={sp(K.phones + i * 2, 9) * 1.3} />)}
      {f >= K.phones && f < K.riv && (['leo', 'maya'] as Who[]).map((w, i) => <Phone key={w} pos={phoneAt(w)} rotY={0} rotX={-0.4} glow={0.7} s={sp(K.phones + 8 + i * 2, 9) * 1.3} />)}
      {/* names */}
      {(Object.keys(NAME) as Who[]).map((w) => {
        const showA = f >= K.idea0 + (w === 'zoe' ? 6 : 999) && f < K.bet;
        const showB = (w === 'leo' && f >= K.hugo && f < K.nerv) || (w === 'maya' && f >= K.carla && f < K.nerv) || (w === 'sam' && f >= K.pablo && f < K.wins) || (w === 'leo' && f >= K.todos && f < K.wins);
        const fromF = showA ? K.idea0 + 6 : w === 'leo' ? (f >= K.todos ? K.todos : K.hugo) : w === 'maya' ? K.carla : K.pablo;
        const base = isDuel(w) && out > 0.5 ? pos(w) : seat(w);
        return <Bubble key={w} text={NAME[w]!} bg={w === 'leo' ? colors.pink : w === 'maya' ? colors.cyan : '#ffffff'} fg={w === 'leo' ? '#ffffff' : '#170530'}
          pos={base.add(V(0, standing(w, out) ? 3.3 : w === 'zoe' && showA ? 2.6 : 2.95, 0))} s={showA || showB ? sp(fromF, 9) : 0} scale={standing(w, out) ? 0.8 : 1.25} px={90} />;
      })}
      {/* the bets: three to Hugo, Pablo's to Carla */}
      {f >= K.todos && f < K.night && DOUBTERS.map((w, i) => (
        <Dashes key={w} a={phoneAt(w).add(V(0, 0.3, 0))} b={DUEL.leo.clone().add(V(0, 2.4, 0))} k={L(f, K.todos + i * 3, K.todos + 14 + i * 3) * L(f, K.wins, K.wins + 8, 1, 0)} color="#FFC23D" n={14} arc={1.2} />
      ))}
      {f >= K.pablo && f < K.wins + 30 && <Dashes a={phoneAt('sam').add(V(0, 0.3, 0))} b={DUEL.maya.clone().add(V(0, 2.4, 0))} k={L(f, K.pablo, K.pablo + 14) * L(f, K.wins + 20, K.wins + 30, 1, 0)} color="#B58CFF" n={14} arc={1.2} r={0.06} pulse={1} />}
      {/* the upset */}
      {won && f < K.final && <Halo pos={DUEL.maya.clone().add(V(0, 2.2, -0.3))} color="#FFC23D" size={4 * sp(K.wins, 10)} o={0.75} />}
      {f >= K.triple && f < K.final && (['maya', 'sam'] as Who[]).map((w, i) => (
        <Bubble key={w} text="×3" bg="#FFC23D" fg="#170530" pos={(w === 'maya' ? DUEL.maya.clone() : seat('sam')).add(V(0, w === 'maya' ? 3.4 : 3.1, 0))} s={sp(K.triple + i * 6, 8)} scale={1.0} px={170} />
      ))}
      <Confetti at={K.wins} until={K.final} top={6} spread={5} center={V(0.8, 0, 2.2)} />
      {f >= K.tragos3 && f < K.final && DOUBTERS.map((w, i) => (
        <Bubble key={w} text="3 TRAGOS" bg="#ffffff" fg="#170530" pos={seat(w).add(V(0, 3.0, 0))} s={sp(K.tragos3 + i * 2, 9)} scale={0.75} px={84} />
      ))}
      {f >= K.seis && f < K.night && (['maya', 'sam'] as Who[]).map((w, i) => (
        <Bubble key={w} text="×6" bg="#FFC23D" fg="#170530" pos={(w === 'maya' ? DUEL.maya.clone() : seat('sam')).add(V(0, w === 'maya' ? 3.4 : 3.1, 0))} s={sp(K.seis + i * 4, 8)} scale={1.1} px={170} />
      ))}
      <Confetti at={K.more} until={t.total} top={6} spread={6} center={V(0, 0, 1)} />
    </>
  );
};
const standing = (w: Who, out: number) => (w === 'leo' || w === 'maya') && out > 0.5;

/** "SÁBADO POR LA NOCHE · ABURRIMIENTO 37 % → 100 %" HUD (the original's boredom meter). */
const Meter: React.FC<{ until: number; drop: number }> = ({ until, drop }) => {
  const f = useCurrentFrame();
  if (f >= until) return null;
  const pct = f < drop ? Math.round(interpolate(f, [2, 62], [37, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })) : Math.round(interpolate(f, [drop, drop + 8], [100, 18], { extrapolateRight: 'clamp' }));
  const red = pct > 85;
  const o = Math.min(1, f / 4) * lin(f, until - 6, until, 1, 0);
  return (
    <div style={{ position: 'absolute', left: 140, top: 300, width: 800, opacity: o }}>
      <div style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 34, color: '#d8d0ff', letterSpacing: '0.12em', textAlign: 'center', marginBottom: 6 }}>SÁBADO POR LA NOCHE</div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: fonts.display, fontWeight: 800, fontSize: 52, color: '#fff', marginBottom: 10, textShadow: '0 4px 0 rgba(0,0,0,0.5)' }}>
        <span>ABURRIMIENTO</span><span style={{ color: red ? '#ff5c5c' : '#FFC23D' }}>{pct}%</span>
      </div>
      <div style={{ height: 44, borderRadius: 999, background: '#2a1550', border: '5px solid #170530', overflow: 'hidden', boxShadow: '0 8px 0 #0c0220' }}>
        <div style={{ width: `${pct}%`, height: '100%', background: red ? 'linear-gradient(180deg,#ff8a8a,#ff3d3d)' : 'linear-gradient(180deg,#ffe08a,#FFC23D)' }} />
      </div>
    </div>
  );
};

export const U6UnaRondaMas: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const subY = (x: number) => (x >= K.cta ? 290 : 1420);
  const wideAt = (x: number) => Math.max(L(x, -2, 4) * L(x, K.riv + 2, K.riv + 10, 1, 0), L(x, K.nerv + 14, K.nerv + 22) * L(x, K.wins - 4, K.wins + 2, 1, 0), L(x, K.tragos3 - 8, K.tragos3) * L(x, END, END + 6, 1, 0));
  const tvO = wideAt(f);
  const duck = (x: number) => (x >= END + 8 ? 0.18 : t.words.some((w) => x >= w.s - 4 && x <= w.e + 6) ? 0.05 : 0.09);
  return (
    <AbsoluteFill style={{ background: '#2a1250' }}>
      {f < END + 20 && (
        <ThreeCanvas width={width} height={height} camera={{ fov: 50, position: [0, 4.2, 15.2], near: 0.1, far: 80 }} gl={{ antialias: true }}>
          <Scene />
        </ThreeCanvas>
      )}
      <Vignette o={0.5} />
      {/* the original's floating TV panel over the sofa (wide shots only) */}
      {tvO > 0.01 && (
        <div style={{ position: 'absolute', left: 80, top: 236, width: 920, height: 560, borderRadius: 34, background: 'linear-gradient(160deg, rgba(40,22,80,0.92), rgba(14,6,34,0.92))', border: '12px solid #0a0418', boxShadow: '0 20px 0 rgba(0,0,0,0.35), inset 0 0 60px rgba(120,90,255,0.18)', opacity: tvO }}>
          <div style={{ position: 'absolute', left: 40, top: 26, width: 260, height: 18, borderRadius: 9, background: 'rgba(255,255,255,0.07)', transform: 'rotate(-8deg)' }} />
        </div>
      )}
      <Stamp from={K.idea} to={K.bet} text="💡 ¡TENGO UNA IDEA!" y={640} size={74} rot={-4} />
      {f < K.idea0 + 2 && (
        <div style={{ position: 'absolute', left: 0, width: 1080, top: 500, textAlign: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: 92, lineHeight: 1.05, color: '#fff', WebkitTextStroke: `10px ${colors.ink}`, paintOrder: 'stroke fill' }}>
          {[['6 AMIGOS.', 2], ['1 SOFÁ.', 26], ['0 PLANES.', 45]].map(([s, at]) => f >= (at as number) && <div key={s as string} style={{ transform: `scale(${interpolate(f - (at as number), [0, 4], [1.6, 1], { extrapolateRight: 'clamp' })})`, color: s === '0 PLANES.' ? '#ff6b6b' : '#fff' }}>{s}</div>)}
        </div>
      )}
      <Meter until={K.bet + 10} drop={K.idea} />
      <Flash at={K.idea} len={8} max={0.6} color="#fff2b0" />
      {/* the setup chip */}
      <Stamp from={K.phones + 6} to={K.riv} text="📱 1 celular arma la partida" bg="#ffffff" fg={colors.ink} y={420} size={54} rot={-2} pad="12px 30px" glow="rgba(255,255,255,0.4)" edge="#9d93b5" />
      <Stamp from={K.nav - 4} to={K.riv} text="🌐 los demás: app o navegador" bg={colors.cyan} fg={colors.ink} y={560} size={50} rot={2} pad="12px 30px" glow="rgba(78,230,255,0.4)" edge="#0d5d6b" />
      {/* the game as emotion labels */}
      <Stamp from={K.riv} to={K.pulso} text="RIVALIDAD 🔥" bg="#ff5c3d" fg="#ffffff" y={360} size={96} rot={-5} edge="#6b220f" />
      <Card from={K.pulso - 4} to={K.nerv} tag="💪 FÍSICO" text="Pulso: ¡al mejor de 3!" bg="linear-gradient(160deg,#3da9ff,#2a6bff)" edge="#0d2d6b" y={300} size={70} w={760} tilt={-3} outDir={-1} />
      <Stamp from={K.nerv} to={K.third} text="NERVIOS 😬" bg="#B58CFF" fg="#170530" y={360} size={96} rot={4} edge="#3a1d6b" />
      <BetBar from={K.third - 2} to={K.wins + 2} y={300} a={['HUGO', 75]} b={['CARLA', 25]} tag="≤ 33%" tagAt={K.third + 12} />
      <Stamp from={K.underdog} to={K.wins} text="🐶 UNDERDOG" y={560} size={100} rot={-6} />
      <Flash at={K.underdog} len={6} max={0.45} color="#FFC23D" />
      <Stamp from={K.wins} to={K.final} text="¡SORPRESA! 😱" bg="#FFC23D" fg="#170530" y={420} size={96} rot={-4} />
      <Stamp from={K.final} to={K.night} text="RONDA FINAL · LOCURA 🤯" bg="#ffffff" fg={colors.ink} y={360} size={66} rot={-3} glow="rgba(255,255,255,0.4)" edge="#9d93b5" />
      <Stamp from={K.seis} to={K.night} text="×6!" y={560} size={200} rot={-6} pad="6px 50px" />
      <Flash at={K.seis} len={8} max={0.6} color="#FFC23D" />
      {/* 03:12 */}
      <Stamp from={K.night} to={K.more} text="🌙 03:12" bg="#1a2a6a" fg="#ffffff" y={360} size={110} rot={0} glow="rgba(122,168,255,0.5)" edge="#0a1030" />
      <Stamp from={K.solo} to={K.more} text="«Solo una partida», dijimos…" bg="#ffffff" fg={colors.ink} y={560} size={54} rot={-2} pad="12px 30px" glow="rgba(255,255,255,0.3)" edge="#9d93b5" />
      <Stamp from={K.more} to={END + 2} text="¡UNA RONDA MÁS!" y={420} size={94} rot={-5} pad="10px 40px" />
      <OneWord t={t} y={subY} until={END} size={76} gold={['tragos.', 'underdog.', '¡gana!', 'triple', 'doble', 'seis.', 'apuestan']} />
      <EndCard at={END} lang="la" question="¿Con quién jugarías hasta las 3? 👇" seed="u6-end" glow="#6a2a5e" audience="dual" qpx={64} />
      <Stamp from={END + 20} to={t.total + 1} text="GRATIS" y={600} x={860} size={60} rot={14} pad="8px 26px" />

      {ROW.map((_, i) => <Sx key={i} n="pop" at={2 + i * 2.6} v={0.25} />)}
      <Fx n="thunk" at={2} v={0.4} /><Fx n="thunk" at={26} v={0.4} /><Fx n="buzzer" at={45} v={0.3} />
      <Sx n="ding" at={K.idea0 + 4} v={0.45} />
      <Sx n="reveal" at={K.idea} v={0.45} />
      <Sx n="coin" at={K.points} v={0.35} />
      <Fx n="thunk" at={K.sips} v={0.35} />
      {[0, 1, 2, 3].map((i) => <Sx key={i} n="tick" at={K.phones + i * 2} v={0.2} />)}
      <Fx n="swoosh2" at={K.nav - 4} v={0.35} />
      <Sx n="whoosh" at={K.hugo - 6} v={0.45} />
      <Fx n="boom" at={K.riv} v={0.35} />
      <Fx n="thunk" at={K.pulso - 4} v={0.45} />
      <Sx n="drumroll" at={K.nerv} v={0.3} />
      {[0, 1, 2].map((i) => <Fx key={i} n="tick2" at={K.todos + i * 3} v={0.3} />)}
      <Sx n="ding" at={K.pablo + 4} v={0.4} />
      <Sx n="underdog" at={K.underdog} v={0.55} />
      <Fx n="boom" at={K.wins} v={0.5} />
      <Sx n="jackpot" at={K.triple} v={0.5} />
      {[0, 1, 2].map((i) => <Fx key={i} n="gulp" at={K.tragos3 + 4 + i * 16} v={0.45} />)}
      <Sx n="riser" at={K.final} v={0.45} />
      <Fx n="boom" at={K.seis} v={0.6} />
      <Fx n="freeze" at={K.night} v={0.35} />
      <Sx n="fanfare" at={K.more} v={0.4} />
      <Fx n="swoosh2" at={K.cta - 2} v={0.45} />
      <Fx n="thunk" at={END + 20} v={0.4} />
      <Audio src={staticFile('music/party_bed.wav')} volume={duck} name="score" />
      <Audio src={staticFile('vo/u_U6.wav')} volume={1} name="voice-over" />
    </AbsoluteFill>
  );
};
