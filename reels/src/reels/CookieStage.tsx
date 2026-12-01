// The Cookie Face films as cut-out puppets: the owner's own character art (cut out of their sheets by
// scripts/cutout.mjs into public/story/cookie-face/cast/) moving over their living-room painting.
// Film 1 watches the group; Film 2 is over Tess's shoulder. Timed to FILM in CookieFace.tsx.
import { AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame } from 'remotion';

const W = 1080, H = 1920;
const F = { bets: 60, tap: 87, duel: 120, marcusIn: 128, cookies: 147, tense: 180, cutaway: 225, cutBack: 246, drop: 285, catch: 315, payoff: 360, length: 450 };
const COL = { pink: '#FF5C7A', cyan: '#4CC9F0', gold: '#FFC23D' };

const cl = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const tw = (f: number, f0: number, f1: number, a: number, b: number, e = Easing.inOut(Easing.quad)) =>
  interpolate(f, [f0, f1], [a, b], { ...cl, easing: e });
const wob = (f: number, seed: string, amp: number, speed = 0.12) =>
  Math.sin(f * speed + random(seed) * 6.28) * amp + Math.sin(f * speed * 2.3 + random(seed + 'b') * 6.28) * amp * 0.4;
const hop = (f: number, f0: number, height: number, period = 14, count = 99) => {
  const u = f - f0;
  if (u < 0 || u > period * count) return 0;
  return -Math.abs(Math.sin((u / period) * Math.PI)) * height;
};

/** Where things are on each cut-out, as fractions of the image (measured on the owner's sheets). */
const CAST = {
  maya: { src: 'maya.png', aspect: 400 / 1086, face: [0.5, 0.1], nose: [0.5, 0.145], mouth: [0.5, 0.17] },
  jonah: { src: 'jonah.png', aspect: 460 / 1086, face: [0.49, 0.06], nose: [0.49, 0.092], mouth: [0.49, 0.115] },
  tess: { src: 'tess.png', aspect: 196 / 1024, face: [0.5, 0.2], phone: [0.22, 0.31] },
  tessBack: { src: 'tess-back.png', aspect: 156 / 1024 },
  marcus: { src: 'marcus.png', aspect: 470 / 1536, phone: [0.47, 0.23] },
  yuna: { src: 'yuna.png', aspect: 460 / 1536, phone: [0.35, 0.27] },
} as const;
type Who = keyof typeof CAST;

interface Pose { x: number; y: number; h: number; rot?: number; sx?: number; sy?: number; dy?: number; dx?: number; flip?: boolean; opacity?: number }
/** A point on a puppet (fractions of its image) in world pixels, ignoring rotation (small). */
const pt = (who: Who, p: Pose, at: readonly [number, number]) => {
  const w = p.h * CAST[who].aspect * (p.sx ?? 1), h = p.h * (p.sy ?? 1);
  return [p.x + (p.dx ?? 0) + (at[0] - 0.5) * w * (p.flip ? -1 : 1), p.y + (p.dy ?? 0) - h + at[1] * h] as const;
};

const Puppet: React.FC<{ who: Who; p: Pose; shadow?: boolean }> = ({ who, p, shadow = true }) => {
  const w = p.h * CAST[who].aspect;
  return (
    <>
      {shadow && <div style={{
        position: 'absolute', left: p.x - w * 0.42, top: p.y - 10, width: w * 0.84, height: 22, borderRadius: '50%',
        background: 'rgba(15,5,30,0.45)', filter: 'blur(6px)', opacity: p.opacity ?? 1,
      }} />}
      <Img src={staticFile(`story/cookie-face/cast/${CAST[who].src}`)} style={{
        position: 'absolute', left: p.x - w / 2, top: p.y - p.h, width: w, height: p.h,
        transformOrigin: '50% 100%', opacity: p.opacity ?? 1,
        translate: `${p.dx ?? 0}px ${p.dy ?? 0}px`, rotate: `${p.rot ?? 0}deg`,
        scale: `${(p.sx ?? 1) * (p.flip ? -1 : 1)} ${p.sy ?? 1}`,
        filter: 'drop-shadow(0 6px 10px rgba(10,0,30,0.35))',
      }} />
    </>
  );
};

