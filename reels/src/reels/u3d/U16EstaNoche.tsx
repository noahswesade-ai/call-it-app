// U16 · "¡Esta noche la banda viene a mi casa!" (27 Dec 2026, es-419).
// Format copy of the 75.6K-view Spanish host-POV night tour (RANKED_BACKLOG #18, ig_padconsole.es_Dgc7LcBuoIQ):
// excited "¡Oh!" + host line over a purple room with an orange sofa → everyone joins on their phones →
// a colour-blocked tour, one funny consequence per moment → "luego bajan las luces" → CONFIANZA cracks →
// "el mismo sofá, las mismas risas" → tag-a-friend CTA. Ours: a tour of the moments of one Underdog night.
import React, { useMemo } from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import { ThreeCanvas } from '@remotion/three';
import { EndCard, Fx } from '../kit';
import { colors, fonts } from '../../brand/theme';
import TL_U16 from '../uU16_timeline.json';
import { Armchair, BetBar, Bubble, CamRig, Card, Confetti, Crack, Cup, Dashes, Flash, Glowy, Halo, L, OneWord, Phone, Stamp, Sx, useSp, V, Vignette, wAt, type Eyes, type Key, type TL, type Who } from './kit3d';

const FIX: Record<string, string> = { O: '¡Oh!', pulso: 'Pulso:', 'tres.': '¡tres!', triple: '¡triple', 'Underdog,': 'Underdog.', 'reto,': 'reto.', 'enfrentan,': 'enfrentan.' };
const raw = TL_U16 as TL;
const t: TL = { ...raw, words: raw.words.map((w) => (FIX[w.w] ? { ...w, w: FIX[w.w] } : w)) };
export const U16_ID = 'U16-EstaNoche-LA';
export const U16_TOTAL = t.total;
const v = t.vo;

const K = {
  oh: v.r1, casa: wAt(t, 'r1', 'casa'), apostar: wAt(t, 'r1', 'apostar'),
  tragos: v.r2,
  abro: v.r3, unen: wAt(t, 'r3', 'unen'), listo: wAt(t, 'r3', 'listo.'),
  reto: v.r4, pulso: wAt(t, 'r4', 'pulso'),
  apuestas: v.r5, secreto: wAt(t, 'r5', 'secreto.'),
  tercio: v.r6, underdog: wAt(t, 'r6', 'underdog.'),
  ganas: v.r7, triple: wAt(t, 'r7', 'triple'), beben: wAt(t, 'r7', 'beben.'),
  luces: v.r8, doble: wAt(t, 'r8', 'doble.'),
  amigo: v.r9, confianza: wAt(t, 'r9', 'confianza'),
  sofa: v.r10,
  cta: v.r11,
};
const END = K.cta - 2;

// colour blocks, one per moment (their device)
const BLOCKS: [number, string][] = [
  [0, '#442680'], [K.reto, '#1fb5cf'], [K.apuestas, '#0d1b4a'], [K.ganas, '#F98636'],
  [K.luces, '#2a0a1e'], [K.amigo, '#0b0b10'], [K.sofa, '#442680'],
];
const bgAt = (f: number) => [...BLOCKS].reverse().find(([at]) => f >= at)![1];

const SOFA: Who[] = ['kai', 'leo', 'ava', 'maya', 'sam', 'priya'];
const sofaX = (w: Who) => -2.0 + SOFA.indexOf(w) * 0.8;
const seatOf = (w: Who) => V(sofaX(w), 0, 0);
const DUEL = { leo: V(-0.75, 0, 2.0), maya: V(0.75, 0, 2.0) };
const DOUBTERS: Who[] = ['kai', 'ava', 'sam'];
const NAME: Partial<Record<Who, string>> = { leo: 'HUGO', maya: 'CARLA' };

