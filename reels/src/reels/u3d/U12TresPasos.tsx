// U12 · "¿Cómo se juega Underdog? Solo tres pasos" (26 Dec 2026) · español latino (es-419).
// Format copy of the 453K-view PadConsole Spanish tutorial (RANKED_BACKLOG #13, tt_padconsole.es_7706487569076260116):
// "¿Cómo se usa…? Solo tres pasos." → stepper PASO 1·2·3 (open the game, friends join, play) → 3-step recap end card
// (save-bait). Ours in 3D, with a 5-second fun payoff (the underdog reveal) inside step 3. Never "sin app": friends join
// with the app or from the browser.
import React, { useMemo } from 'react';
import { AbsoluteFill, Easing, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import { ThreeCanvas } from '@remotion/three';
import { EndCard, Fx } from '../kit';
import { colors, fonts } from '../../brand/theme';
import TL_U12 from '../uU12_timeline.json';
import { BetBar, Bubble, CamRig, Card, Confetti, Cup, Dashes, Flash, Glowy, Halo, L, OneWord, Phone, Stamp, Sx, useSp, V, Vignette, wAt, type Eyes, type Key, type TL, type Who } from './kit3d';

const FIX: Record<string, string> = { '1.': 'uno.', '2.': 'dos.', '3.': 'tres.', '10': 'diez', 'partida': 'partida.', 'Únanse': 'Únanse.' };
const raw = TL_U12 as TL;
const t: TL = { ...raw, words: raw.words.map((w, i, a) => (FIX[w.w] && !(w.w === 'partida' && a[i + 1]?.w !== 'Únanse') ? { ...w, w: FIX[w.w] } : w)) };
export const U12_ID = 'U12-TresPasos-LA';
export const U12_TOTAL = t.total;
const v = t.vo;

const R = 3.1;
const ALL: Who[] = ['zoe', 'leo', 'maya', 'sam', 'ava', 'kai', 'priya'];
const NAME: Partial<Record<Who, string>> = { zoe: 'SOFÍA', leo: 'HUGO', maya: 'CARLA', sam: 'PABLO' };
const ANG: Partial<Record<Who, number>> = { zoe: 180, leo: -140, maya: 140, sam: 100, ava: -100, kai: 62, priya: -62 };
const BETTORS: Who[] = ['zoe', 'sam', 'ava', 'kai', 'priya'];
const DOUBTERS: Who[] = ['zoe', 'ava', 'kai', 'priya'];
const seat = (w: Who, r = R) => { const a = ((ANG[w] ?? 0) * Math.PI) / 180; return V(Math.sin(a) * r * 0.66, 0, Math.cos(a) * r); };
const DUEL = { leo: V(-1.0, 0, 1.7), maya: V(1.0, 0, 1.7) };

const K = {
  amigos: wAt(t, 'n1', 'apuestas'), tres: wAt(t, 'n1', 'tres'),
  p1: v.n2, crea: wAt(t, 'n2', 'crea'), codigo: wAt(t, 'n2', 'código.'),
  p2: v.n3, unen: wAt(t, 'n3', 'unen'), nav: wAt(t, 'n3', 'navegador'), diez: wAt(t, 'n3', '10'),
  p3: v.n4, reto: wAt(t, 'n4', 'reto.'), apuestan: wAt(t, 'n4', 'apuestan'), tragos: wAt(t, 'n4', 'tragos.'),
  tercio: v.n5, underdog: wAt(t, 'n5', 'underdog.'),
  ganas: v.n6, triple: wAt(t, 'n6', 'triple'), beben: v.n7, drink: wAt(t, 'n7', 'beben.'),
  recap: v.n8, unanse: wAt(t, 'n8', 'Únanse'), apuesten: wAt(t, 'n8', 'Apuesten.'), cta: v.n9,
};
const END = K.cta - 2;
const joinAt = (w: Who) => (w === 'zoe' ? -10 : K.unen - 6 + BETTORS.concat(['leo', 'maya']).filter((x) => x !== 'zoe').indexOf(w) * 7);
const BG = '#1B1036';

const W = V(0, 6.0, 9.6), WT = V(0, 3.2, 0.2);
const camKeys = (): Key[] => [
  [0, W, WT, 46],
  [K.p1 - 4, W, WT, 46],
  [K.p1 + 6, V(0.3, 4.0, 3.2), V(0.2, 2.0, -1.8), 42], // the host's phone
  [K.p2 - 2, V(0.3, 4.0, 3.2), V(0.2, 2.0, -1.8), 42],
  [K.p2 + 8, W, WT, 46],
  [K.reto, V(0, 4.6, 8.4), V(0, 2.8, 0.8), 44],
  [K.apuestan - 2, V(0, 4.6, 8.4), V(0, 2.8, 0.8), 44],
  [K.apuestan + 8, W, WT, 46],
  [K.ganas + 4, W, WT, 46],
  [K.ganas + 14, V(0.9, 4.4, 8.0), V(0.8, 2.8, 1.0), 44],
  [K.beben, V(0.9, 4.4, 8.0), V(0.8, 2.8, 1.0), 44],
  [K.beben + 8, W, WT, 46],
  [t.total, W, WT, 46],
];

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSp();
  const duelK = L(f, K.p3 + 14, K.p3 + 30, 0, 1, Easing.out(Easing.back(1.4)));
  const isDuel = (w: Who) => w === 'leo' || w === 'maya';
  const won = f >= K.ganas && f < K.recap;
  const eyesOf = (w: Who): Eyes => {
    if (won) {
      if (w === 'maya' || w === 'sam') return 'happy';
      if (w === 'leo') return 'closed';
      if (DOUBTERS.includes(w)) return f >= K.beben ? 'wide' : 'open';
    }
    if (f >= K.recap) return 'happy';
    if (f >= K.apuestan && f < K.ganas && !isDuel(w)) return 'narrow';
    return 'open';
  };
  const handAt = (w: Who) => seat(w, R * 0.74).add(V(0, 1.5, 0));
  const cupAt = (w: Who) => seat(w, R * 0.8).add(V(0, 1.42, 0));
  const facing = (w: Who) => (w === 'leo' ? V(1, 0, 1.7) : V(-1, 0, 1.7));
  return (
    <>
      <CamRig keys={useMemo(camKeys, [])} drift={0.4} shake={(x) => (x >= K.ganas && x < K.ganas + 8 ? 0.15 : 0)} />
      <color attach="background" args={[BG]} />
      <ambientLight intensity={0.6} />
      <hemisphereLight args={['#d9ccff', '#120826', 0.5]} />
      <spotLight position={[0, 9, 2]} angle={0.7} penumbra={0.6} intensity={55} distance={20} color="#fff3dc" />
      <mesh rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[60, 64]} /><meshStandardMaterial color="#241548" roughness={1} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}><circleGeometry args={[4.2, 64]} /><meshStandardMaterial color="#34206a" roughness={1} /></mesh>
      <mesh position={[0, 1.0, 0]}><cylinderGeometry args={[1.25, 1.25, 0.14, 64]} /><meshStandardMaterial color="#4EE6FF" roughness={0.5} /></mesh>
      <mesh position={[0, 0.48, 0]}><cylinderGeometry args={[0.22, 0.35, 0.96, 24]} /><meshStandardMaterial color="#2a8fa3" /></mesh>
      {ALL.map((w, i) => {
        const k = sp(-14 + i * 2.6, 10, 160, 0.7);
        const s = seat(w);
        const charP = isDuel(w) && duelK > 0 ? s.clone().lerp(DUEL[w as 'leo' | 'maya'], duelK) : s;
        const hop = isDuel(w) && duelK > 0 && duelK < 1 ? Math.sin(duelK * Math.PI) * 0.8 : 0;
        const winHop = (w === 'maya' || w === 'sam') && f >= K.triple && f < K.recap ? Math.abs(Math.sin(f / 5 + i)) * 0.3 : 0;
        const party = f >= K.apuesten ? Math.abs(Math.sin(f / 6 + i)) * 0.25 : 0;
        const standing = isDuel(w) && duelK > 0.5;
        const gold = (w === 'maya' || w === 'sam') && won ? L(f, K.triple, K.triple + 8) : 0;
        const dim = w === 'leo' && won ? L(f, K.ganas, K.ganas + 10) * 0.8 : 0;
        return (
          <group key={w}>
            <mesh position={[s.x, 0.25, s.z]} scale={Math.min(1, sp(-14 + i * 2, 10, 160, 0.7))}><cylinderGeometry args={[0.55, 0.6, 0.5, 24]} /><meshStandardMaterial color="#2c1d55" /></mesh>
            <Glowy who={w} pos={charP.clone()} rotY={standing ? Math.atan2(facing(w).x - charP.x, facing(w).z - charP.z) : Math.atan2(-s.x, -s.z)}
              pop={Math.min(1, k) * (standing ? 1.2 : 1)} hop={hop + winHop + party} eyes={eyesOf(w)} gaze={[Math.sin(f / 40 + i * 1.3) * 0.5, 0]} seated={!standing} seed={w}
              dim={dim} gold={gold} glow={0.9} />
          </group>
        );
      })}
      {f >= K.amigos && f < K.p1 && ALL.map((w, i) => <Phone key={w} pos={handAt(w)} rotY={Math.atan2(-seat(w).x, -seat(w).z)} rotX={-0.9} glow={0.9} s={sp(K.amigos + i, 9) * 1.3} screen="#FFC23D" />)}
      {f >= K.amigos + 4 && f < K.p1 && ALL.map((w, i) => { const o = ALL[(i + 3) % ALL.length]; return <Dashes key={w} a={handAt(w).add(V(0, 0.3, 0))} b={seat(o).add(V(0, 2.3, 0))} k={L(f, K.amigos + 4 + i * 2, K.amigos + 18 + i * 2) * L(f, K.p1 - 8, K.p1, 1, 0)} color="#FFC23D" n={12} arc={0.8} />; })}
      {/* paso 1: the host's phone */}
      {f >= K.crea - 6 && f < K.p3 && <Phone pos={handAt('zoe').add(V(0.45, -0.15, 0.5))} rotY={0} rotX={-0.6} glow={1} s={sp(K.crea - 6, 9) * 1.35} screen="#FFC23D" />}
      {/* paso 2: friends join, each with a phone */}
      {f >= K.unen - 6 && f < K.p3 + 10 && ALL.filter((w) => w !== 'zoe').map((w) => <Phone key={w} pos={handAt(w)} rotY={Math.atan2(-seat(w).x, -seat(w).z)} rotX={-0.9} glow={0.9} s={sp(joinAt(w) + 4, 9) * 1.3} screen="#4EE6FF" />)}
      {f >= K.unen - 6 && f < K.p3 && ALL.filter((w) => w !== 'zoe').map((w) => <Bubble key={w} text="+1" bg="#7BD88F" fg="#0f3a1a" pos={seat(w).add(V(0, 2.9, 0))} s={sp(joinAt(w) + 4, 8) * L(f, joinAt(w) + 30, joinAt(w) + 38, 1, 0)} scale={0.7} px={100} />)}
      {/* paso 3: duel + bets */}
      {duelK > 0.05 && f < K.recap && (['leo', 'maya'] as Who[]).map((w) => (
        <mesh key={w} rotation={[-Math.PI / 2, 0, 0]} position={[DUEL[w as 'leo' | 'maya'].x, 0.02, DUEL[w as 'leo' | 'maya'].z]}><ringGeometry args={[0.55, 0.75, 48]} /><meshBasicMaterial color={w === 'leo' ? colors.pink : colors.cyan} transparent opacity={duelK} /></mesh>
      ))}
      {f < K.recap && (['leo', 'maya'] as Who[]).map((w, i) => <Bubble key={w} text={NAME[w]!} bg={w === 'leo' ? colors.pink : colors.cyan} fg={w === 'leo' ? '#fff' : '#170530'} pos={DUEL[w as 'leo' | 'maya'].clone().add(V(0, 0.15, 0.95))} s={sp(K.p3 + 24 + i * 4, 9)} scale={0.8} />)}
      {f >= K.apuestan && f < K.ganas + 6 && BETTORS.map((w, i) => <Phone key={w} pos={handAt(w)} rotY={Math.atan2(-seat(w).x, -seat(w).z)} rotX={-0.9} glow={0.85} s={sp(K.apuestan + i, 9) * 1.3} />)}
      {f >= K.tercio && f < K.recap && DOUBTERS.map((w, i) => (
        <Dashes key={w} a={handAt(w).add(V(0, 0.3, 0))} b={DUEL.leo.clone().add(V(0, 2.4, 0))} k={L(f, K.tercio + i * 3, K.tercio + 14 + i * 3) * L(f, K.ganas, K.ganas + 8, 1, 0)} color="#FFC23D" n={14} arc={0.9} />
      ))}
      {f >= K.tercio + 10 && f < K.recap && <Dashes a={handAt('sam').add(V(0, 0.3, 0))} b={DUEL.maya.clone().add(V(0, 2.4, 0))} k={L(f, K.tercio + 10, K.tercio + 24)} color="#B58CFF" n={14} arc={0.9} r={0.06} pulse={1} />}
      {f >= K.tragos - 4 && f < K.recap && BETTORS.map((w, i) => {
        const drinking = DOUBTERS.includes(w) && f >= K.drink && f < K.recap;
        const cyc = (f - K.drink - i * 3) / 16;
        const tilt = drinking && cyc > 0 && cyc < 3 ? Math.sin((cyc % 1) * Math.PI) : 0;
        return <Cup key={w} pos={cupAt(w).add(V(0, tilt * 0.3, 0))} tilt={-tilt} s={sp(K.tragos - 4 + i, 9) * 1.1} />;
      })}
      {won && <Halo pos={DUEL.maya.clone().add(V(0, 2.3, -0.4))} color="#FFC23D" size={4.2 * sp(K.ganas, 10)} o={0.75} />}
      {f >= K.triple && f < K.recap && (['maya', 'sam'] as Who[]).map((w, i) => <Bubble key={w} text="×3" bg="#FFC23D" fg="#170530" pos={(w === 'maya' ? DUEL.maya.clone() : seat('sam')).add(V(0, 3.4, 0))} s={sp(K.triple + i * 4, 8)} scale={1.05} px={170} />)}
      <Confetti at={K.triple} until={K.beben + 40} top={6} spread={5} center={V(1.0, 0, 1.0)} />
      {f >= K.drink && f < K.recap && DOUBTERS.map((w, i) => <Bubble key={w} text="🥤" bg="transparent" pos={seat(w).add(V(0.4, 3.0, 0))} s={sp(K.drink + i * 2, 9)} scale={1.0} px={140} tail={false} w={256} />)}
      <Confetti at={K.apuesten} until={END + 10} top={6} spread={6} center={V(0, 0, 0)} />
    </>
  );
};

