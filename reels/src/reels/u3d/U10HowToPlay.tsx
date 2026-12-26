// U10 · "How to play: Underdog" (26 Dec 2026).
// Format copy of the 720K-view Picoboom "how to play:" carousel (RANKED_BACKLOG #10, tt_picoboom.app_7680506882070547714):
// a bold black "how to play:" cover with the logo and a swipe arrow → one numbered rule per slide → save-bait.
// Video version (voice-over rule): each slide swipes in on top while a 3D table below acts the rule out.
import React, { useMemo } from 'react';
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import { ThreeCanvas } from '@remotion/three';
import { EndCard, Fx } from '../kit';
import { colors, fonts } from '../../brand/theme';
import TL_U10 from '../uU10_timeline.json';
import { Bubble, CamRig, COL, Coin, Confetti, Cup, Dashes, Flash, Glowy, Halo, L, OneWord, Phone, RealPhone, Stamp, Sx, useSp, V, Vignette, wAt, type Eyes, type Key, type TL, type Who } from './kit3d';

const FIX: Record<string, string> = { 'One,': 'One.', 'Two,': 'Two.', 'Three,': 'Three.', 'Four': 'Four.', '5.': 'Five.', 'Six': 'Six.', 'Seven': 'Seven.', 'OnePhone': 'One phone', 'were': 'or', 'backs,': 'backs', 'round,': 'round?', 'wins,': 'wins?' };
const raw = TL_U10 as TL;
const t: TL = { ...raw, words: raw.words.map((w) => (FIX[w.w] ? { ...w, w: FIX[w.w] } : w)) };
export const U10_ID = 'U10-HowToPlay';
export const U10_TOTAL = t.total;
const v = t.vo;

const R = 3.0;
const ANG: Partial<Record<Who, number>> = { leo: -160, maya: 160, sam: 108, kai: -108, ava: 70, priya: -70 };
const ALL: Who[] = ['leo', 'maya', 'sam', 'kai', 'ava', 'priya'];
const BETTORS: Who[] = ['sam', 'kai', 'ava', 'priya'];
const DOUBTERS: Who[] = ['kai', 'ava', 'priya'];
const seat = (w: Who, r = R) => { const a = ((ANG[w] ?? 0) * Math.PI) / 180; return V(Math.sin(a) * r * 0.62, 0, Math.cos(a) * r); };
const DUEL = { leo: V(-1.0, 0, 1.8), maya: V(1.0, 0, 1.8) };

const K = {
  s1: v.k2, s2: v.k3, bets: wAt(t, 'k3', 'bets'), sips: wAt(t, 'k3', 'sips.'),
  s3: v.k4, underdog: wAt(t, 'k4', 'underdog.'),
  s4: v.k5, triple: wAt(t, 'k5', 'triple'),
  s5: v.k6, drinks: wAt(t, 'k6', 'drinks'),
  s6: v.k7, six: wAt(t, 'k7', 'six.'),
  s7: v.k8, browser: wAt(t, 'k8', 'browser.'),
  save: v.k9, cta: v.k10,
};
const END = K.cta - 2;
const STEPS = [K.s1, K.s2, K.s3, K.s4, K.s5, K.s6, K.s7, K.save];
const SLIDES: [string, string][] = [
  ['1', 'Two friends face off in a challenge'],
  ['2', 'Everyone else bets on who wins (points… or sips)'],
  ['3', '1/3 of the bets or less? UNDERDOG'],
  ['4', 'Underdog wins = ×3 for them + every backer'],
  ['5', 'Everyone who doubted them drinks (or loses the points)'],
  ['6', 'Final round = ×2. That’s ×6'],
  ['7', 'One phone hosts. Friends join: app or browser'],
];
const BG = '#0C0C0F';