const Glow: React.FC<{ x: number; y: number; r: number; color: string; a?: number }> = ({ x, y, r, color, a = 0.7 }) => (
  <div style={{
    position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', opacity: a,
    background: `radial-gradient(circle, ${color} 0%, ${color}88 25%, transparent 70%)`, mixBlendMode: 'screen',
  }} />
);

const Cookie: React.FC<{ x: number; y: number; r: number; rot?: number; s?: number }> = ({ x, y, r, rot = 0, s = 1 }) => (
  <svg width={r * 2.4} height={r * 2.4} viewBox="-12 -12 24 24" style={{ position: 'absolute', left: x - r * 1.2, top: y - r * 1.2, rotate: `${rot}deg`, scale: String(s), overflow: 'visible' }}>
    <circle r={10} fill="#C98B4A" stroke="#5a3418" strokeWidth={1.4} />
    <circle r={8} fill="#D9A160" opacity={0.55} />
    {[[-4, -3], [3, -5], [5, 2], [-2, 4], [-6, 2], [1, -1]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={1.5} fill="#3d2112" />)}
  </svg>
);

const Room: React.FC = () => (
  <Img src={staticFile('story/cookie-face/plate.webp')} style={{ position: 'absolute', left: 0, top: 0, width: W, height: (W * 1672) / 941 }} />
);

/** Camera: centre (cx, cy) in world pixels at a zoom, kept inside the painting. */
const Camera: React.FC<{ cx: number; cy: number; zoom: number; shake?: number; f: number; children: React.ReactNode }> = ({ cx, cy, zoom, shake = 0, f, children }) => {
  const z = zoom * (1 + (2 * shake) / W);
  const x = Math.min(Math.max(cx, W / (2 * z)), W - W / (2 * z));
  const y = Math.min(Math.max(cy, H / (2 * z)), H - 2 - H / (2 * z));
  const sx = wob(f, 'camx', shake, 0.2), sy = wob(f, 'camy', shake, 0.2);
  return (
    <AbsoluteFill style={{ overflow: 'hidden', background: '#1d0740' }}>
      <div style={{ position: 'absolute', width: W, height: H, transformOrigin: '0 0', transform: `translate(${W / 2 + sx}px, ${H / 2 + sy}px) scale(${z}) translate(${-x}px, ${-y}px)` }}>
        {children}
      </div>
    </AbsoluteFill>
  );
};

/** The duel on the rug, shared by both films. Returns puppets for Maya and Jonah plus their cookies. */
function duel(f: number, maya: Pose, jonah: Pose) {
  const tense = tw(f, F.tense, F.drop, 0, 1, Easing.in(Easing.quad));
  const placed = f >= F.cookies;
  const after = f >= F.drop;
  const caught = f >= F.catch + 10;
  const M: Pose = { ...maya, rot: placed && !caught ? wob(f, 'mrot', 1.5 + 3 * tense, 0.25) : 0, dy: caught ? hop(f, F.catch + 10, 50, 12) : 0, sy: placed && !caught ? 0.99 : 1 };
  const J: Pose = {
    ...jonah,
    rot: after ? tw(f, F.drop, F.drop + 12, 0, 7, Easing.out(Easing.back(2))) : placed ? -2 + wob(f, 'jrot', 2 + 4 * tense, 0.3) : 0,
    dx: after ? wob(f, 'jshake', 6 * Math.max(0, 1 - (f - F.drop) / 30), 1.2) : 0,
  };
  const els: React.ReactNode[] = [];
  els.push(<Puppet key="jonah" who="jonah" p={J} />, <Puppet key="maya" who="maya" p={M} />);
  if (placed) {
    const pop = tw(f, F.cookies, F.cookies + 6, 0.2, 1, Easing.out(Easing.back(3)));
    // Maya's: forehead -> nose -> mouth (caught at 10.5 s)
    if (!caught) {
      const [fx, fy] = pt('maya', M, CAST.maya.face), [, ny] = pt('maya', M, CAST.maya.nose), [, my] = pt('maya', M, CAST.maya.mouth);
      const slide = tw(f, F.catch, F.catch + 10, 0, 1, Easing.in(Easing.quad));
      const y = slide > 0 ? ny + (my - ny) * slide : fy + (ny - fy) * tense;
      els.push(<Cookie key="mc" x={fx + M.rot! * 1.5} y={y} r={maya.h * 0.03} rot={f * 0.6} s={pop * (1 - 0.6 * slide)} />);
    }
    // Jonah's: forehead -> nose -> off his cheek and onto the rug at 9.5 s
    const [jx, jy] = pt('jonah', J, CAST.jonah.face), [, jny] = pt('jonah', J, CAST.jonah.nose);
    if (!after) els.push(<Cookie key="jc" x={jx + J.rot! * 2} y={jy + (jny - jy) * tense} r={jonah.h * 0.026} rot={-f * 0.8} s={pop} />);
    else {
      const u = (f - F.drop) / 30, floor = jonah.y - 4;
      const y0 = jny + 10, fall = y0 + 2600 * u * u;
      const landed = fall >= floor;
      const bounce = landed ? Math.abs(Math.sin(Math.min(1, (f - F.drop - 9) / 8) * Math.PI)) * 24 * Math.max(0, 1 - (f - F.drop - 9) / 8) : 0;
      els.push(<Cookie key="jc" x={jx + 50 + Math.min(u, 0.5) * 160} y={landed ? floor - bounce : fall} r={jonah.h * 0.026} rot={f * 12} />);
    }
  }
  return { M, J, els };
}