/** The original's stepper bar: PASO 1 · 2 · 3, the active step lit. */
const Stepper: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < K.p1 - 4 || f >= K.recap) return null;
  const act = f >= K.p3 ? 2 : f >= K.p2 ? 1 : 0;
  const s = spring({ frame: f - (K.p1 - 4), fps, config: { damping: 14, stiffness: 160 } });
  const labels = ['Crea la partida', 'Únanse', 'Apuesten'];
  return (
    <div style={{ position: 'absolute', top: 230, left: 60, width: 960, display: 'flex', gap: 18, transform: `translateY(${interpolate(s, [0, 1], [-260, 0])}px)` }}>
      {labels.map((l, i) => {
        const on = i === act, done = i < act;
        return (
          <div key={l} style={{ flex: 1, borderRadius: 30, padding: '16px 10px', textAlign: 'center', background: on ? '#FFC23D' : done ? '#3a2a6a' : '#241548', border: `5px solid ${on ? '#fff3c4' : '#4a3a7a'}`, transform: `scale(${on ? 1.06 : 1})`, boxShadow: on ? '0 10px 0 #a3700c' : '0 8px 0 #0e0620' }}>
            <div style={{ fontFamily: fonts.body, fontWeight: 900, fontSize: 30, color: on ? colors.ink : '#b9a9ec', letterSpacing: '0.08em' }}>{done ? '✓ ' : ''}PASO {i + 1}</div>
            <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 38, color: on ? colors.ink : '#fff', marginTop: 4 }}>{l}</div>
          </div>
        );
      })}
    </div>
  );
};