const W = V(0, 6.2, 10.2), WT = V(0, 3.6, 0.4);
const camKeys = (): Key[] => [
  [0, W, WT, 46],
  [K.s1 + 10, V(0, 5.0, 9.6), V(0, 3.4, 1.2), 44],
  [K.s2 - 2, V(0, 5.0, 9.6), V(0, 3.4, 1.2), 44],
  [K.s2 + 8, W, WT, 46],
  [K.s4 + 4, W, WT, 46],
  [K.s4 + 14, V(0.9, 4.8, 9.2), V(0.7, 3.4, 1.2), 44],
  [K.s5, V(0.9, 4.8, 9.2), V(0.7, 3.4, 1.2), 44],
  [K.s5 + 8, W, WT, 46],
  [t.total, W, WT, 46],
];

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSp();
  const duelK = L(f, K.s1 + 4, K.s1 + 22, 0, 1, Easing.out(Easing.back(1.4)));
  const isDuel = (w: Who) => w === 'leo' || w === 'maya';
  const pos = (w: Who) => (isDuel(w) ? seat(w).clone().lerp(DUEL[w as 'leo' | 'maya'], duelK) : seat(w));
  const won = f >= K.s4;
  const eyesOf = (w: Who): Eyes => {
    if (won && f < K.s7) {
      if (w === 'maya' || w === 'sam') return 'happy';
      if (w === 'leo') return 'closed';
      if (DOUBTERS.includes(w)) return f >= K.s5 ? 'wide' : 'open';
    }
    if (f >= K.s2 && f < K.s4 && !isDuel(w)) return 'narrow';
    return 'open';
  };
  const handAt = (w: Who) => seat(w, R * 0.74).add(V(0, 1.5, 0));
  const cupAt = (w: Who) => seat(w, R * 0.8).add(V(0, 1.42, 0));
  const facing = (w: Who) => (w === 'leo' ? V(1, 0, 1.8) : V(-1, 0, 1.8));
  return (
    <>
      <CamRig keys={useMemo(camKeys, [])} drift={0.4} shake={(x) => (x >= K.six && x < K.six + 8 ? 0.2 : 0)} />
      <color attach="background" args={[BG]} />
      <ambientLight intensity={0.55} />
      <hemisphereLight args={['#ffffff', '#111118', 0.5]} />
      <spotLight position={[0, 9, 2]} angle={0.6} penumbra={0.6} intensity={60} distance={20} color="#fff3dc" />
      <mesh rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[60, 64]} /><meshStandardMaterial color="#17151c" roughness={1} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0.4]}><circleGeometry args={[4.4, 64]} /><meshStandardMaterial color="#2a2140" roughness={1} /></mesh>
      <mesh position={[0, 1.0, 0]}><cylinderGeometry args={[1.4, 1.4, 0.14, 64]} /><meshStandardMaterial color="#FFC23D" roughness={0.6} /></mesh>
      <mesh position={[0, 0.48, 0]}><cylinderGeometry args={[0.22, 0.35, 0.96, 24]} /><meshStandardMaterial color="#c28f1c" /></mesh>
      {ALL.map((w, i) => {
        const k = sp(-14 + i * 2.6, 10, 160, 0.7);
        const s = seat(w);
        const charP = isDuel(w) && duelK > 0 ? pos(w) : s;
        const hop = isDuel(w) && duelK > 0 && duelK < 1 ? Math.sin(duelK * Math.PI) * 0.8 : 0;
        const winHop = (w === 'maya' || w === 'sam') && f >= K.triple && f < K.s7 ? Math.abs(Math.sin(f / 5 + i)) * 0.3 : 0;
        const standing = isDuel(w) && duelK > 0.5;
        const gold = (w === 'maya' || w === 'sam') && won && f < K.s7 ? L(f, K.triple, K.triple + 8) : 0;
        const dim = w === 'leo' && won && f < K.s7 ? L(f, K.s4, K.s4 + 10) * 0.8 : 0;
        return (
          <group key={w}>
            <mesh position={[s.x, 0.25, s.z]} scale={Math.min(1, k)}><cylinderGeometry args={[0.55, 0.6, 0.5, 24]} /><meshStandardMaterial color="#2b2b38" /></mesh>
            <Glowy who={w} pos={charP.clone()} rotY={standing ? Math.atan2(facing(w).x - charP.x, facing(w).z - charP.z) : Math.atan2(-s.x, -s.z)}
              pop={Math.min(1, k) * (standing ? 1.2 : 1)} hop={hop + winHop} eyes={eyesOf(w)} gaze={[Math.sin(f / 40 + i * 1.3) * 0.5, 0]} seated={!standing} seed={w}
              dim={dim} gold={gold} glow={L(f, -4 + i * 2, 10 + i * 2, 0.45, 1)} />
          </group>
        );
      })}
      {duelK > 0.05 && (['leo', 'maya'] as Who[]).map((w) => (
        <mesh key={w} rotation={[-Math.PI / 2, 0, 0]} position={[DUEL[w as 'leo' | 'maya'].x, 0.02, DUEL[w as 'leo' | 'maya'].z]}><ringGeometry args={[0.55, 0.75, 48]} /><meshBasicMaterial color={w === 'leo' ? colors.pink : colors.cyan} transparent opacity={duelK} /></mesh>
      ))}
      <Bubble text="LEO" bg={colors.pink} fg="#ffffff" pos={DUEL.leo.clone().add(V(0, 0.15, 0.95))} s={sp(K.s1 + 14, 9)} scale={0.8} />
      <Bubble text="MAYA" bg={colors.cyan} fg="#170530" pos={DUEL.maya.clone().add(V(0, 0.15, 0.95))} s={sp(K.s1 + 18, 9)} scale={0.8} />
      {f >= K.s1 + 16 && f < K.s2 && <Bubble text="VS" bg="#FFC23D" fg="#170530" pos={V(0, 2.9, 1.8)} s={sp(K.s1 + 16, 8)} scale={1.0} px={150} tail={false} />}
      {/* step 2: bets */}
      {f >= K.s2 && f < K.s4 + 6 && BETTORS.map((w, i) => <Phone key={w} pos={handAt(w)} rotY={Math.atan2(-seat(w).x, -seat(w).z)} rotX={-0.9} glow={0.85} s={sp(K.s2 + i, 9) * 1.3} />)}
      {f >= K.bets && f < K.s4 && DOUBTERS.map((w, i) => (
        <Dashes key={w} a={handAt(w).add(V(0, 0.3, 0))} b={DUEL.leo.clone().add(V(0, 2.4, 0))} k={L(f, K.bets + i * 3, K.bets + 14 + i * 3)} color="#FFC23D" n={14} arc={0.9} />
      ))}
      {f >= K.bets + 8 && f < K.s6 && <Dashes a={handAt('sam').add(V(0, 0.3, 0))} b={DUEL.maya.clone().add(V(0, 2.4, 0))} k={L(f, K.bets + 8, K.bets + 22)} color="#B58CFF" n={14} arc={0.9} r={0.06} pulse={1} />}
      {f >= K.sips - 2 && f < K.s7 && BETTORS.map((w, i) => {
        const drinking = DOUBTERS.includes(w) && f >= K.drinks && f < K.s6;
        const cyc = (f - K.drinks - i * 3) / 16;
        const tilt = drinking && cyc > 0 && cyc < 3 ? Math.sin((cyc % 1) * Math.PI) : 0;
        return <Cup key={w} pos={cupAt(w).add(V(0, tilt * 0.3, 0))} tilt={-tilt} s={sp(K.sips - 2 + i, 9) * 1.1} />;
      })}
      {f >= K.sips && f < K.s3 && BETTORS.map((w, i) => <Coin key={w} color={COL[w]} pos={seat(w).add(V(0, 3.0, 0))} spin={f / 6 + i} s={sp(K.sips + i, 9)} />)}
      {/* step 3: the underdog */}
      {f >= K.s3 + 10 && f < K.s4 && <Bubble text="25%" bg={colors.cyan} fg="#170530" pos={DUEL.maya.clone().add(V(0, 3.2, 0))} s={sp(K.s3 + 10, 8)} scale={0.9} px={120} />}
      {f >= K.s3 + 10 && f < K.s4 && <Bubble text="75%" bg={colors.pink} fg="#ffffff" pos={DUEL.leo.clone().add(V(0, 3.2, 0))} s={sp(K.s3 + 10, 8)} scale={0.9} px={120} />}
      {/* step 4: ×3 */}
      {won && f < K.s6 && <Halo pos={DUEL.maya.clone().add(V(0, 2.3, -0.4))} color="#FFC23D" size={4.2 * sp(K.s4, 10)} o={0.7} />}
      {f >= K.triple && f < K.s6 && (['maya', 'sam'] as Who[]).map((w, i) => <Bubble key={w} text="×3" bg="#FFC23D" fg="#170530" pos={(w === 'maya' ? DUEL.maya.clone() : seat('sam')).add(V(0, 3.4, 0))} s={sp(K.triple + i * 4, 8)} scale={1.05} px={170} />)}
      <Confetti at={K.triple} until={K.s5 + 30} top={6} spread={5} center={V(1.0, 0, 1.6)} />
      {f >= K.drinks && f < K.s6 && DOUBTERS.map((w, i) => <Bubble key={w} text="DRINK" bg="#ffffff" fg="#170530" pos={seat(w).add(V(0, 3.2, 0))} s={sp(K.drinks + i * 2, 9)} scale={0.8} px={110} />)}
      {f >= K.six && f < K.s7 && (['maya', 'sam'] as Who[]).map((w, i) => <Bubble key={w} text="×6" bg="#FFC23D" fg="#170530" pos={(w === 'maya' ? DUEL.maya.clone() : seat('sam')).add(V(0, 3.4, 0))} s={sp(K.six + i * 4, 8)} scale={1.1} px={170} />)}
    </>
  );
};