/* ============================ FILM 1: watching the group ============================ */
const Film1: React.FC<{ f: number }> = ({ f }) => {
  // shots: [from, cx, cy, zoom from, zoom to]
  const shots: [number, number, number, number, number][] = [
    [0, 560, 1000, 1.05, 1.12], [F.bets, 330, 950, 1.75, 1.85], [F.duel, 700, 1020, 1.35, 1.4], [F.tense, 720, 860, 2.2, 2.5],
    [F.cutaway, 330, 900, 1.9, 2.0], [F.cutBack, 720, 840, 2.5, 2.65], [F.drop, 780, 1000, 1.7, 1.7], [F.catch, 690, 880, 2.3, 2.4], [F.payoff, 540, 1060, 1.12, 1.1],
  ];
  let i = 0; while (i + 1 < shots.length && f >= shots[i + 1][0]) i++;
  const [s0, cx, cy, z0, z1] = shots[i];
  const s1 = i + 1 < shots.length ? shots[i + 1][0] : F.length;
  const zoom = tw(f, s0, s1, z0, z1);

  const payoff = f >= F.payoff;
  const duelOn = f >= F.duel;
  // friends by the sofa
  const marcus: Pose = { x: 190, y: 1170, h: 560, rot: payoff ? wob(f, 'mh', 6, 0.5) : 0 };
  const yuna: Pose = { x: 330, y: 1215, h: 540, rot: payoff ? wob(f, 'yh', 6, 0.5) : f >= F.cutaway && f < F.drop ? -4 : 0, sy: f >= F.cutaway && f < F.drop ? 0.97 : 1 };
  const tessIdle: Pose = { x: 400, y: 1480, h: 780, dy: f >= F.tap && f < F.tap + 12 ? hop(f, F.tap, 22, 12, 1) : 0, rot: f >= F.cutaway && f < F.drop ? wob(f, 'ts', 2.5, 0.9) : 0 };
  const tess: Pose = payoff ? { ...tessIdle, x: 400, dy: hop(f, F.payoff, 90, 13) } : tessIdle;
  // Marcus walks out to place the cookies (4.0-6.0 s)
  const marcusOut = duelOn && f < F.tense;
  const mOut: Pose = { ...marcus, x: tw(f, F.duel, F.marcusIn + 12, 190, 715) - (f > F.cookies + 10 ? tw(f, F.cookies + 10, F.tense, 0, 525) : 0), y: 1300, h: 600 };

  const maya0: Pose = { x: 640, y: 1250, h: 450, sy: f > 12 ? 0.95 : 1, dx: f > 12 ? wob(f, 'tremble', 2.5, 2) : 0 };
  const jonah0: Pose = { x: 870, y: 1265, h: 580, rot: tw(f, 8, 20, 0, -7, Easing.out(Easing.back(2))) };
  const duelPos = { maya: { x: 610, y: 1250, h: 450 }, jonah: { x: 860, y: 1260, h: 580 } };
  const d = duelOn ? duel(f, duelPos.maya, duelPos.jonah) : null;

  // payoff: Maya slides over to Tess, Jonah slumps
  const run = tw(f, F.payoff + 6, F.payoff + 36, 0, 1, Easing.out(Easing.cubic));
  const mayaWin: Pose = { x: 610 - 70 * run, y: 1250 + 60 * run, h: 450 * (1 + 0.1 * run), dy: hop(f, F.payoff, 60, 11) };
  const jonahSlump: Pose = { ...duelPos.jonah, rot: 9, sy: 0.9, dy: 30 };

  const phoneGlow = (who: 'marcus' | 'yuna' | 'tess', p: Pose, color: string, r: number, a = 0.75) => {
    const [x, y] = pt(who, p, (CAST[who] as { phone: readonly [number, number] }).phone);
    return <Glow key={`g-${who}`} x={x} y={y} r={r} color={color} a={a * (0.85 + 0.15 * Math.sin(f * 0.4))} />;
  };
  const betting = f >= F.bets - 6;

  return (
    <Camera cx={cx} cy={cy} zoom={zoom} shake={payoff ? 0 : 2} f={f}>
      <Room />
      {!marcusOut && <Puppet who="marcus" p={marcus} />}
      {!marcusOut && betting && !payoff && phoneGlow('marcus', marcus, COL.cyan, 70)}
      <Puppet who="yuna" p={yuna} />
      {betting && !payoff && phoneGlow('yuna', yuna, COL.cyan, 70)}
      {!duelOn && <><Puppet who="jonah" p={jonah0} /><Puppet who="maya" p={maya0} /></>}
      {d && !payoff && d.els}
      {payoff && <><Puppet who="jonah" p={jonahSlump} /><Cookie x={duelPos.jonah.x + 115} y={duelPos.jonah.y - 4} r={15} rot={40} /><Puppet who="maya" p={mayaWin} /></>}
      {marcusOut && <Puppet who="marcus" p={mOut} />}
      {marcusOut && f >= F.marcusIn && f < F.cookies && <>
        <Cookie x={mOut.x - 60} y={mOut.y - 600 * 0.78} r={14} /><Cookie x={mOut.x + 60} y={mOut.y - 600 * 0.8} r={14} />
      </>}
      <Puppet who="tess" p={tess} />
      {betting && !payoff && phoneGlow('tess', tess, f >= F.tap ? COL.pink : '#9a8ad0', 95, f >= F.tap ? 0.9 : 0.4)}
      {payoff && phoneGlow('tess', tess, COL.gold, 240, 0.95)}
    </Camera>
  );
};