/** n8: the original's 3-step recap card (save-bait). */
const Recap: React.FC = () => {
  const f = useCurrentFrame();
  if (f < K.recap || f >= END + 4) return null;
  const rows: [number, string, string][] = [[K.recap, '1', '📱 Crea la partida'], [K.unanse, '2', '🌐 Únanse: app o navegador'], [K.apuesten, '3', '🐶 Apuesten por sus amigos']];
  return (
    <div style={{ position: 'absolute', left: 70, top: 260, width: 940, borderRadius: 44, background: 'rgba(14,6,34,0.92)', border: '6px solid #FFC23D', padding: '34px 40px', boxShadow: '0 18px 0 rgba(0,0,0,0.4)' }}>
      <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 52, color: '#FFC23D', marginBottom: 18 }}>🔖 Guárdalo para tu próxima juntada</div>
      {rows.map(([at, n, s]) => (
        <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 22, margin: '14px 0', opacity: L(f, at - 2, at + 4), transform: `translateX(${L(f, at - 2, at + 6, 60, 0)}px)` }}>
          <div style={{ width: 86, height: 86, borderRadius: 43, background: '#FFC23D', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: 56, color: colors.ink }}>{n}</div>
          <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 50, color: '#fff' }}>{s}</div>
        </div>
      ))}
    </div>
  );
};