/** The carousel slide on top: black card, big number, one rule. Swipes left on every step. */
const Slides: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f >= END) return null;
  let idx = -1;
  STEPS.forEach((s, i) => { if (f >= s) idx = i; });
  const at = idx < 0 ? 0 : STEPS[idx];
  const sw = spring({ frame: f - at, fps, config: { damping: 16, stiffness: 170, mass: 0.7 } });
  const x = interpolate(sw, [0, 1], [1080, 0]);
  const prevX = interpolate(sw, [0, 1], [0, -1080]);
  const card = (i: number) => {
    const box: React.CSSProperties = { position: 'absolute', left: 70, top: 210, width: 940, height: 500, borderRadius: 44, background: '#000', border: '6px solid #2c2c36', boxShadow: '0 18px 0 rgba(0,0,0,0.5)' };
    if (i < 0) {
      return (
        <div style={box}>
          <div style={{ position: 'absolute', left: 60, top: 50, fontFamily: fonts.display, fontWeight: 800, fontSize: 96, color: '#fff' }}>how to play:</div>
          <Img src={staticFile('brand/logo.png')} style={{ position: 'absolute', left: 300, top: 170, width: 340, transform: `rotate(${Math.sin(f / 14) * 3}deg)` }} />
          <div style={{ position: 'absolute', right: 60, bottom: 46, fontFamily: fonts.display, fontWeight: 800, fontSize: 90, color: '#fff', transform: `translateX(${Math.sin(f / 6) * 10}px)` }}>→</div>
        </div>
      );
    }
    if (i === 7) {
      return (
        <div style={box}>
          <div style={{ position: 'absolute', left: 50, top: 34, fontFamily: fonts.display, fontWeight: 800, fontSize: 58, color: '#FFC23D' }}>🔖 save this</div>
          {SLIDES.map(([n, s], j) => (
            <div key={n} style={{ position: 'absolute', left: 50, top: 118 + j * 50, fontFamily: fonts.body, fontWeight: 800, fontSize: 34, color: '#fff', opacity: L(f, at + 4 + j * 2, at + 8 + j * 2), whiteSpace: 'nowrap' }}>
              <span style={{ color: '#FFC23D' }}>{n}.</span> {s.length > 44 ? s.slice(0, 42) + '…' : s}
            </div>
          ))}
        </div>
      );
    }
    const [n, s] = SLIDES[i];
    return (
      <div style={box}>
        <div style={{ position: 'absolute', left: 50, top: 40, fontFamily: fonts.body, fontWeight: 800, fontSize: 40, color: '#8f8aa3', letterSpacing: '0.08em' }}>HOW TO PLAY · {n}/7</div>
        <div style={{ position: 'absolute', left: 50, top: 118, width: 150, height: 150, borderRadius: 75, background: '#FFC23D', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: 100, color: colors.ink }}>{n}</div>
        <div style={{ position: 'absolute', left: 230, top: 110, width: 670, fontFamily: fonts.display, fontWeight: 800, fontSize: s.length > 34 ? 60 : 70, lineHeight: 1.08, color: '#fff' }}>{s}</div>
        <div style={{ position: 'absolute', right: 50, bottom: 36, fontFamily: fonts.display, fontWeight: 800, fontSize: 60, color: '#55516a' }}>→</div>
      </div>
    );
  };
  return (
    <>
      {idx >= 0 && f - at < 20 && <div style={{ position: 'absolute', inset: 0, transform: `translateX(${prevX}px)` }}>{card(idx - 1)}</div>}
      <div style={{ position: 'absolute', inset: 0, transform: `translateX(${idx < 0 ? 0 : x}px)` }}>{card(idx)}</div>
      {/* carousel dots */}
      <div style={{ position: 'absolute', top: 734, left: 0, width: 1080, display: 'flex', justifyContent: 'center', gap: 14 }}>
        {Array.from({ length: 9 }, (_, i) => <div key={i} style={{ width: i === idx + 1 ? 34 : 14, height: 14, borderRadius: 7, background: i === idx + 1 ? '#fff' : '#4a4658' }} />)}
      </div>
    </>
  );
};