/* ============================ FILM 2: over Tess's shoulder ============================ */
const Film2: React.FC<{ f: number }> = ({ f }) => {
  const payoff = f >= F.payoff;
  let cx = 720, cy = 1000, zoom = 1.25;
  if (f >= F.bets && f < F.duel) { cy = tw(f, F.bets, F.bets + 12, 1000, 1180); if (f > 105) cy = tw(f, 105, 117, 1180, 1000); }
  if (f >= F.tense && f < F.drop) zoom = tw(f, F.tense, F.drop, 1.4, 1.75);
  if (f >= F.drop && f < F.catch) { zoom = 1.55; cx = 760; }
  if (f >= F.catch && f < F.payoff) { zoom = tw(f, F.catch, F.catch + 18, 1.55, 1.9); cx = 640; cy = 950; }
  if (payoff) { zoom = 1.2; cy = tw(f, F.payoff, F.payoff + 12, 1000, 960); }

  const duelPos = { maya: { x: 620, y: 1230, h: 430 }, jonah: { x: 860, y: 1245, h: 560 } };
  const d = f >= F.duel && !payoff ? duel(f, duelPos.maya, duelPos.jonah) : null;
  const marcusOut = f >= F.duel && f < F.tense;
  const mOut: Pose = { x: tw(f, F.duel, F.marcusIn + 12, 300, 740) - (f > F.cookies + 10 ? tw(f, F.cookies + 10, F.tense, 0, 520) : 0), y: 1290, h: 580 };
  // Maya runs toward us for the high five
  const run = tw(f, F.payoff + 4, F.payoff + 30, 0, 1, Easing.out(Easing.quad));
  const mayaRun: Pose = { x: 620 - 120 * run, y: 1230 + 520 * run, h: 430 * (1 + 1.4 * run), dy: hop(f, F.payoff, 40, 12, 2) };
  const slap = f >= 396 ? Math.exp(-(f - 396) / 4) : 0;

  return (
    <AbsoluteFill>
      <Camera cx={cx} cy={cy} zoom={zoom} shake={payoff && f < F.payoff + 40 ? 10 : 3} f={f}>
        <Room />
        {f < F.duel && <>
          <Puppet who="jonah" p={{ x: 870, y: 1245, h: 560, dy: hop(f, 0, 14, 16), rot: wob(f, 'flex', 4, 0.35) }} />
          <Puppet who="maya" p={{ x: 600, y: 1230, h: 420, sy: 0.96, dx: wob(f, 'tr2', 2.5, 2) }} />
        </>}
        {d && d.els}
        {marcusOut && <Puppet who="marcus" p={mOut} />}
        {marcusOut && f >= F.marcusIn && f < F.cookies && <><Cookie x={mOut.x - 60} y={mOut.y - 450} r={14} /><Cookie x={mOut.x + 60} y={mOut.y - 460} r={14} /></>}
        {payoff && <>
          <Puppet who="jonah" p={{ ...duelPos.jonah, rot: 9, sy: 0.9, dy: 30 }} />
          <Cookie x={duelPos.jonah.x + 110} y={duelPos.jonah.y - 4} r={15} rot={40} />
          <Puppet who="maya" p={mayaRun} />
        </>}
      </Camera>
      {/* foreground, beside Tess on the sofa: Marcus (left) and Yuna (right), cropped by the frame */}
      {!(f >= F.bets && f < 117) && <>
        <Puppet who="marcus" shadow={false} p={{ x: 70, y: 2350, h: 1450, rot: payoff ? wob(f, 'm2', 5, 0.5) : 3, sy: f >= F.drop && f < F.payoff ? 1.02 : 1 }} />
        <Puppet who="yuna" shadow={false} p={{ x: 1030, y: 2380, h: 1450, rot: payoff ? wob(f, 'y2', 5, 0.5) : -3 }} />
        {f < F.duel && <><Glow x={70 + 0.47 * 1450 * (470 / 1536) - 220} y={2350 - 1450 * 0.77} r={170} color={COL.cyan} /><Glow x={1030 - 0.15 * 1450 * (460 / 1536)} y={2380 - 1450 * 0.73} r={170} color={COL.cyan} /></>}
      </>}
      {/* Tess, seen from behind: her head and shoulders at the bottom of the frame */}
      <Puppet who="tessBack" shadow={false} p={{ x: 540, y: 2950, h: 2300, dy: payoff ? hop(f, F.payoff, 70, 13) : 0, rot: f >= F.tense && f < F.drop ? wob(f, 'tb', 1.2, 1) : 0 }} />
      {/* her phone, glowing past her shoulder: two-tone while she decides, pink once she backs Maya, gold on the win */}
      {f >= F.bets - 6 && !payoff && (() => {
        const look = f >= F.bets && f < 117;
        const y = look ? 1380 : 1760, r = look ? 300 : 170;
        if (f < F.tap) return <><Glow x={470} y={y} r={r} color={COL.pink} a={0.75} /><Glow x={640} y={y} r={r} color={COL.cyan} a={0.75} /></>;
        return <Glow x={560} y={y} r={r * 1.2} color={COL.pink} a={0.9} />;
      })()}
      {payoff && (() => {
        const up = tw(f, F.payoff, F.payoff + 12, 0, 1, Easing.out(Easing.back(2)));
        const x = 800, y = 1760 - 660 * up;
        return <>
          <Glow x={x} y={y} r={340} color={COL.gold} a={0.95} />
          <div style={{ position: 'absolute', left: x - 70, top: y - 130, width: 140, height: 260, borderRadius: 26, background: '#17122a', border: '6px solid #0b0118', rotate: '8deg', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}>
            <div style={{ position: 'absolute', inset: 8, borderRadius: 18, background: COL.gold }} />
          </div>
        </>;
      })()}
      {slap > 0.02 && <AbsoluteFill style={{ background: '#fffaf0', opacity: 0.6 * slap }} />}
    </AbsoluteFill>
  );
};

/** One Cookie Face film at film-frame `f` (use `offset` to start mid-film, e.g. part 2 of D). */
export const CookieStage: React.FC<{ film: 1 | 2; offset?: number; freezeAt?: number }> = ({ film, offset = 0, freezeAt }) => {
  const frame = useCurrentFrame();
  const f = freezeAt ?? frame + offset;
  return film === 1 ? <Film1 f={f} /> : <Film2 f={f} />;
};
