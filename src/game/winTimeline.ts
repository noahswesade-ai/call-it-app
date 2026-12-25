import type { RoundScore } from './scoring';

/**
 * Timing of the full-screen "THE UNDERDOG DID IT!" moment (ms). Shared with the host's round
 * timer, so the results screen that follows still gets its full time however many
 * players there are to celebrate.
 */
export interface WinTimeline {
  winners: string[];
  drinkers: string[];
  REVEAL: number;
  TITLE: number;
  TIMES: number;
  greenPanel: number;
  greenFace: (i: number) => number;
  greenSticker: (i: number) => number;
  redPanel: number;
  redFace: (i: number) => number;
  redSticker: (i: number) => number;
  total: number;
}

/** Undefined unless the Underdog won this round. */
export function winTimeline(score: RoundScore | undefined): WinTimeline | undefined {
  if (!score || score.multiplier <= 1) return undefined;
  const ids = Object.keys(score.perPlayer);
  const rank = (id: string) => (score.perPlayer[id].result === 'challengerWin' || score.perPlayer[id].result === 'challengerLoss' ? 0 : 1);
  const order = (a: string, b: string) => rank(a) - rank(b);
  const winners = ids.filter((id) => score.perPlayer[id].points > 0).sort(order);
  const drinkers = ids.filter((id) => score.perPlayer[id].sips > 0 || score.perPlayer[id].shot).sort(order);
  // One by one, but a big room never makes everyone wait: the steps get shorter.
  const step = (n: number, ms: number, max: number) => Math.min(ms, max / Math.max(1, n));
  const gF = step(winners.length, 110, 700);
  const gS = step(winners.length, 330, 2000);
  const rF = step(drinkers.length, 110, 700);
  const rS = step(drinkers.length, 330, 2400);
  const greenPanel = 2700;
  const greenFaces = greenPanel + 200;
  const greenStickers = greenFaces + winners.length * gF + 350;
  const greenEnd = greenStickers + winners.length * gS + 250;
  const redPanel = greenEnd;
  const redFaces = redPanel + 200;
  const redStickers = redFaces + drinkers.length * rF + 350;
  const end = drinkers.length ? redStickers + drinkers.length * rS + 250 : greenEnd;
  return {
    winners,
    drinkers,
    REVEAL: 1500,
    TITLE: 1700,
    TIMES: 2200,
    greenPanel,
    greenFace: (i) => greenFaces + i * gF,
    greenSticker: (i) => greenStickers + i * gS,
    redPanel,
    redFace: (i) => redFaces + i * rF,
    redSticker: (i) => redStickers + i * rS,
    total: Math.round(end + 2400),
  };
}