const WIDE = { p: V(0, 2.9, 9.0), t: V(0, 1.7, 0.2) };
const CLOSE = { p: V(0, 2.5, 6.6), t: V(0, 1.9, 1.6) };
const camKeys = (): Key[] => [
  [0, V(0, 2.7, 8.2), WIDE.t, 48],
  [K.abro, WIDE.p, WIDE.t, 50],
  [K.reto + 6, CLOSE.p, CLOSE.t, 46],
  [K.apuestas - 2, CLOSE.p, CLOSE.t, 46],
  [K.apuestas + 8, WIDE.p, WIDE.t, 50],
  [K.ganas + 4, CLOSE.p, CLOSE.t, 46],
  [K.luces - 2, CLOSE.p, CLOSE.t, 46],
  [K.luces + 14, V(0.6, 2.4, 5.6), V(0.75, 2.0, 1.8), 42],
  [K.amigo - 2, V(0.6, 2.4, 5.6), V(0.75, 2.0, 1.8), 42],
  [K.amigo + 6, V(0, 2.3, 5.4), V(0, 2.0, 1.4), 42],
  [K.sofa - 2, V(0, 2.3, 5.4), V(0, 2.0, 1.4), 42],
  [K.sofa + 10, WIDE.p, WIDE.t, 50],
  [t.total, WIDE.p.clone().add(V(0, 0.2, 0.6)), WIDE.t, 50],
];

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSp();
  const duel = f >= K.reto && f < K.sofa;
  const dk = Math.min(L(f, K.reto, K.reto + 14), L(f, K.sofa - 8, K.sofa + 2, 1, 0));
  const won = f >= K.triple && f < K.amigo;
  const dark = f >= K.luces && f < K.sofa;
  const posOf = (w: Who) => (duel && (w === 'leo' || w === 'maya') ? seatOf(w).lerp(DUEL[w], dk) : seatOf(w));
  const eyesOf = (w: Who): Eyes => {
    if (f < K.abro) return 'wide'; // "¡Oh!"
    if (f >= K.sofa) return 'happy';
    if (f >= K.amigo) return w === 'leo' || w === 'maya' ? 'narrow' : 'open';
    if (won) return w === 'maya' || w === 'priya' ? 'happy' : w === 'leo' ? 'closed' : 'wide';
    if (f >= K.apuestas && f < K.ganas && !(w === 'leo' || w === 'maya')) return 'narrow';
    return 'open';
  };
  return (
    <>
      <CamRig keys={useMemo(camKeys, [])} drift={0.4} shake={(x) => (x >= K.triple && x < K.triple + 8 ? 0.15 : 0)} />
      <color attach="background" args={[bgAt(f)]} />
      <ambientLight intensity={dark ? 0.25 : 0.8} color="#fff0ff" />
      <hemisphereLight args={['#ffe0ff', '#2a1050', dark ? 0.15 : 0.5]} />
      <directionalLight position={[2, 10, 7]} intensity={dark ? 0.2 : 1.1} color="#fff3e8" />
      {dark && <pointLight position={[0.75, 4.2, 2.4]} intensity={22} distance={6} color="#ffd8a8" />}
      <Armchair pos={V(0, 0, -0.15)} rotY={0} color="#EB573A" wide={4.0} s={sp(-12, 10)} />
      {SOFA.map((w, i) => {
        const pop = sp(Math.max(-10, -12 + i * 3), 10, 160, 0.7);
        const p = posOf(w);
        const standing = duel && (w === 'leo' || w === 'maya') && dk > 0.5;
        const ry = standing ? (w === 'leo' ? Math.PI / 2 - 0.5 : -Math.PI / 2 + 0.5) : 0;
        const arm = standing && f >= K.pulso && f < K.ganas ? 0.25 + Math.sin(f / 4) * 0.1 * (w === 'leo' ? 1 : -1) : 0;
        const ohHop = f < K.casa ? Math.max(0, Math.sin(((f - i * 3) / 10) * Math.PI)) * 0.4 : 0;
        const cheer = (won && (w === 'maya' || w === 'priya')) || f >= K.sofa ? Math.abs(Math.sin(f / 5 + i)) * 0.3 : 0;
        const gold = won && (w === 'maya' || w === 'priya') ? L(f, K.triple, K.triple + 8) : 0;
        const dim = (won && w === 'leo') || (dark && f < K.amigo && w !== 'maya' && w !== 'leo') ? 0.6 : 0;
        return (
          <Glowy key={w} who={w} pos={p.clone()} rotY={ry} pop={Math.min(1, pop) * (standing ? 1.15 : 0.92)} hop={ohHop + cheer} eyes={eyesOf(w)} seated={!standing}
            gaze={f >= K.amigo && f < K.sofa ? [w === 'leo' ? 0.9 : -0.9, 0] : [Math.sin(f / 40 + i * 1.3) * 0.5, 0]} seed={w} gold={gold} dim={dim} lean={arm} />
        );
      })}
      {/* r3: phones up, beams to the TV, a check over each head */}
      {f >= K.abro && f < K.reto && SOFA.map((w, i) => <Phone key={w} pos={seatOf(w).add(V(0.22, 1.25, 0.75))} rotX={-0.5} glow={1} s={sp(K.abro + 4 + i * 2, 9) * 0.75} screen="#FFC23D" />)}
      {f >= K.unen && f < K.reto && SOFA.map((w, i) => <Dashes key={w} a={seatOf(w).add(V(0, 2.4, 0.45))} b={V(0, 5.2, -0.8)} k={L(f, K.unen + i * 2, K.unen + 12 + i * 2)} color="#61E0F3" n={10} arc={0.3} />)}
      {f >= K.listo - 6 && f < K.reto && SOFA.map((w, i) => <Bubble key={w} text="✓" bg="#2ee86b" fg="#ffffff" pos={seatOf(w).add(V(0, 3.0, 0))} s={sp(K.listo - 6 + i * 2, 8)} scale={0.6} px={130} w={200} />)}
      {/* r5: secret bets */}
      {f >= K.apuestas && f < K.ganas && [...DOUBTERS, 'priya' as Who].map((w, i) => <Phone key={w} pos={seatOf(w).add(V(0, 1.75, 0.45))} rotX={-0.9} glow={0.8} s={sp(K.apuestas + i, 9) * 1.2} />)}
      {f >= K.apuestas + 6 && f < K.tercio && [...DOUBTERS, 'priya' as Who].map((w, i) => <Bubble key={w} text="🤫" bg="transparent" pos={seatOf(w).add(V(0.4, 2.9, 0))} s={sp(K.apuestas + 6 + i, 9)} scale={1.0} px={150} tail={false} w={256} />)}
      {f >= K.tercio && f < K.ganas && DOUBTERS.map((w, i) => <Dashes key={w} a={seatOf(w).add(V(0, 2.1, 0.4))} b={DUEL.leo.clone().add(V(0, 2.6, 0))} k={L(f, K.tercio + i * 3, K.tercio + 14 + i * 3)} color="#FFC23D" n={12} arc={0.8} />)}
      {f >= K.tercio + 8 && f < K.ganas && <Dashes a={seatOf('priya').add(V(0, 2.1, 0.4))} b={DUEL.maya.clone().add(V(0, 2.6, 0))} k={L(f, K.tercio + 8, K.tercio + 22)} color="#46D9C8" n={12} arc={0.8} r={0.06} pulse={1} />}
      {duel && dk > 0.3 && f < K.apuestas && (['leo', 'maya'] as Who[]).map((w) => <Bubble key={w} text={NAME[w]!} bg={w === 'leo' ? colors.pink : colors.cyan} fg={w === 'leo' ? '#fff' : '#170530'} pos={DUEL[w as 'leo' | 'maya'].clone().add(V(0, 0.2, 0.9))} s={sp(K.reto + 10, 9)} scale={0.7} />)}
      {/* r7: she wins; doubters drink */}
      {won && <Halo pos={DUEL.maya.clone().add(V(0, 2.3, -0.3))} color="#FFC23D" size={4 * sp(K.triple, 10)} o={0.75} />}
      {f >= K.triple && f < K.luces && (['maya', 'priya'] as Who[]).map((w, i) => <Bubble key={w} text="×3" bg="#FFC23D" fg="#170530" pos={(w === 'maya' ? DUEL.maya.clone() : seatOf('priya')).add(V(0, 3.5, 0))} s={sp(K.triple + i * 4, 8)} scale={1.0} px={170} />)}
      {f >= K.beben - 4 && f < K.luces && DOUBTERS.map((w, i) => {
        const cyc = (f - K.beben - i * 3) / 16;
        const tilt = cyc > 0 && cyc < 2 ? Math.sin((cyc % 1) * Math.PI) : 0;
        return <Cup key={w} pos={seatOf(w).add(V(0.3, 2.0 + tilt * 0.3, 0.45))} tilt={-tilt} s={sp(K.beben - 4 + i, 9) * 1.1} />;
      })}
      <Confetti at={K.triple} until={K.luces} top={6} spread={5} center={V(0.6, 0, 1.4)} />
      {/* r10: same sofa, same laughs */}
      {f >= K.sofa + 6 && SOFA.map((w, i) => <Bubble key={w} text={i % 2 ? '😂' : '❤️'} bg="transparent" pos={seatOf(w).add(V(0, 3.0 + ((f - K.sofa) % 60) / 60 * 0.6, 0))} s={sp(K.sofa + 6 + i * 3, 9) * (f < END ? 1 : 0)} scale={0.9} px={140} tail={false} w={256} />)}
    </>
  );
};