export const U10HowToPlay: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const subY = (_x: number) => 1420;
  const duck = (x: number) => (x >= END + 8 ? 0.18 : t.words.some((w) => x >= w.s - 4 && x <= w.e + 6) ? 0.05 : 0.09);
  return (
    <AbsoluteFill style={{ background: BG }}>
      {f < END + 20 && (
        <ThreeCanvas width={width} height={height} camera={{ fov: 46, position: [0, 6.2, 10.2], near: 0.1, far: 80 }} gl={{ antialias: true }}>
          <Scene />
        </ThreeCanvas>
      )}
      <Vignette o={0.45} />
      <Slides />
      <RealPhone screen="f1_bet-on-your-friends" from={K.s7 + 4} to={K.save} y={800} k={0.62} tilt={-4} />
      <Stamp from={K.underdog} to={K.s4 + 2} text="🐶 UNDERDOG" y={830} size={80} rot={-6} edge="#000" />
      <Flash at={K.underdog} len={6} max={0.4} color="#FFC23D" />
      <Stamp from={K.six} to={K.s7} text="×6!" y={840} size={150} rot={-6} pad="6px 50px" />
      <Flash at={K.six} len={8} max={0.5} color="#ffffff" />
      <OneWord t={t} y={subY} until={END} size={76} gold={['bet', 'sips.', 'underdog.', 'triple', 'drinks', 'six.', 'browser.', 'Save']} />
      <EndCard at={END} question="Who's the underdog in your group? 🐶" seed="u10-end" glow="#3a2a6a" audience="dual" qpx={64} />
      <Stamp from={END + 20} to={t.total + 1} text="FREE" y={600} x={880} size={64} rot={14} pad="8px 26px" />

      {ALL.map((_, i) => <Sx key={i} n="pop" at={2 + i * 2.6} v={0.22} />)}
      {STEPS.map((s, i) => <Fx key={i} n="swoosh2" at={s - 2} v={0.4} />)}
      <Fx n="thunk" at={K.s1 + 16} v={0.45} />
      <Sx n="coin" at={K.bets} v={0.4} />
      {[0, 1, 2].map((i) => <Fx key={i} n="tick2" at={K.bets + i * 3} v={0.3} />)}
      <Sx n="ding" at={K.bets + 10} v={0.4} />
      <Sx n="underdog" at={K.underdog} v={0.55} />
      <Fx n="boom" at={K.s4} v={0.45} />
      <Sx n="jackpot" at={K.triple} v={0.5} />
      {[0, 1, 2].map((i) => <Fx key={i} n="gulp" at={K.drinks + 4 + i * 16} v={0.45} />)}
      <Sx n="riser" at={K.s6} v={0.4} />
      <Fx n="boom" at={K.six} v={0.6} />
      <Sx n="ding" at={K.save + 4} v={0.4} />
      <Sx n="fanfare" at={END + 6} v={0.3} />
      <Fx n="thunk" at={END + 20} v={0.4} />
      <Audio src={staticFile('music/party_bed.wav')} volume={duck} name="score" />
      <Audio src={staticFile('vo/u_U10.wav')} volume={1} name="voice-over" />
    </AbsoluteFill>
  );
};