export const U12TresPasos: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const subY = (_x: number) => 1440;
  const duck = (x: number) => (x >= END + 8 ? 0.18 : t.words.some((w) => x >= w.s - 4 && x <= w.e + 6) ? 0.05 : 0.09);
  return (
    <AbsoluteFill style={{ background: BG }}>
      {f < END + 20 && (
        <ThreeCanvas width={width} height={height} camera={{ fov: 46, position: [0, 6.0, 9.6], near: 0.1, far: 80 }} gl={{ antialias: true }}>
          <Scene />
        </ThreeCanvas>
      )}
      <Vignette o={0.45} />
      {/* hook: the question + the stakes from second 1 */}
      <Stamp from={4} to={K.p1 - 2} text="¿Cómo se juega?" bg="#ffffff" fg={colors.ink} y={330} size={84} rot={-3} glow="rgba(255,255,255,0.35)" edge="#9d93b5" />
      <Stamp from={K.amigos} to={K.p1 - 2} text="🎲 Apuesta por tus amigos" bg="#FFC23D" fg={colors.ink} y={480} size={60} rot={2} edge="#a3700c" />
      <Stamp from={K.amigos + 16} to={K.p1 - 2} text="por puntos o tragos 🥤 · 18+" bg="#4EE6FF" fg={colors.ink} y={600} size={46} rot={-2} edge="#0d5d6b" />
      <Stamp from={K.tres} to={K.p1 - 2} text="SOLO 3 PASOS" bg={colors.ink} fg="#FFC23D" y={760} size={70} rot={-4} edge="#000" />
      <Stepper />
      <Stamp from={K.codigo - 2} to={K.p2} text="CÓDIGO: QMTL" bg="#ffffff" fg={colors.ink} y={560} size={70} rot={-3} edge="#9d93b5" />
      <Stamp from={K.nav - 4} to={K.p3} text="📱 app  ·  🌐 navegador" bg="#4EE6FF" fg={colors.ink} y={500} size={58} rot={2} edge="#0d5d6b" />
      <Stamp from={K.diez} to={K.p3} text="👥 hasta 10" bg="#7BD88F" fg="#0f3a1a" y={630} size={62} rot={-3} edge="#2d7a3e" />
      <Card from={K.reto - 4} to={K.tercio} tag="💪 FÍSICO" text="Guerra de pulgares: ¡al mejor de 3!" bg="linear-gradient(160deg,#3da9ff,#2a6bff)" edge="#0d2d6b" y={430} size={62} w={820} tilt={-3} outDir={-1} />
      <BetBar from={K.tercio + 2} to={K.ganas + 4} y={460} a={['HUGO', 80]} b={['CARLA', 20]} tag="≤ 33%" tagAt={K.tercio + 30} />
      <Stamp from={K.underdog} to={K.ganas + 2} text="🐶 UNDERDOG" y={640} size={96} rot={-6} />
      <Flash at={K.underdog} len={6} max={0.45} color="#FFC23D" />
      <Stamp from={K.triple} to={K.beben} text="¡×3 PARA CARLA Y PABLO!" bg="#FFC23D" fg={colors.ink} y={500} size={60} rot={-3} />
      <Stamp from={K.beben} to={K.recap} text="LOS QUE DUDARON… BEBEN 🥤" bg="#ffffff" fg={colors.ink} y={500} size={56} rot={2} edge="#9d93b5" />
      <Recap />
      <OneWord t={t} y={subY} until={END} size={76} gold={['apuestas', 'código.', 'navegador', 'tragos.', 'underdog.', 'triple', 'beben.']} />
      <EndCard at={END} question="¿Quién sería el underdog de tu grupo? 🐶" seed="u12-end" glow="#3a2a6a" lang="la" audience="dual" qpx={60} />
      <Stamp from={END + 20} to={t.total + 1} text="GRATIS" y={600} x={860} size={60} rot={14} pad="8px 26px" />

      <Sx n="pop" at={4} v={0.3} />
      <Sx n="coin" at={K.amigos} v={0.4} />
      <Fx n="thunk" at={K.tres} v={0.5} />
      {[K.p1, K.p2, K.p3].map((s, i) => <Fx key={i} n="swoosh2" at={s - 2} v={0.45} />)}
      <Sx n="ding" at={K.codigo} v={0.45} />
      {ALL.filter((w) => w !== 'zoe').map((w) => <Sx key={w} n="pop" at={joinAt(w) + 4} v={0.3} />)}
      <Fx n="thunk" at={K.reto - 4} v={0.5} />
      {[0, 1, 2, 3, 4].map((i) => <Sx key={i} n="tick" at={K.apuestan + i} v={0.18} />)}
      {[0, 1, 2, 3].map((i) => <Fx key={i} n="tick2" at={K.tercio + i * 3} v={0.3} />)}
      <Sx n="underdog" at={K.underdog} v={0.55} />
      <Fx n="boom" at={K.ganas} v={0.45} />
      <Sx n="jackpot" at={K.triple} v={0.5} />
      {[0, 1, 2].map((i) => <Fx key={i} n="gulp" at={K.drink + 2 + i * 14} v={0.45} />)}
      {[K.recap, K.unanse, K.apuesten].map((s, i) => <Sx key={i} n="ding" at={s} v={0.35} />)}
      <Sx n="fanfare" at={END + 6} v={0.3} />
      <Fx n="thunk" at={END + 20} v={0.4} />
      <Audio src={staticFile('music/party_bed.wav')} volume={duck} name="score" />
      <Audio src={staticFile('vo/u_U12.wav')} volume={1} name="voice-over" />
    </AbsoluteFill>
  );
};