/** The TV above the sofa in the room scenes: off → our logo (brand art, not UI). */
const TV: React.FC = () => {
  const f = useCurrentFrame();
  const room = f < K.reto || (f >= K.sofa && f < END);
  if (!room) return null;
  const on = L(f, K.casa - 4, K.casa + 4);
  return (
    <div style={{ position: 'absolute', left: 230, top: 270, width: 620, height: 350, background: '#0b0b10', borderRadius: 18, border: '12px solid #17171d', boxShadow: '0 18px 0 rgba(0,0,0,0.3)', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle, #5a2aa0, #1a0b3a)', opacity: on, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Img src={staticFile('wheel/wheel_logo.png')} style={{ height: '82%', transform: `rotate(${(f - K.casa) * 0.6}deg)` }} />
      </div>
    </div>
  );
};

/** Diagonal stripes over the colour block (their tour backgrounds). */
const Stripes: React.FC = () => {
  const f = useCurrentFrame();
  const tour = f >= K.reto && f < K.luces;
  if (!tour) return null;
  return <div style={{ position: 'absolute', inset: 0, background: `repeating-linear-gradient(135deg, rgba(255,255,255,0.07) 0 60px, transparent 60px 120px)`, backgroundPosition: `${f * 2}px 0`, pointerEvents: 'none' }} />;
};

const JaJa: React.FC = () => {
  const f = useCurrentFrame();
  if (f < K.beben + 6 || f >= K.luces) return null;
  const cols = ['#FFC23D', '#ffffff', '#ff4fa3', '#61E0F3', '#5FD38A'];
  return (
    <>
      {[0, 1, 2, 3, 4].map((i) => {
        const at = K.beben + 6 + i * 4;
        if (f < at) return null;
        return <div key={i} style={{ position: 'absolute', left: 120 + i * 170, top: 1180 - ((f - at) * 2) % 90, fontFamily: fonts.display, fontWeight: 800, fontSize: 70, color: cols[i], WebkitTextStroke: '8px #170530', paintOrder: 'stroke fill', transform: `rotate(${(i - 2) * 8}deg)` }}>JA</div>;
      })}
    </>
  );
};

/** "CONFIANZA" then it cracks in two (their trust beat). */
const Confianza: React.FC = () => {
  const f = useCurrentFrame();
  if (f < K.amigo + 4 || f >= K.sofa) return null;
  const split = L(f, K.confianza + 10, K.confianza + 22);
  const o = Math.min(1, (f - K.amigo - 4) / 6) * L(f, K.sofa - 6, K.sofa, 1, 0);
  const st: React.CSSProperties = { position: 'absolute', top: 0, fontFamily: fonts.display, fontWeight: 800, fontSize: 120, color: '#ff4f7b', WebkitTextStroke: '10px #170530', paintOrder: 'stroke fill', whiteSpace: 'nowrap' };
  return (
    <div style={{ position: 'absolute', left: 0, width: 1080, top: 400, height: 160, opacity: o }}>
      <div style={{ ...st, left: 540, transform: `translate(-100%, ${split * 18}px) rotate(${-split * 6}deg) translateX(${-split * 30}px)`, clipPath: 'inset(0 0 0 0)' }}>CONFI</div>
      <div style={{ ...st, left: 540, transform: `translate(0, ${-split * 10}px) rotate(${split * 6}deg) translateX(${split * 30}px)` }}>ANZA</div>
    </div>
  );
};

export const U16EstaNoche: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const subY = (_x: number) => 1400;
  const duck = (x: number) => (x >= END + 8 ? 0.18 : x >= K.luces && x < K.sofa ? 0.04 : t.words.some((w) => x >= w.s - 4 && x <= w.e + 6) ? 0.06 : 0.1);
  return (
    <AbsoluteFill style={{ background: bgAt(f) }}>
      {f < END + 20 && (
        <ThreeCanvas width={width} height={height} camera={{ fov: 48, position: [0, 2.7, 8.2], near: 0.1, far: 80 }} gl={{ antialias: true }}>
          <Scene />
        </ThreeCanvas>
      )}
      <Stripes />
      <Vignette o={0.45} />
      <TV />
      <Stamp from={K.apostar - 2} to={K.abro} text="🎲 APUESTA POR TUS AMIGOS" bg="#ffffff" fg={colors.ink} y={720} size={56} rot={-3} edge="#000" />
      <Stamp from={K.tragos} to={K.abro} text="por puntos o tragos 🥤 · 18+" bg="#FFC23D" fg={colors.ink} y={850} size={50} rot={2} edge="#000" />
      <Stamp from={K.abro + 4} to={K.reto} text="📱 app · 🌐 navegador" bg="#ffffff" fg={colors.ink} y={720} size={56} rot={-2} edge="#000" />
      <Stamp from={K.listo} to={K.reto} text="¡LISTO!" bg="#2ee86b" fg="#ffffff" y={860} size={80} rot={4} edge="#0d5a2a" glow="rgba(46,232,107,0.5)" />
      <Card from={K.pulso - 4} to={K.apuestas} tag="💪 FÍSICO" text="Pulso: ¡al mejor de 3!" bg="linear-gradient(160deg,#3da9ff,#2a6bff)" edge="#0d2d6b" y={300} size={76} w={760} tilt={-3} />
      <Stamp from={K.pulso + 10} to={K.apuestas} text="¡PULSO!" bg="#ff3b3b" fg="#ffffff" y={720} x={330} size={70} rot={-10} edge="#6b0a0a" glow="rgba(255,60,60,0.5)" />
      <Stamp from={K.apuestas + 4} to={K.tercio} text="🤫 APUESTAS SECRETAS" bg="#0C0C0F" fg="#ffffff" y={360} size={64} rot={-3} edge="#000" />
      <BetBar from={K.tercio + 2} to={K.ganas + 4} y={300} a={['HUGO', 80]} b={['CARLA', 20]} tag="≤ 33%" tagAt={K.tercio + 24} />
      <Stamp from={K.underdog} to={K.ganas + 2} text="🐶 UNDERDOG" y={500} size={96} rot={-6} edge="#000" />
      <Flash at={K.underdog} len={6} max={0.45} color="#FFC23D" />
      <Stamp from={K.triple} to={K.luces} text="×3 PARA CARLA Y PRIYA" bg="#FFC23D" fg={colors.ink} y={340} size={62} rot={-3} edge="#000" />
      <Stamp from={K.beben} to={K.luces} text="LOS QUE DUDARON: ¡BEBEN!" bg="#ffffff" fg={colors.ink} y={480} size={54} rot={3} edge="#000" />
      <JaJa />
      <Stamp from={K.luces + 2} to={K.amigo} text="🌙 LUEGO BAJAN LAS LUCES…" bg="transparent" fg="#ffffff" y={360} size={62} rot={0} glow="rgba(255,200,150,0.3)" />
      <Stamp from={K.doble - 4} to={K.amigo} text="RONDA FINAL = ×2" bg="#FFC23D" fg={colors.ink} y={500} size={72} rot={-3} edge="#000" />
      <Confianza />
      <Crack at={K.confianza + 10} len={10} />
      <Stamp from={K.sofa + 4} to={END} text="el mismo sofá 🛋️" bg="#ffffff" fg={colors.ink} y={700} size={58} rot={-3} edge="#000" />
      <Stamp from={K.sofa + 24} to={END} text="las mismas risas 😂" bg="#FFC23D" fg={colors.ink} y={830} size={58} rot={3} edge="#000" />
      <OneWord t={t} y={subY} until={END} size={72} gold={['casa', 'amigos.', 'tragos.', 'listo.', '¡tres!', 'secreto.', 'underdog.', '¡triple', 'beben.', 'doble.', 'confianza', 'risas.']} />
      <EndCard at={END} question="¿A quién invitas a jugar esta noche? Etiquétalo 👇" seed="u16-end" glow="#442680" lang="la" audience="dual" qpx={56} />
      <Stamp from={END + 20} to={t.total + 1} text="GRATIS" y={600} x={860} size={60} rot={14} pad="8px 26px" />

      {[0, 1, 2, 3, 4, 5].map((i) => <Sx key={i} n="pop" at={i * 3} v={0.25} />)}
      <Sx n="ding" at={K.casa} v={0.4} />
      <Fx n="thunk" at={K.apostar} v={0.4} />
      <Fx n="thunk" at={K.tragos} v={0.35} />
      {[0, 1, 2, 3, 4, 5].map((i) => <Fx key={i} n="beep_hi" at={K.unen + i * 2} v={0.18} />)}
      <Sx n="ding" at={K.listo} v={0.45} />
      <Fx n="swoosh2" at={K.reto} v={0.45} />
      <Fx n="thunk" at={K.pulso - 4} v={0.5} />
      <Fx n="swoosh2" at={K.apuestas} v={0.4} />
      {[0, 1, 2, 3].map((i) => <Sx key={i} n="tick" at={K.apuestas + i} v={0.18} />)}
      {[0, 1, 2].map((i) => <Fx key={i} n="tick2" at={K.tercio + i * 3} v={0.3} />)}
      <Sx n="underdog" at={K.underdog} v={0.55} />
      <Fx n="swoosh2" at={K.ganas} v={0.4} />
      <Fx n="boom" at={K.triple} v={0.45} />
      <Sx n="jackpot" at={K.triple + 2} v={0.5} />
      {[0, 1, 2].map((i) => <Fx key={i} n="gulp" at={K.beben + 4 + i * 16} v={0.4} />)}
      <Fx n="freeze" at={K.luces} v={0.35} />
      <Fx n="thunk" at={K.doble - 4} v={0.4} />
      <Fx n="crack" at={K.confianza + 10} v={0.5} />
      <Fx n="swoosh2" at={K.sofa} v={0.4} />
      <Fx n="swoosh2" at={K.cta - 2} v={0.45} />
      <Sx n="fanfare" at={END + 6} v={0.3} />
      <Fx n="thunk" at={END + 20} v={0.4} />
      <Audio src={staticFile('music/party_bed.wav')} volume={duck} name="score" />
      <Audio src={staticFile('vo/u_U16.wav')} volume={1} name="voice-over" />
    </AbsoluteFill>
  );
};
