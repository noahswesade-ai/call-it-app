// Test 23 "shark bones" (14 Dec 2026): the first GUESS-ALONG reel (plan: reel-research/tests/TEST23_playalong.md).
// Tracker review (14 Dec): guessable reels (T17A, T12) held 9–15 s vs 2–9 s for watching strangers do a challenge, and
// views follow watch time. So: a question the viewer answers in their head at 0 s, the answer near the end, roles
// (Dad, Grandma) instead of names, one app beat after ~10 s, 25–30 s total, a reason to comment ("what did you guess?").
// Real bank question basic-0bpi9g1 (SPOKEN_CLOSEST): "How many bones does a shark have?" → 0 (cartilage).
// Pictures: ChatGPT scenes in the cast style (free, owner OK 14 Dec), downloads in ~/Downloads/Underdog/chatgpt-t23.
import { AbsoluteFill, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig, Easing, getInputProps } from 'remotion';
import { Audio } from '@remotion/media';
import { Sfx } from '../components/Sfx';
import { colors, fonts } from '../brand/theme';
import { SPRING } from '../brand/motionTokens';
import { AppReveal } from './AppReveal';
import { AppPhone, EndCard, Fx, INK, lin, stroke } from './kit';
import TL_A from './t23A_timeline.json';
import TL_LA from './t23LA_timeline.json';
import TL_B from './t23B_timeline.json';
import TL_BLA from './t23BLA_timeline.json';
import TL_C from './t23C_timeline.json';
import TL_D from './t23D_timeline.json';
import TL_CL from './t23CL_timeline.json';
import TL_CLLA from './t23CLLA_timeline.json';
import TL_N from './t23N_timeline.json';
import TL_F from './t23F_timeline.json';
import TL_K from './t23K_timeline.json';
import TL_H from './t23H_timeline.json';
import TL_NLA from './t23NLA_timeline.json';
import TL_HB from './t23HB_timeline.json';
import TL_P from './t23P_timeline.json';
import TL_DI from './t23DI_timeline.json';
import TL_HR from './t23HR_timeline.json';
import TL_EL from './t23EL_timeline.json';
import TL_HA from './t23HA_timeline.json';
import TL_WH from './t23WH_timeline.json';
import TL_GT from './t23GT_timeline.json';
import TL_GH from './t23GH_timeline.json';
import TL_GS from './t23GS_timeline.json';

type T = typeof TL_A & Record<string, unknown>;
type Cut = 'A' | 'LA' | 'B' | 'BLA' | 'C' | 'D' | 'CL' | 'CLLA' | 'N' | 'F' | 'K' | 'H' | 'NLA' | 'HB' | 'P' | 'DI' | 'HR' | 'EL' | 'HA' | 'WH' | 'GT' | 'GH' | 'GS';
const TLS: Record<Cut, T> = { A: TL_A as T, LA: TL_LA as unknown as T, B: TL_B as unknown as T, BLA: TL_BLA as unknown as T, C: TL_C as unknown as T, D: TL_D as unknown as T, CL: TL_CL as unknown as T, CLLA: TL_CLLA as unknown as T, N: TL_N as unknown as T, F: TL_F as unknown as T, K: TL_K as unknown as T, H: TL_H as unknown as T, NLA: TL_NLA as unknown as T, HB: TL_HB as unknown as T, P: TL_P as unknown as T, DI: TL_DI as unknown as T, HR: TL_HR as unknown as T, EL: TL_EL as unknown as T, HA: TL_HA as unknown as T, WH: TL_WH as unknown as T, GT: TL_GT as unknown as T, GH: TL_GH as unknown as T, GS: TL_GS as unknown as T };
let t: T = TLS.A;
let v = t.vo as Record<string, number>;
let D = t.dur as Record<string, number>;
const useCut = (c: Cut) => { C = CONTENT[c]; cut = c; t = TLS[c]; v = t.vo as Record<string, number>; D = t.dur as Record<string, number>; };
const n = (k: string) => t[k] as number;
const inR = (f: number, a: number, b: number) => f >= a && f < b;
const pic = (f: string) => staticFile(`cast/${f}.png`);

export const SHARK_IDS: Record<string, Cut> = { 'T23A-SharkBones': 'A', 'T23A-LA': 'LA', 'T23B-NewbornBones': 'B', 'T23B-LA': 'BLA', 'T25-Mammoths': 'C', 'T24-ShortestWar': 'D', 'T25B-MammothLoops': 'CL', 'T25B-LA': 'CLLA', 'T28-NapoleonLoops': 'N', 'T29-FinlandLakes': 'F', 'T30A-Koala': 'K', 'T30B-HundredYears': 'H', 'T28-LA-Napoleon': 'NLA', 'T33A-Heartbeat': 'HB', 'T33B-InThisPartyGame': 'P', 'T34A-Dice': 'DI', 'T34B-NobodyBetsOnYou': 'HR', 'T34-LA-Elefanta': 'EL', 'T34C-Hairs': 'HA', 'T35A-WhaleHeart': 'WH', 'T43A-Giraffe': 'GT', 'T43B-GiraffeDrama': 'GH', 'T43C-GiraffeShort': 'GS' };
export const SHARK_TOTALS: Record<string, number> = Object.fromEntries(Object.entries(SHARK_IDS).map(([id, c]) => [id, TLS[c].total]));

const GOLD = '#FFC23D';

/** Everything that differs between the cuts: words, pictures, numbers. */
type Content = {
  q: string[]; gold: string[]; qpx: number; hookPill: string;
  pics: { hook: string; fav: string; dog: string; laugh: string; win: string; xray: string };
  favPill: string; favBubble: string; dogPill: string; dogBubble: string; toFav: string; youToDog: string;
  appDog: string; appFav: string; countLabel: string; from: number; to: number; finalStamp: string;
  favFace: [number, number]; dogFace: [number, number]; favLabel: string; dogLabel: string; favGuess: string; dogGuess: string;
  xrayStamp: string; winStamp: string; youPill: string; caps: Record<string, string>; endQ: string;
  lang: 'en' | 'es'; endLang: 'en' | 'la'; vo: string; dogIsHer: boolean;
  /** underwater extras (bubbles, splash); a dark box behind the question; fav bubble y; a small line under the question */
  under?: boolean; qBox?: boolean; favBubbleY?: number; qSub?: string; fmt?: (x: number) => string;
  last?: boolean; opener?: { pic: string; pill?: string; beats?: { id: string; frac?: number; pic?: string; screen?: string }[] }; more?: string[]; party?: boolean; twist?: boolean; youAreDog?: boolean;
};
const FAVF: [number, number] = [612, 880];
const DOGF: [number, number] = [545, 915];
const CONTENT: Record<Cut, Content> = {
  A: {
    q: ['HOW', 'MANY', 'BONES', 'DOES', 'A', 'SHARK', 'HAVE?'], gold: ['BONES', 'SHARK'], qpx: 112, hookPill: '🤔 guess before Grandma answers 👇',
    pics: { hook: 't23_shark', fav: 't23_dad_smug', dog: 't23_grandma_zero', laugh: 't23_family_laugh', win: 't23_reveal', xray: 't23_shark_xray' },
    favPill: 'DAD · knows everything 🤓', favBubble: 'easily 200! 😎', dogPill: 'GRANDMA 👵', dogBubble: '…zero? 🤔', toFav: '→ DAD', youToDog: 'YOU → GRANDMA 🤞',
    appDog: 'Grandma', appFav: 'Dad', countLabel: '🦈 BONES IN A SHARK', from: 200, to: 0, finalStamp: 'ZERO.',
    favFace: [505, 680], dogFace: [535, 790], favLabel: 'DAD', dogLabel: 'GRANDMA', favGuess: '200', dogGuess: '0',
    xrayStamp: '0 BONES 🦴❌', winStamp: 'GRANDMA WINS 🏆', youPill: 'YOU: ×3 POINTS 🤞',
    caps: { f1: 'everyone laughed… and bet on *Dad*', f2: 'except *you.* 🤞', x1: "nobody believed her, so if she's right… *you win triple points*", r1: 'the answer is…', r3: "sharks don't have *a single bone.* it's all cartilage 🦈", w1: 'Grandma wins. and you? *triple points*' },
    endQ: 'What did YOU guess? Be honest 👇', lang: 'en', endLang: 'en', vo: 't23_A', dogIsHer: true, under: true,
  },
  LA: {
    q: ['¿CUÁNTOS', 'HUESOS', 'TIENE', 'UN', 'TIBURÓN?'], gold: ['HUESOS', 'TIBURÓN?'], qpx: 112, hookPill: '🤔 adivina antes que la abuela 👇',
    pics: { hook: 't23_shark', fav: 't23_dad_smug', dog: 't23_grandma_zero', laugh: 't23_family_laugh', win: 't23_reveal', xray: 't23_shark_xray' },
    favPill: 'PAPÁ · lo sabe todo 🤓', favBubble: '¡fácil, 200! 😎', dogPill: 'LA ABUELA 👵', dogBubble: '…¿cero? 🤔', toFav: '→ PAPÁ', youToDog: 'TÚ → ABUELA 🤞',
    appDog: 'Abuela', appFav: 'Papá', countLabel: '🦈 HUESOS DE UN TIBURÓN', from: 200, to: 0, finalStamp: 'CERO.',
    favFace: [505, 680], dogFace: [535, 790], favLabel: 'PAPÁ', dogLabel: 'ABUELA', favGuess: '200', dogGuess: '0',
    xrayStamp: '0 HUESOS 🦴❌', winStamp: 'GANA LA ABUELA 🏆', youPill: 'TÚ: ×3 PUNTOS 🤞',
    caps: { f1: 'todos se rieron… y le apostaron a *papá*', f2: 'menos *tú.* 🤞', x1: 'nadie le creyó, así que si tiene razón… *ganas el triple de puntos*', r1: 'la respuesta es…', r3: 'los tiburones no tienen *ni un solo hueso.* todo es cartílago 🦈', w1: 'gana la abuela. ¿y tú? *triple de puntos*' },
    endQ: '¿Tú qué adivinaste? Sé sincero 👇', lang: 'es', endLang: 'la', vo: 't23_LA', dogIsHer: true, under: true,
  },
  B: {
    q: ['HOW', 'MANY', 'BONES', 'IS', 'A', 'NEWBORN', 'BABY', 'BORN', 'WITH?'], gold: ['BONES', 'NEWBORN'], qpx: 100, hookPill: '🤔 guess before they answer 👇',
    pics: { hook: 't23b_baby', fav: 't23b_med', dog: 't23b_chill', laugh: 't23b_laugh', win: 't23b_reveal', xray: 't23b_baby_xray' },
    favPill: 'THE MED STUDENT 🩺', favBubble: '206. obviously 💅', dogPill: 'SKIPPED BIOLOGY 🍕', dogBubble: '…300? 🤷', toFav: '→ MED 🩺', youToDog: 'YOU → HIM 🤞',
    appDog: 'Jake', appFav: 'Nina', countLabel: '👶 BONES IN A NEWBORN', from: 0, to: 300, finalStamp: '≈ 300!',
    favFace: [520, 600], dogFace: [450, 590], favLabel: 'MED STUDENT', dogLabel: 'HIM', favGuess: '206', dogGuess: '300',
    xrayStamp: '≈300 BONES 🦴😳', winStamp: 'HE WAS CLOSEST 🏆', youPill: 'YOU: ×3 POINTS 🤞',
    caps: { f1: 'everyone laughed… and bet on *the med student*', f2: 'except *you.* 🤞', x1: "nobody believed him, so if he's closest… *you win triple points*", r1: 'the answer is…', r3: 'babies have *MORE bones than adults.* they fuse as you grow 👶', w1: 'closest guess wins. and you? *triple points*' },
    endQ: 'What did YOU guess? Be honest 👇', lang: 'en', endLang: 'en', vo: 't23_B', dogIsHer: false, qBox: true, favBubbleY: 250,
  },
  BLA: {
    q: ['¿CON', 'CUÁNTOS', 'HUESOS', 'NACE', 'UN', 'BEBÉ?'], gold: ['HUESOS', 'BEBÉ?'], qpx: 104, hookPill: '🤔 adivina antes que ellos 👇',
    pics: { hook: 't23b_baby', fav: 't23b_med', dog: 't23b_chill', laugh: 't23b_laugh', win: 't23b_reveal', xray: 't23b_baby_xray' },
    favPill: 'LA DE MEDICINA 🩺', favBubble: '206. obvio 💅', dogPill: 'SE SALTÓ BIOLOGÍA 🍕', dogBubble: '…¿300? 🤷', toFav: '→ MEDICINA 🩺', youToDog: 'TÚ → ÉL 🤞',
    appDog: 'Jake', appFav: 'Nina', countLabel: '👶 HUESOS DE UN BEBÉ', from: 0, to: 300, finalStamp: '≈ 300!',
    favFace: [520, 600], dogFace: [450, 590], favLabel: 'MEDICINA', dogLabel: 'ÉL', favGuess: '206', dogGuess: '300',
    xrayStamp: '≈300 HUESOS 🦴😳', winStamp: '¡ÉL GANA! 🏆', youPill: 'TÚ: ×3 PUNTOS 🤞',
    caps: { f1: 'todos se rieron… y le apostaron a *la de medicina*', f2: 'menos *tú.* 🤞', x1: 'nadie le creyó, así que si se acerca más… *ganas el triple de puntos*', r1: 'la respuesta es…', r3: 'los bebés tienen *MÁS huesos que los adultos.* se fusionan al crecer 👶', w1: 'gana el que más se acerca. ¿y tú? *triple de puntos*' },
    endQ: '¿Tú qué adivinaste? Sé sincero 👇', lang: 'es', endLang: 'la', vo: 't23_BLA', dogIsHer: false, qBox: true, favBubbleY: 250,
  },
  C: {
    q: ['ABOUT', 'HOW', 'MANY', 'YEARS', 'AGO', 'DID', 'THE', 'LAST', 'WOOLLY', 'MAMMOTHS', 'DIE', 'OUT?'], gold: ['YEARS', 'MAMMOTHS'], qpx: 84, hookPill: '🤔 guess before Grandpa answers 👇',
    pics: { hook: 't25_mammoth', fav: 't25_aunt', dog: 't25_grandpa', laugh: 't25_laugh', win: 't25_reveal', xray: 't25_pyramids' },
    favPill: 'THE AUNT · quiz champ 🧠', favBubble: '10,000. at least 😎', dogPill: 'GRANDPA 👴', dogBubble: '…4,000? 🤔', toFav: '→ AUNT', youToDog: 'YOU → GRANDPA 🤞',
    appDog: 'Grandpa', appFav: 'Aunt', countLabel: '🦣 YEARS AGO', from: 10000, to: 4000, finalStamp: '≈ 4,000!',
    favFace: [460, 680], dogFace: [470, 650], favLabel: 'THE AUNT', dogLabel: 'GRANDPA', favGuess: '10,000', dogGuess: '4,000',
    xrayStamp: 'THEY MET! 🦣🔺', winStamp: 'GRANDPA WINS 🏆', youPill: 'YOU: ×3 POINTS 🤞',
    caps: { f1: 'everyone laughed… and bet on *my aunt*', f2: 'except *you.* 🤞', x1: "nobody believed him, so if he's closest… *you win triple points*", r1: 'the answer is…', r3: 'mammoths were still alive *when the pyramids were built* 🦣', w1: 'Grandpa wins. and you? *triple points*' },
    endQ: 'What did YOU guess? Be honest 👇', lang: 'en', endLang: 'en', vo: 't23_C', dogIsHer: false, qBox: true, fmt: (x) => x.toLocaleString('en-US'),
  },
  CL: {
    q: ['ABOUT', 'HOW', 'MANY', 'YEARS', 'AGO', 'DID', 'THE', 'LAST', 'WOOLLY', 'MAMMOTHS', 'DIE', 'OUT?'], gold: ['YEARS', 'MAMMOTHS'], qpx: 84, hookPill: "👀 Grandpa's answer split the table",
    pics: { hook: 't25_mammoth', fav: 't25_aunt', dog: 't25_grandpa', laugh: 't25_laugh', win: 't25_reveal', xray: 't25_pyramids' },
    favPill: 'THE AUNT · quiz champ 🧠', favBubble: '10,000. at least 😎', dogPill: 'GRANDPA 👴', dogBubble: '…4,000? 🤔', toFav: '→ AUNT', youToDog: 'YOU → GRANDPA 🤞',
    appDog: 'Grandpa', appFav: 'Aunt', countLabel: '🦣 YEARS AGO', from: 10000, to: 4000, finalStamp: '≈ 4,000!',
    favFace: [460, 680], dogFace: [470, 650], favLabel: 'THE AUNT', dogLabel: 'GRANDPA', favGuess: '10,000', dogGuess: '4,000',
    xrayStamp: 'THEY MET! 🦣🔺', winStamp: 'GRANDPA WINS 🏆', youPill: 'YOU: ×3 POINTS 🤞',
    caps: { f1: 'everyone laughed… and bet on *my aunt*', f2: 'except *you.* 🤞', x1: "because if Grandpa's right… *you win triple points*", r1: 'clue: *the pyramids*', r3: 'mammoths were still alive *when the pyramids were built* 🦣', w1: 'Grandpa wins. you? *triple points.* but how did Grandpa know? 🤔' },
    endQ: 'He read it on a cereal box 🥣 What did YOU guess?', lang: 'en', endLang: 'en', vo: 't23_CL', dogIsHer: false, qBox: true, fmt: (x) => x.toLocaleString('en-US'),
  },
  D: {
    q: ['THE', 'SHORTEST', 'WAR', 'EVER', 'LASTED', 'HOW', 'MANY', 'MINUTES?'], gold: ['SHORTEST', 'MINUTES?'], qpx: 100, qSub: '(Britain vs Zanzibar, 1896)', hookPill: '🤔 guess before she answers 👇',
    pics: { hook: 't24_watch', fav: 't24_buff', dog: 't24_phone', laugh: 't24_laugh', win: 't24_reveal', xray: 't24_watch_end' },
    favPill: 'THE HISTORY BUFF 📚', favBubble: 'a week. easy 😎', dogPill: 'ON HER PHONE 📱', dogBubble: '…40 minutes? 🤷‍♀️', toFav: '→ BUFF 📚', youToDog: 'YOU → HER 🤞',
    appDog: 'Zoe', appFav: 'Max', countLabel: '⏱️ MINUTES IT LASTED', from: 10080, to: 38, finalStamp: '38 MIN!',
    favFace: [500, 640], dogFace: [560, 690], favLabel: 'HISTORY BUFF', dogLabel: 'HER', favGuess: '1 week', dogGuess: '40 min',
    xrayStamp: '⏱️ 38 MINUTES', winStamp: 'SHE WAS CLOSEST 🏆', youPill: 'YOU: ×3 POINTS 🤞',
    caps: { f1: 'everyone laughed… and bet on *the history buff*', f2: 'except *you.* 🤞', x1: "nobody believed her, so if she's closest… *you win triple points*", r1: 'the answer is…', r3: 'Britain vs Zanzibar, 1896: *over in about 38 minutes* ⏱️', w1: 'she was closest. and you? *triple points*' },
    endQ: 'Send this to your history buff 📲', lang: 'en', endLang: 'en', vo: 't23_D', dogIsHer: true, qBox: true, fmt: (x) => x.toLocaleString('en-US'),
  },
  CLLA: {
    q: ['¿HACE', 'UNOS', 'CUÁNTOS', 'AÑOS', 'SE', 'EXTINGUIERON', 'LOS', 'ÚLTIMOS', 'MAMUTS', 'LANUDOS?'], gold: ['AÑOS', 'MAMUTS'], qpx: 80, hookPill: '👀 el abuelo dividió la mesa',
    pics: { hook: 't25_mammoth', fav: 't25_aunt', dog: 't25_grandpa', laugh: 't25_laugh', win: 't25_reveal', xray: 't25_pyramids' },
    favPill: 'LA TÍA · campeona 🧠', favBubble: '10.000. mínimo 😎', dogPill: 'EL ABUELO 👴', dogBubble: '…¿4.000? 🤔', toFav: '→ TÍA', youToDog: 'TÚ → ABUELO 🤞',
    appDog: 'Abuelo', appFav: 'Tía', countLabel: '🦣 AÑOS ATRÁS', from: 10000, to: 4000, finalStamp: '≈ 4.000!',
    favFace: [460, 680], dogFace: [470, 650], favLabel: 'LA TÍA', dogLabel: 'EL ABUELO', favGuess: '10.000', dogGuess: '4.000',
    xrayStamp: '¡SE CONOCIERON! 🦣🔺', winStamp: '¡GANA EL ABUELO! 🏆', youPill: 'TÚ: ×3 PUNTOS 🤞',
    caps: { f1: 'todos se rieron… y le apostaron a *mi tía*', f2: 'menos *tú.* 🤞', x1: 'porque si el abuelo tiene razón… *ganas el triple de puntos*', r1: 'pista: *las pirámides*', r3: 'los mamuts seguían vivos *cuando se construyeron las pirámides* 🦣', w1: 'gana el abuelo. ¿y tú? *triple de puntos.* pero ¿cómo lo sabía? 🤔' },
    endQ: 'Lo leyó en una caja de cereales 🥣 ¿Tú qué adivinaste?', lang: 'es', endLang: 'la', vo: 't23_CLLA', dogIsHer: false, qBox: true, fmt: (x) => x.toLocaleString('de-DE'),
  },
  N: {
    q: ['HOW', 'TALL', 'WAS', 'NAPOLEON,', 'IN', 'CENTIMETERS?'], gold: ['NAPOLEON,', 'CENTIMETERS?'], qpx: 100, hookPill: '👀 only one person got it right',
    pics: { hook: 't28_napoleon', fav: 't28_uncle', dog: 't28_cousin', laugh: 't28_laugh', win: 't28_reveal', xray: 't28_chart' },
    favPill: 'THE UNCLE · history teacher 📚', favBubble: '150. he was tiny 😎', dogPill: 'MY QUIET COUSIN 🤫', dogBubble: '…170? 🤔', toFav: '→ UNCLE', youToDog: 'YOU → COUSIN 🤞',
    appDog: 'Cousin', appFav: 'Uncle', countLabel: '📏 HEIGHT (CM)', from: 100, to: 170, finalStamp: '≈ 170 CM!',
    favFace: [380, 830], dogFace: [470, 820], favLabel: 'THE UNCLE', dogLabel: 'COUSIN', favGuess: '150', dogGuess: '170',
    xrayStamp: 'TOTALLY AVERAGE 📏', winStamp: 'COUSIN WINS 🏆', youPill: 'YOU: ×3 POINTS 🤞',
    caps: { f1: 'everyone laughed… and bet on *my uncle*', f2: 'except *you.* 🤞', x1: "because if she's right… *you win triple points*", r1: 'clue: *the British*', r3: 'average for his time. *British cartoons made him look tiny* 🎩', w1: 'my cousin wins. you? *triple points.* but how did she know? 🤔' },
    endQ: "She'd seen his coat in a museum 🧥 What did YOU guess?", lang: 'en', endLang: 'en', vo: 't23_N', dogIsHer: true, qBox: true,
  },
  F: {
    q: ['HOW', 'MANY', 'LAKES', 'DOES', 'FINLAND', 'HAVE?'], gold: ['LAKES', 'FINLAND'], qpx: 110, hookPill: '👀 even the closest guess was way off',
    pics: { hook: 't29_lakes', fav: 't29_nerd', dog: 't29_guy', laugh: 't29_laugh', win: 't29_reveal', xray: 't29_lakes_glow' },
    favPill: 'THE GEOGRAPHY NERD 🌍', favBubble: '5,000. max 😎', dogPill: 'NEVER LEFT TOWN 🏠', dogBubble: '…100,000? 🤷', toFav: '→ NERD', youToDog: 'YOU → HIM 🤞',
    appDog: 'Jay', appFav: 'Ari', countLabel: '🌊 LAKES IN FINLAND', from: 0, to: 188000, finalStamp: '≈ 188,000!',
    favFace: [540, 720], dogFace: [560, 720], favLabel: 'THE NERD', dogLabel: 'HIM', favGuess: '5,000', dogGuess: '100,000',
    xrayStamp: '188,000 LAKES 🌊', winStamp: 'HE WAS CLOSEST 🏆', youPill: 'YOU: ×3 POINTS 🤞',
    caps: { f1: 'everyone laughed… and bet on *the geography nerd*', f2: 'except *you.* 🤞', x1: "because if he's closest… *you win triple points*", r1: "clue: '1,000 lakes' *is a lie*", r3: 'not a thousand lakes. *188,000* 🌊', w1: 'he was closest. you? *triple points.* but how did he guess so high? 🤔' },
    endQ: 'He thought we were counting mosquitoes 🦟 What did YOU guess?', lang: 'en', endLang: 'en', vo: 't23_F', dogIsHer: false, qBox: true, fmt: (x) => x.toLocaleString('en-US'),
  },
  K: {
    q: ['HOW', 'MANY', 'HOURS', 'A', 'DAY', 'DOES', 'A', 'KOALA', 'SLEEP?'], gold: ['HOURS', 'KOALA'], qpx: 96, hookPill: '🤔 guess before the uncle 👇',
    pics: { hook: 't30_koala', fav: 't30_auntie', dog: 't30_uncle', laugh: 't30_laugh', win: 't30_reveal', xray: 't30_koala' },
    favPill: 'THE AUNTIE · nature docs 📺', favBubble: '12. easy 😎', dogPill: 'THE NAPPING UNCLE 😴', dogBubble: '…20? 🥱', toFav: '→ AUNTIE', youToDog: 'YOU → UNCLE 🤞',
    appDog: 'Uncle', appFav: 'Auntie', countLabel: '🐨 HOURS ASLEEP', from: 0, to: 20, finalStamp: '20 HOURS! 🐨',
    favFace: [410, 820], dogFace: [420, 900], favLabel: 'THE AUNTIE', dogLabel: 'THE UNCLE', favGuess: '12', dogGuess: '20',
    xrayStamp: '', winStamp: 'UNCLE WINS 🏆', youPill: 'YOU: ×3 POINTS 🤞',
    caps: { f1: 'everyone bet on *the auntie*', f2: 'except *you.* 🤞', x1: "if he's right… *you win triple points*", r1: 'clue: *more than your nap*', r3: '', w1: 'the uncle wins. you? *triple points* 🐨' },
    endQ: 'What did YOU guess? 👇', lang: 'en', endLang: 'en', vo: 't23_K', dogIsHer: false, qBox: true, last: true,
  },
  H: {
    q: ['HOW', 'MANY', 'YEARS', 'DID', 'THE', 'HUNDRED', 'YEARS’', 'WAR', 'ACTUALLY', 'LAST?'], gold: ['HUNDRED', 'ACTUALLY'], qpx: 88, hookPill: '🤔 guess before the podcast guy 👇',
    pics: { hook: 't30_knight', fav: 't30_podcast', dog: 't30_crisps', laugh: 't30_laugh2', win: 't30_reveal2', xray: 't30_knight' },
    favPill: 'THE HISTORY PODCAST GUY 🎧', favBubble: "100. it's in the name 😎", dogPill: "SHE WASN'T LISTENING 🥔", dogBubble: '…like, 120? 🤷', toFav: '→ HIM', youToDog: 'YOU → HER 🤞',
    appDog: 'Zoe', appFav: 'Ben', countLabel: '⚔️ YEARS OF WAR', from: 50, to: 116, finalStamp: '116 YEARS! ⚔️',
    favFace: [450, 650], dogFace: [470, 700], favLabel: 'PODCAST GUY', dogLabel: 'HER', favGuess: '100', dogGuess: '120',
    xrayStamp: '', winStamp: 'SHE WAS CLOSER 🏆', youPill: 'YOU: ×3 POINTS 🤞',
    caps: { f1: 'everyone bet on *the podcast guy*', f2: 'except *you.* 🤞', x1: "if she's closer… *you win triple points*", r1: 'clue: *the name lies*', r3: '', w1: 'she was closer. you? *triple points* ⚔️' },
    endQ: 'What did YOU guess? 👇', lang: 'en', endLang: 'en', vo: 't23_H', dogIsHer: true, qBox: true, last: true,
  },
  HB: {
    q: ['HOW', 'MANY', 'TIMES', 'DOES', 'YOUR', 'HEART', 'BEAT', 'IN', 'ONE', 'DAY?'], gold: ['HEART', 'DAY?'], qpx: 90, hookPill: '👀 only one person got it right',
    pics: { hook: 't33_heart', fav: 't33_watch', dog: 't33_bio', laugh: 't33_laugh', win: 't33_reveal', xray: 't33_heart_glow' },
    favPill: 'THE SMARTWATCH GUY ⌚', favBubble: '10,000. my watch says 😎', dogPill: 'SLEPT THROUGH BIOLOGY 😴', dogBubble: '…100,000? 🤷', toFav: '→ WATCH GUY', youToDog: 'YOU → HIM 🤞',
    appDog: 'Sam', appFav: 'Max', countLabel: '❤️ BEATS IN ONE DAY', from: 0, to: 100000, finalStamp: '≈ 100,000! ❤️',
    favFace: [480, 680], dogFace: [470, 740], favLabel: 'WATCH GUY', dogLabel: 'BIO GUY', favGuess: '10,000', dogGuess: '100,000',
    xrayStamp: '70 × 1,440 MIN ❤️', winStamp: 'BIO GUY WINS 🏆', youPill: 'YOU: ×3 POINTS 🤞',
    caps: { f1: 'everyone laughed… and bet on *the smartwatch*', f2: 'except *you.* 🤞', x1: "because if he's right… *you win triple points*", r1: 'clue: *70 a minute*', r3: '70 a minute, all day, all night. *it adds up fast* ❤️', w1: 'the biology guy wins. you? *triple points.* but how did he know? 🤔' },
    endQ: 'He counted his pulse while the watch guy talked ⌚ What did YOU guess?', lang: 'en', endLang: 'en', vo: 't23_HB', dogIsHer: false, qBox: true, fmt: (x) => x.toLocaleString('en-US'),
  },
  P: {
    q: ['HOW', 'MANY', 'COUNTRIES', 'ARE', 'IN', 'AFRICA?'], gold: ['COUNTRIES', 'AFRICA?'], qpx: 104, hookPill: '🤔 guess along 👇',
    pics: { hook: 't33_africa', fav: 't30_podcast', dog: 't30_crisps', laugh: 't30_laugh2', win: 't30_reveal2', xray: 't33_africa' },
    favPill: 'THE PODCAST GUY 🎧', favBubble: '30. easy 😎', dogPill: "SHE WASN'T LISTENING 🥔", dogBubble: '…54? 🤷', toFav: '→ HIM', youToDog: 'YOU → HER 🤞',
    appDog: 'Zoe', appFav: 'Ben', countLabel: '🌍 COUNTRIES IN AFRICA', from: 0, to: 54, finalStamp: '54! EXACTLY 🎯',
    favFace: [450, 650], dogFace: [470, 700], favLabel: 'PODCAST GUY', dogLabel: 'HER', favGuess: '30', dogGuess: '54',
    xrayStamp: '', winStamp: 'SHE WINS 🏆', youPill: 'YOU: ×3 POINTS 🤞',
    caps: { h1: 'in this party game…', h1a: 'the friend *nobody believes in*…', h1c: 'can win you *×3 points*… | or *sips* 🥤', h1b: 'two friends *face off.* | everyone else *bets on who wins.*', f1: 'everyone bet on *the podcast guy*', f2: 'except *you.* 🤞', x1: "here's the trick… | a third of the votes or fewer? | *she's the underdog.* | you win *×3*", r1: 'the answer is…', r3: '', w1: "she wins. | you? *triple points.* | but that's not the best part 👀", e1: 'next round: *a dare*… | or *a question you wrote yourself* ✍️' },
    endQ: "Who's the underdog in YOUR group? 👇", lang: 'en', endLang: 'en', vo: 't23_P', dogIsHer: true, qBox: true,
    opener: { pic: 't30_laugh2', beats: [{ id: 'h1', pic: 't30_laugh2' }, { id: 'h1a', pic: 't30_crisps' }, { id: 'h1c', screen: 'f2_the-upset' }, { id: 'h1b', screen: 'f4a_betting-on-you' }, { id: 'h1b', frac: 0.5, screen: 'f4b_call-it' }] }, more: ['f3_the-wheel', 'f6a_stunt', 'f5b_your-own-questions'], party: true,
  },
  NLA: {
    q: ['¿CUÁNTO', 'MEDÍA', 'NAPOLEÓN,', 'EN', 'CENTÍMETROS?'], gold: ['NAPOLEÓN,', 'CENTÍMETROS?'], qpx: 96, hookPill: 'adivina rápido 👇',
    pics: { hook: 't28_napoleon', fav: 't28_uncle', dog: 't28_cousin', laugh: 't28_laugh', win: 't28_reveal', xray: 't28_chart' },
    favPill: 'EL TÍO · profe de historia 📚', favBubble: '150. era bajito 😎', dogPill: 'MI PRIMA, LA CALLADA 🤫', dogBubble: '…¿170? 🤔', toFav: '→ TÍO', youToDog: 'TÚ → PRIMA 🤞',
    appDog: 'Prima', appFav: 'Tío', countLabel: '📏 ALTURA (CM)', from: 100, to: 170, finalStamp: '≈ 170 CM!',
    favFace: [380, 830], dogFace: [470, 820], favLabel: 'EL TÍO', dogLabel: 'LA PRIMA', favGuess: '150', dogGuess: '170',
    xrayStamp: '¡ALTURA NORMAL! 📏', winStamp: '¡GANA LA PRIMA! 🏆', youPill: 'TÚ: ×3 PUNTOS 🤞',
    caps: { f1: 'todos se rieron… y le apostaron a *mi tío*', f2: 'menos *tú.* 🤞', x1: 'porque si ella tiene razón… *ganas el triple de puntos*', r1: 'pista: *los británicos*', r3: 'normal para su época. *las caricaturas lo hicieron ver bajito* 🎩', w1: 'gana mi prima. ¿y tú? *triple de puntos.* pero ¿cómo lo sabía? 🤔' },
    endQ: 'Había visto su abrigo en un museo 🧥 ¿Tú qué adivinaste?', lang: 'es', endLang: 'la', vo: 't23_NLA', dogIsHer: true, qBox: true,
    opener: { pic: 't28_uncle', pill: 'tu tío jura que era bajito 🙄' },
  },
  DI: {
    q: ['HOW', 'MANY', 'DOTS', 'ARE', 'ON', 'A', 'STANDARD', 'PAIR', 'OF', 'DICE?'], gold: ['DOTS', 'DICE?'], qpx: 92, hookPill: '🎲 guess before Grandpa 👇',
    pics: { hook: 't34_dice', fav: 't34_grandpa', dog: 't34_soninlaw', laugh: 't34_famlaugh', win: 't34_famwin', xray: 't34_dice' },
    favPill: 'GRANDPA 🎲', favBubble: '36. easy 😎', dogPill: 'THE SON-IN-LAW 🫠', dogBubble: '…42? 🤔', toFav: '→ GRANDPA', youToDog: 'YOU → HIM 🤞',
    appDog: 'Ben', appFav: 'Grandpa', countLabel: '🎲 DOTS ON TWO DICE', from: 7, to: 42, finalStamp: '42 DOTS! 🎲',
    favFace: [486, 512], dogFace: [500, 550], favLabel: 'GRANDPA', dogLabel: 'HIM', favGuess: '36', dogGuess: '42',
    xrayStamp: '', winStamp: 'HE WINS 🏆', youPill: 'YOU: ×3 POINTS 🏆',
    caps: { f1: 'everyone laughed… | and backed *Grandpa*', f2: 'except *you.* 🤞', r1: 'clue: | opposite sides *add up to 7*… | the answer is…', x0: 'and you? | *the only one* who backed him', x1: 'a third of the votes or fewer = *underdog* | so you win *×3 points*', w1: 'never bet against *the son-in-law* 😤' },
    endQ: 'What did YOU guess? Be honest 👇', lang: 'en', endLang: 'en', vo: 't23_DI', dogIsHer: false, qBox: true, twist: true,
  },
  HR: {
    q: ['HOW', 'MANY', 'HAIRS', 'ARE', 'ON', 'THE', 'AVERAGE', 'HUMAN', 'HEAD?'], gold: ['HAIRS', 'HEAD?'], qpx: 96, hookPill: '🤔 guess along 👇',
    pics: { hook: 't34_mirror', fav: 't34_mirror', dog: 't34_buzz', laugh: 't34_hrlaugh', win: 't34_hrwin', xray: 't34_mirror' },
    favPill: 'HER 💇‍♀️', favBubble: 'a million, easily 💅', dogPill: 'YOU 🫵', dogBubble: '…100,000? 🤷', toFav: '→ HER', youToDog: 'NOBODY → YOU 😶',
    appDog: 'You', appFav: 'Mia', countLabel: '💇 HAIRS ON A HEAD', from: 1000000, to: 100000, finalStamp: '≈ 100,000! 🎯',
    favFace: [450, 720], dogFace: [560, 760], favLabel: 'HER', dogLabel: 'YOU', favGuess: '1,000,000', dogGuess: '100,000',
    xrayStamp: '', winStamp: 'YOU WIN 🏆', youPill: 'YOU: ×3 · THEM: 3 SIPS 🥤',
    caps: { h1: 'in this party game…', h1a: '*nobody* bets on you…', h1c: 'so when you win… | it’s *×3 points*', h1b: 'and everyone who doubted you? | in party mode… | *they drink* 🥤', f1: 'everyone laughed… | and bet on *her*', f2: '*nobody* bet on you 😶', x1: 'a third of the votes or fewer? | *you’re the underdog.* | win this… *it’s triple*', r1: 'the answer is…', r3: '', w1: 'you win. *×3 points.* | everyone who laughed? | *3 sips each*… | or 3 cups of soda 🥤', e1: 'plus *the wheel*, *dares*… | and *questions you write* ✍️' },
    endQ: 'Who would NEVER bet on you? 👇', lang: 'en', endLang: 'en', vo: 't23_HR', dogIsHer: false, qBox: true, fmt: (x) => x.toLocaleString('en-US'),
    opener: { pic: 't34_hrlaugh', beats: [{ id: 'h1', pic: 't34_hrlaugh' }, { id: 'h1a', pic: 't34_buzz' }, { id: 'h1c', screen: 'f2_the-upset' }, { id: 'h1b', pic: 't34_hrwin' }, { id: 'h1b', frac: 0.55, screen: 'f4a_betting-on-you' }] }, more: ['f3_the-wheel', 'f6a_stunt', 'f5b_your-own-questions'], party: true, youAreDog: true,
  },
  HA: {
    q: ['HOW', 'MANY', 'HAIRS', 'ARE', 'ON', 'THE', 'AVERAGE', 'HUMAN', 'HEAD?'], gold: ['HAIRS', 'HEAD?'], qpx: 96, hookPill: '💇 guess before they answer 👇',
    pics: { hook: 't34_mirror', fav: 't34_mirror', dog: 't34_buzz', laugh: 't34_hrlaugh', win: 't34_hrwin', xray: 't34_mirror' },
    favPill: 'HER 💇‍♀️', favBubble: 'a million, easily 💅', dogPill: 'THE BUZZ CUT 🪒', dogBubble: '…100,000? 🤷', toFav: '→ HER', youToDog: 'YOU → HIM 🤞',
    appDog: 'Leo', appFav: 'Mia', countLabel: '💇 HAIRS ON A HEAD', from: 1000000, to: 100000, finalStamp: '≈ 100,000! 🎯',
    favFace: [450, 720], dogFace: [560, 760], favLabel: 'HER', dogLabel: 'BUZZ CUT', favGuess: '1,000,000', dogGuess: '100,000',
    xrayStamp: '', winStamp: 'HE WINS 🏆', youPill: 'YOU: ×3 POINTS 🏆',
    caps: { f1: 'everyone laughed… | and backed *her*', f2: 'except *you.* 🤞', r1: 'clue: | *blondes* have the most, | *redheads* the fewest… | the answer is…', x0: 'and you? | *the only one* who backed him', x1: 'a third of the votes or fewer = *underdog* | so you win *×3 points*', w1: 'never bet against *the buzz cut* 🪒' },
    endQ: 'What did YOU guess? Be honest 👇', lang: 'en', endLang: 'en', vo: 't23_HA', dogIsHer: false, qBox: true, twist: true, party: true, fmt: (x) => x.toLocaleString('en-US'),
  },
  WH: {
    q: ['HOW', 'MUCH', 'DOES', 'A', 'BLUE', 'WHALE’S', 'HEART', 'WEIGH,', 'IN', 'KG?'], gold: ['WHALE’S', 'HEART'], qpx: 92, hookPill: '🐋 guess before the uncle 👇',
    pics: { hook: 't35_whale', fav: 't35_uncle', dog: 't35_sil', laugh: 't35_laugh', win: 't35_win', xray: 't35_whale' },
    favPill: 'THE UNCLE 🦃', favBubble: '1,000 kg. easy 😎', dogPill: 'HIS QUIET SISTER-IN-LAW 🤫', dogBubble: '…180? 🤔', toFav: '→ UNCLE', youToDog: 'YOU → HER 🤞',
    appDog: 'Anna', appFav: 'Uncle', countLabel: '🐋 HEART WEIGHT (KG)', from: 1000, to: 180, finalStamp: '≈ 180 KG! 🐋',
    favFace: [461, 691], dogFace: [486, 768], favLabel: 'UNCLE', dogLabel: 'HER', favGuess: '1,000', dogGuess: '180',
    xrayStamp: '', winStamp: 'SHE WINS 🏆', youPill: 'YOU: ×3 POINTS 🏆',
    caps: { f1: 'everyone laughed… | and backed *the uncle*', f2: 'except *you.* 🤞', r1: 'clue: | about the size of *a bumper car* 🚗… | the answer is…', x0: 'and you? | *the only one* who backed her', x1: 'a third of the votes or fewer = *underdog* | so you win *×3 points*', w1: 'never bet against *the quiet one* 🤫' },
    endQ: 'What did YOU guess? Be honest 👇', lang: 'en', endLang: 'en', vo: 't23_WH', dogIsHer: true, qBox: true, twist: true, fmt: (x) => x.toLocaleString('en-US'),
  },
  EL: {
    q: ['¿CUÁNTOS', 'MESES', 'DURA', 'EL', 'EMBARAZO', 'DE', 'UNA', 'ELEFANTA?'], gold: ['MESES', 'ELEFANTA?'], qpx: 92, hookPill: '🐘 adivina antes que la tía 👇',
    pics: { hook: 't34_elephant', fav: 't34_tia', dog: 't34_primo', laugh: 't34_ellaugh', win: 't34_elwin', xray: 't34_elwin' },
    favPill: 'LA TÍA · cuatro hijos 👶', favBubble: '¡9, como todas! 😤', dogPill: 'EL PRIMO 📺', dogBubble: '…¿dos años? 🤔', toFav: '→ TÍA', youToDog: 'TÚ → PRIMO 🤞',
    appDog: 'Primo', appFav: 'Tía', countLabel: '🐘 MESES DE EMBARAZO', from: 9, to: 22, finalStamp: '¡22 MESES! 🐘',
    favFace: [460, 858], dogFace: [371, 806], favLabel: 'LA TÍA', dogLabel: 'EL PRIMO', favGuess: '9', dogGuess: '24',
    xrayStamp: '¡CRÍAS DE 100 KG! 🐘', winStamp: '¡GANA EL PRIMO! 🏆', youPill: 'TÚ: ×3 PUNTOS 🤞',
    caps: { f1: 'todos se rieron… | y le apostaron a *la tía*', f2: 'menos *tú.* 🤞', x1: 'porque si él se acerca más… | *ganas el triple de puntos*', r1: 'pista: | *el embarazo más largo* | de todos los animales terrestres…', r3: 'casi dos años. | las crías nacen pesando *unos 100 kilos* 🐘', w1: 'gana el primo. | ¿y tú? *triple de puntos.* | pero ¿cómo lo sabía? 🤔' },
    endQ: 'Lo vio en un documental 📺 ¿Tú qué adivinaste?', lang: 'es', endLang: 'la', vo: 't23_EL', dogIsHer: false, qBox: true,
  },
  GT: {
    q: ['HOW', 'LONG', 'IS', 'A', 'GIRAFFE’S', 'TONGUE,', 'IN', 'INCHES?'], gold: ['GIRAFFE’S', 'TONGUE,'], qpx: 96, hookPill: '🦒 guess before midnight 👇',
    pics: { hook: 't43_hook', fav: 't43_fav', dog: 't43_gma', laugh: 't43_laugh', win: 't43_win', xray: 't43_hook' },
    favPill: 'THE BROTHER-IN-LAW · ONE SAFARI 🧢', favBubble: '10. I’ve seen one 😎', dogPill: 'GRANDMA · SEAMSTRESS 🧵', dogBubble: '…20? 🤔', toFav: '→ HIM', youToDog: 'YOU → GRANDMA 🤞',
    appDog: 'Grandma', appFav: 'Tom', countLabel: '👅 TONGUE (INCHES)', from: 10, to: 19, finalStamp: '18–20 INCHES! 🦒',
    favFace: FAVF, dogFace: DOGF, favLabel: 'HIM', dogLabel: 'GRANDMA', favGuess: '10', dogGuess: '20',
    xrayStamp: '', winStamp: 'GRANDMA WINS 🏆', youPill: 'YOU: ×3 POINTS 🏆',
    caps: { f1: 'everyone laughed… | and backed *him*', f2: 'except *you.* 🤞', r1: 'clue: | about *your elbow to your fingertips* 💪… | the answer is…', x0: 'and you? | *the only one* who backed her', x1: 'a third of the votes or fewer = *underdog* | so you win *×3 points*', w1: 'never bet against *Grandma* 🧵' },
    endQ: 'What did YOU guess? Be honest 👇', lang: 'en', endLang: 'en', vo: 't23_GT', dogIsHer: true, qBox: true, twist: true,
  },
  GH: {
    q: ['HOW', 'LONG', 'IS', 'A', 'GIRAFFE’S', 'TONGUE,', 'IN', 'INCHES?'], gold: ['GIRAFFE’S', 'TONGUE,'], qpx: 96, hookPill: '🦒 guess before midnight 👇',
    pics: { hook: 't43_hook', fav: 't43_fav', dog: 't43_gma', laugh: 't43_laugh', win: 't43_win', xray: 't43_hook' },
    favPill: 'THE BROTHER-IN-LAW · ONE SAFARI 🧢', favBubble: '10. I’ve seen one 😎', dogPill: 'GRANDMA · SEAMSTRESS 🧵', dogBubble: '…20? 🤔', toFav: '→ HIM', youToDog: 'YOU → GRANDMA 🤞',
    appDog: 'Grandma', appFav: 'Tom', countLabel: '👅 TONGUE (INCHES)', from: 10, to: 19, finalStamp: '18–20 INCHES! 🦒',
    favFace: FAVF, dogFace: DOGF, favLabel: 'HIM', dogLabel: 'GRANDMA', favGuess: '10', dogGuess: '20',
    xrayStamp: '', winStamp: 'GRANDMA WINS 🏆', youPill: 'YOU: ×3 POINTS 🏆',
    caps: { f1: 'everyone laughed… | and backed *him*', f2: 'except *you.* 🤞', r1: 'clue: | about *your elbow to your fingertips* 💪… | the answer is…', x0: 'and you? | *the only one* who backed her', x1: 'a third of the votes or fewer = *underdog* | so you win *×3 points*', w1: 'never bet against *Grandma* 🧵' },
    endQ: 'What did YOU guess? Be honest 👇', lang: 'en', endLang: 'en', vo: 't23_GH', dogIsHer: true, qBox: true, twist: true, opener: { pic: 't43_laugh', pill: 'grandma said 20… 😂' },
  },
  GS: {
    q: ['HOW', 'LONG', 'IS', 'A', 'GIRAFFE’S', 'TONGUE,', 'IN', 'INCHES?'], gold: ['GIRAFFE’S', 'TONGUE,'], qpx: 96, hookPill: '🦒 guess before midnight 👇',
    pics: { hook: 't43_hook', fav: 't43_fav', dog: 't43_gma', laugh: 't43_laugh', win: 't43_win', xray: 't43_hook' },
    favPill: 'THE BROTHER-IN-LAW · ONE SAFARI 🧢', favBubble: '10. I’ve seen one 😎', dogPill: 'GRANDMA · SEAMSTRESS 🧵', dogBubble: '…20? 🤔', toFav: '→ HIM', youToDog: 'YOU → GRANDMA 🤞',
    appDog: 'Grandma', appFav: 'Tom', countLabel: '👅 TONGUE (INCHES)', from: 10, to: 19, finalStamp: '18–20 INCHES! 🦒',
    favFace: FAVF, dogFace: DOGF, favLabel: 'HIM', dogLabel: 'GRANDMA', favGuess: '10', dogGuess: '20',
    xrayStamp: '', winStamp: 'GRANDMA WINS 🏆', youPill: 'YOU: ×3 POINTS 🏆',
    caps: { f1: 'everyone backed *him*', f2: 'except *you.* 🤞', r1: 'the answer is…', x0: 'and you?', x1: '*the only one* who backed her… | *×3 points*', w1: 'never bet against *Grandma* 🧵' },
    endQ: 'What did YOU guess? Be honest 👇', lang: 'en', endLang: 'en', vo: 't23_GS', dogIsHer: true, qBox: true, twist: true,
  },
};
let C: Content = CONTENT.A;
let cut: Cut = 'A';

/* ── pieces ── */
/** A 1024×1536 ChatGPT scene covering the 1080×1920 frame (1.25×, 100 px cropped each side), with drift. */
const Scene: React.FC<{ file: string; a: number; b: number; push?: number; from?: number; origin?: string; dx?: number; shake?: number }> = ({ file, a, b, push = 0.06, from = 1, origin = '50% 45%', dx = 0, shake = 0 }) => {
  const f = useCurrentFrame();
  const s = lin(f, a, b, from, from + push);
  const x = lin(f, a, b, 0, dx);
  const jx = shake ? shake * (random(`sx${f}`) - 0.5) * 2 : 0, jy = shake ? shake * (random(`sy${f}`) - 0.5) * 2 : 0;
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <Img src={pic(file)} style={{ position: 'absolute', left: -100, top: 0, width: 1280, height: 1920, transform: `translate(${x + jx}px,${jy}px) scale(${s})`, transformOrigin: origin }} />
    </AbsoluteFill>
  );
};

const Show: React.FC<{ a: number; b: number; fadeIn?: number; children: React.ReactNode }> = ({ a, b, fadeIn = 0, children }) => {
  const f = useCurrentFrame();
  if (!inR(f, a, b)) return null;
  return <AbsoluteFill style={{ opacity: fadeIn ? lin(f, a, a + fadeIn, 0, 1) : 1 }}>{children}</AbsoluteFill>;
};

/** Readable caption on a dark box. *word* = gold. */
const Caption: React.FC<{ text: string; from: number; to: number; top?: number; px?: number }> = ({ text, from, to, top = 262, px = 72 }) => {
  if ((getInputProps() as { noCap?: boolean }).noCap) return null;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f >= to) return null;
  const s = spring({ frame: f - from, fps, config: SPRING.pop });
  const out = lin(f, to - 5, to, 1, 0);
  return (
    <div style={{ position: 'absolute', top, left: 70, width: 850, display: 'flex', justifyContent: 'center', transform: `scale(${s})`, opacity: out }}>
      <div style={{ background: 'rgba(14,3,32,0.88)', border: `5px solid ${INK}`, borderRadius: 28, padding: '14px 30px 18px', boxShadow: '0 8px 0 rgba(0,0,0,.35)', textAlign: 'center', maxWidth: 850 }}>
        <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: px, lineHeight: 1.12, color: '#fff', ...stroke(6) }}>
          {text.split(/(\*[^*]+\*)/).map((p, i) => (p.startsWith('*') ? <span key={i} style={{ color: GOLD }}>{p.slice(1, -1)}</span> : p))}
        </span>
      </div>
    </div>
  );
};

const Pill: React.FC<{ text: string; at: number; to?: number; x: number; y: number; bg?: string; px?: number; rot?: number; color?: string }> = ({ text, at, to = 1e9, x, y, bg = '#fff', px = 56, rot = 0, color = INK }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at || f >= to) return null;
  const s = spring({ frame: f - at, fps, config: SPRING.pop });
  return (
    <div style={{ position: 'absolute', left: x - 450, top: y, width: 900, textAlign: 'center', transform: `scale(${s}) rotate(${rot}deg)` }}>
      <span style={{ background: bg, border: `5px solid ${INK}`, borderRadius: 18, padding: '4px 24px', fontFamily: fonts.display, fontWeight: 800, fontSize: px, color, whiteSpace: 'nowrap', boxShadow: '0 6px 0 rgba(0,0,0,.35)' }}>{text}</span>
    </div>
  );
};

const Stamp: React.FC<{ text: string; at: number; x: number; y: number; bg: string; px?: number; rot?: number; color?: string }> = ({ text, at, x, y, bg, px = 44, rot = -8, color = INK }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at) return null;
  const s = spring({ frame: f - at, fps, config: { stiffness: 420, damping: 18, mass: 0.6 } });
  return (
    <div style={{ position: 'absolute', left: x - 250, top: y, width: 500, textAlign: 'center', transform: `scale(${2.2 - 1.2 * s}) rotate(${rot}deg)`, opacity: Math.min(1, 0.4 + s) }}>
      <span style={{ background: bg, border: `5px solid ${INK}`, borderRadius: 14, padding: '0 16px', fontFamily: fonts.display, fontWeight: 800, fontSize: px, color, whiteSpace: 'nowrap', boxShadow: '0 6px 0 rgba(0,0,0,.4)' }}>{text}</span>
    </div>
  );
};

/** Comic speech bubble; the tail points to (tx, ty) below it. */
const Bubble: React.FC<{ text: string; at: number; x: number; y: number; w?: number; px?: number; tail?: 'left' | 'right' }> = ({ text, at, x, y, w = 560, px = 92, tail = 'left' }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at) return null;
  const s = spring({ frame: f - at, fps, config: { stiffness: 300, damping: 14, mass: 0.7 } });
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, transform: `scale(${s}) rotate(${tail === 'left' ? -3 : 3}deg)`, transformOrigin: tail === 'left' ? '20% 100%' : '80% 100%' }}>
      <div style={{ background: '#fff', border: `7px solid ${INK}`, borderRadius: 60, padding: '18px 34px 24px', textAlign: 'center', boxShadow: '0 10px 0 rgba(0,0,0,.3)' }}>
        <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: px, color: INK, lineHeight: 1.05 }}>{text}</span>
      </div>
      <svg width={90} height={70} style={{ position: 'absolute', top: '100%', marginTop: -9, left: tail === 'left' ? 90 : undefined, right: tail === 'right' ? 90 : undefined }}>
        <path d={tail === 'left' ? 'M 5 0 L 70 0 L 10 62 Z' : 'M 20 0 L 85 0 L 80 62 Z'} fill="#fff" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <rect x={0} y={0} width={90} height={7} fill="#fff" />
      </svg>
    </div>
  );
};

const BubblesUp: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      {Array.from({ length: 18 }, (_, i) => {
        const sp = 3 + random(`bs${i}`) * 5;
        const y = 1920 - ((f * sp + random(`by${i}`) * 1920) % 2100);
        const x = random(`bx${i}`) * 1080 + Math.sin(f / 12 + i) * 14;
        const r = 8 + random(`br${i}`) * 22;
        return <div key={i} style={{ position: 'absolute', left: x, top: y, width: r, height: r, borderRadius: '50%', border: '3px solid rgba(255,255,255,.55)', background: 'rgba(255,255,255,.12)' }} />;
      })}
    </>
  );
};

const Confetti: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame() - at;
  if (f < 0) return null;
  const cols = [GOLD, '#ff5c7a', '#3ddc97', '#4cc9f0', '#e04fb0', '#fff'];
  return (
    <>
      {Array.from({ length: 70 }, (_, i) => {
        const x0 = 540 + (random(`cx${i}`) - 0.5) * 300, vx = (random(`cv${i}`) - 0.5) * 34, vy = -26 - random(`cy${i}`) * 22;
        const x = x0 + vx * f, y = 700 + vy * f + 0.9 * f * f;
        if (y > 2000) return null;
        return <div key={i} style={{ position: 'absolute', left: x, top: y, width: 18, height: 30, background: cols[i % cols.length], transform: `rotate(${f * (8 + i)}deg)`, borderRadius: 4 }} />;
      })}
    </>
  );
};

/** Round face crop from a scene picture (art px centre cx, cy). */
const Face: React.FC<{ file: string; cx: number; cy: number; zoom?: number; size: number; x: number; y: number; border: string; label: string; guess: string; at: number; win?: boolean; lose?: boolean }> = ({ file, cx, cy, zoom = 1.6, size, x, y, border, label, guess, at, win, lose }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - at, fps, config: SPRING.pop });
  const W = 1024 * zoom, H = 1536 * zoom;
  const wob = lose ? Math.sin(f * 1.3) * 4 : 0;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: size, transform: `scale(${s}) rotate(${wob}deg)`, textAlign: 'center' }}>
      <div style={{ width: size, height: size, borderRadius: '50%', overflow: 'hidden', border: `9px solid ${win ? GOLD : border}`, boxShadow: win ? '0 0 70px rgba(255,194,61,.95)' : '0 10px 0 rgba(0,0,0,.35)', position: 'relative', filter: lose ? 'grayscale(0.6)' : undefined }}>
        <Img src={pic(file)} style={{ position: 'absolute', width: W, height: H, left: size / 2 - cx * zoom, top: size / 2 - cy * zoom }} />
      </div>
      <div style={{ marginTop: 10, fontFamily: fonts.display, fontWeight: 800, fontSize: 46, color: '#fff', ...stroke(6) }}>{label}</div>
      <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 64, color: win ? GOLD : '#fff', ...stroke(7) }}>{guess}</div>
    </div>
  );
};

/** Real app screens in the hand-held phone over a blurred scene; switches screen at each cut (frames). */
const PhoneRun: React.FC<{ bg: string; a: number; b: number; screens: string[]; cuts: number[] }> = ({ bg, a, b, screens, cuts }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  let k = 0;
  cuts.forEach((c, i) => { if (f >= c) k = i; });
  const pop = spring({ frame: f - cuts[k], fps, config: SPRING.pop });
  return (
    <>
      <Scene file={bg} a={a} b={b} push={0.04} />
      <AbsoluteFill style={{ background: 'rgba(16,4,36,.6)', backdropFilter: 'blur(12px)' }} />
      <AppPhone screen={screens[k]} push={0.94 + 0.06 * pop} y0={90} />
    </>
  );
};

/** Pitch opener: one beat per phrase. Each beat is a scene picture or a real app screen in the hand-held phone. */
const OpenerBeats: React.FC<{ a: number; b: number }> = ({ a, b }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beats = C.opener!.beats!.map((x) => ({ ...x, at: x.id === 'h1' ? 0 : v[x.id] + Math.round((x.frac ?? 0) * D[x.id]) - 2 }));
  let k = 0;
  beats.forEach((x, i) => { if (f >= x.at) k = i; });
  const bt = beats[k];
  const pop = spring({ frame: f - bt.at, fps, config: SPRING.pop });
  if (bt.pic) return <Scene file={bt.pic} a={bt.at} b={b} push={0.07} origin="50% 45%" shake={f - bt.at < 6 && k > 0 ? 6 : 0} />;
  return (
    <>
      <Scene file={C.opener!.pic} a={a} b={b} push={0.04} />
      <AbsoluteFill style={{ background: 'rgba(16,4,36,.6)', backdropFilter: 'blur(12px)' }} />
      <AppPhone screen={bt.screen!} push={0.94 + 0.06 * pop} y0={90} />
    </>
  );
};

/* ── scenes ── */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const end = n('c_dad');
  const q0 = C.opener ? v.h2 - 4 : 0;
  const bar = lin(f, q0, end, 1, 0);
  const timer = (
    <div style={{ width: 700, height: 26, borderRadius: 13, background: 'rgba(0,0,0,.45)', border: `4px solid ${INK}`, margin: C.qBox ? '16px auto 0' : undefined, position: C.qBox ? 'relative' : 'absolute', top: C.qBox ? undefined : 630, left: C.qBox ? undefined : 190 }}>
      <div style={{ width: `${bar * 100}%`, height: '100%', borderRadius: 13, background: bar > 0.35 ? GOLD : '#ff5c7a' }} />
    </div>
  );
  return (
    <>
      <Scene file={C.pics.hook} a={q0} b={end} push={0.08} dx={C.under ? -60 : 0} origin="50% 55%" />
      {C.opener && f < q0 && (C.opener.beats ? <OpenerBeats a={0} b={q0} /> : <Scene file={C.opener.pic} a={0} b={q0} push={0.05} origin="40% 45%" />)}
      {C.party && f < q0 && <Pill text="18+ · any drink counts, soda too 🥤" at={v.h1c + Math.round(D.h1c * 0.5)} to={v.h1b} x={540} y={1640} bg="#fff" px={40} rot={-2} />}
      {C.opener?.pill && <Pill text={C.opener.pill} at={2} to={q0} x={540} y={1450} bg="#fff" px={56} rot={-2} />}
      {C.under && <BubblesUp />}
      {f >= q0 && <><div style={{ position: 'absolute', top: 250, left: 60, width: 870, textAlign: 'center', lineHeight: 1.02, ...(C.qBox ? { background: 'rgba(14,3,32,0.86)', border: `6px solid ${INK}`, borderRadius: 34, padding: '18px 10px 24px', boxShadow: '0 10px 0 rgba(0,0,0,.3)' } : {}) }}>
        {C.q.map((w, i) => {
          const sc = spring({ frame: f - q0 - i * 2, fps, config: { stiffness: 380, damping: 16, mass: 0.6 } });
          return <span key={i} style={{ display: 'inline-block', margin: '0 12px', transform: `scale(${sc})`, fontFamily: fonts.display, fontWeight: 800, fontSize: C.qpx, color: C.gold.includes(w) ? GOLD : '#fff', ...stroke(10) }}>{w}</span>;
        })}
        {C.qSub && <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 48, color: '#cfe3ff', marginTop: 6 }}>{C.qSub}</div>}
        {C.qBox && timer}
      </div>
      {!C.qBox && timer}</>}
      <Pill text={C.hookPill} at={v.h2 - 2} x={540} y={1420} bg="#fff" px={50} rot={-2} />
    </>
  );
};

const DadShot: React.FC = () => (
  <>
    <Scene file={C.pics.fav} a={n('c_dad')} b={n('c_gma')} push={0.07} origin="50% 40%" />
    <Pill text={C.favPill} at={n('c_dad') + 2} x={540} y={1520} bg="#8bbf5a" px={50} rot={-3} />
    <Bubble text={C.favBubble} at={v.d1 + Math.round(D.d1 * 0.45)} x={300} y={C.favBubbleY ?? 300} w={620} px={96} tail="left" />
  </>
);

const GrandmaShot: React.FC = () => (
  <>
    <Scene file={C.pics.dog} a={n('c_gma')} b={n('c_fam')} push={0.07} origin="50% 50%" />
    <Pill text={C.dogPill} at={n('c_gma') + 2} x={540} y={1520} bg="#c58bd6" px={54} rot={3} />
    <Bubble text={C.dogBubble} at={v.g1 + Math.round(D.g1 * 0.5)} x={170} y={330} w={520} px={100} tail="right" />
  </>
);

const BETG: [number, number, number][] = [[150, 830, -8], [370, 1060, 6], [130, 1240, -6], [930, 900, 8], [940, 1250, 6]];
const YOUG: [number, number] = [690, 1430];
// family_laugh.png faces → canvas (x*1.25-100, y*1.25)
const BETTORS: Record<Cut, [number, number, number][]> = {
  A: [[300, 760, -8], [1000, 880, 8], [200, 1170, 6], [620, 1130, -6], [200, 1560, 8]],
  LA: [[300, 760, -8], [1000, 880, 8], [200, 1170, 6], [620, 1130, -6], [200, 1560, 8]],
  B: [[150, 1110, -8], [540, 1010, 8], [330, 1220, 6], [130, 1450, -6], [330, 1590, 8]],
  BLA: [[150, 1110, -8], [540, 1010, 8], [330, 1220, 6], [130, 1450, -6], [330, 1590, 8]],
  C: [[240, 960, -8], [190, 1260, 6], [690, 1010, -6], [330, 1610, 8], [800, 900, 6]],
  D: [[240, 960, -8], [190, 1260, 6], [690, 1010, -6], [330, 1610, 8], [800, 900, 6]],
  CL: [[240, 960, -8], [190, 1260, 6], [690, 1010, -6], [330, 1610, 8], [800, 900, 6]],
  CLLA: [[240, 960, -8], [190, 1260, 6], [690, 1010, -6], [330, 1610, 8], [800, 900, 6]],
  N: [[240, 960, -8], [190, 1260, 6], [690, 1010, -6], [330, 1610, 8], [800, 900, 6]],
  F: [[240, 960, -8], [190, 1260, 6], [690, 1010, -6], [330, 1610, 8], [800, 900, 6]],
  K: [[240, 960, -8], [190, 1260, 6], [690, 1010, -6], [330, 1610, 8], [800, 900, 6]],
  H: [[240, 960, -8], [190, 1260, 6], [690, 1010, -6], [330, 1610, 8], [800, 900, 6]],
  NLA: [[240, 960, -8], [190, 1260, 6], [690, 1010, -6], [330, 1610, 8], [800, 900, 6]],
  HB: [[240, 1120, -8], [420, 990, 6], [850, 1080, -6], [240, 1560, 8], [560, 1560, 6]],
  P: [[240, 960, -8], [190, 1260, 6], [690, 1010, -6], [330, 1610, 8], [800, 900, 6]],
  DI: [[170, 800, -8], [170, 1140, 6], [540, 770, -6], [870, 830, 8], [330, 1360, 6]],
  HR: [[200, 1000, -8], [420, 1110, 6], [690, 1010, -6], [200, 1480, 8], [500, 1470, 6]],
  EL: [[200, 1010, -8], [400, 900, 6], [710, 1000, -6], [200, 1300, 8], [430, 1460, 6]],
  HA: [[200, 1000, -8], [420, 1110, 6], [690, 1010, -6], [200, 1480, 8], [500, 1470, 6]],
  WH: [[150, 900, -8], [160, 1230, 6], [640, 880, -6], [930, 960, 8], [920, 1300, 6]],
  GT: BETG, GH: BETG, GS: BETG,
};
const YOU_AT: Record<Cut, [number, number]> = { A: [720, 1250], LA: [720, 1250], B: [800, 1400], BLA: [800, 1400], C: [780, 1190], D: [780, 1300], CL: [780, 1190], CLLA: [780, 1190], N: [780, 1250], F: [780, 1250], K: [780, 1250], H: [780, 1250], NLA: [780, 1250], HB: [810, 1480], P: [780, 1250], DI: [800, 1090], HR: [800, 1180], EL: [830, 1260], HA: [800, 1180], WH: [430, 1200], GT: YOUG, GH: YOUG, GS: YOUG };
const FamilyShot: React.FC = () => {
  const f = useCurrentFrame();
  const chips = n('chips');
  return (
    <>
      <Scene file={C.pics.laugh} a={n('c_fam')} b={n('c_app')} push={0.05} origin="50% 40%" shake={inR(f, n('c_fam'), n('c_fam') + 10) ? 5 : 0} />
      {BETTORS[cut].map(([x, y, r], i) => <Stamp key={i} text={C.toFav} at={chips + i * 3} x={x} y={y} bg="#8bbf5a" px={44} rot={r} />)}
      <Stamp text={C.youToDog} at={n('you_chip')} x={YOU_AT[cut][0]} y={YOU_AT[cut][1]} bg={GOLD} px={50} rot={-5} />
    </>
  );
};

const AppShot: React.FC = () => {
  const f = useCurrentFrame();
  const a0 = n('c_app');
  const b0 = C.twist ? n('c_win') : n('c_count');
  return (
    <>
      <Scene file={C.pics.laugh} a={a0 - 30} b={b0} push={0.02} />
      <AbsoluteFill style={{ background: 'rgba(16,4,36,.55)', backdropFilter: 'blur(10px)' }} />
      <AppPhone screen="f1_bet-on-your-friends" push={lin(f, a0, b0, 1.0, 1.05)}>
        <AppReveal at={a0 - 3} alertAt={n('alert')} width={(494 - 4) * 1.6} party={false} lang={C.lang}
          a={{ name: C.appDog, animal: 'owl' }} b={{ name: C.appFav, animal: 'bear' }}
          backA={C.youAreDog ? [] : [{ name: C.lang === 'es' ? 'Tú' : 'You', animal: 'fox' }]}
          backB={[{ name: 'Mom', animal: 'flamingo' }, { name: 'Leo', animal: 'dog' }, { name: 'Maya', animal: 'cat' }, { name: 'Sam', animal: 'panda' }, { name: 'Ava', animal: 'bunny' }]} />
      </AppPhone>
    </>
  );
};

const CountShot: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = n('c_count'), z = n('zero');
  const p = Math.min(1, Math.max(0, (f - a) / (z - a)));
  const e = Easing.out(Easing.cubic)(p);
  const val = f >= z ? C.to : Math.round(C.from + (C.to - C.from) * e);
  const hit = f >= z ? spring({ frame: f - z, fps, config: { stiffness: 500, damping: 13, mass: 0.7 } }) : 0;
  const tick = f < z ? 1 + 0.05 * Math.sin(f * 2.2) : 2.2 - 1.2 * hit;
  const flash = f >= z && f < z + 8 ? 1 - (f - z) / 8 : 0;
  return (
    <>
      <AbsoluteFill style={{ background: 'radial-gradient(70% 55% at 50% 42%, #2a4fa0 0%, #0b1440 70%, #050822 100%)' }} />
      <AbsoluteFill style={{ background: `repeating-conic-gradient(from ${f * 1.5}deg at 50% 42%, rgba(255,255,255,${f >= z ? 0.1 : 0.04}) 0deg 9deg, rgba(0,0,0,0) 9deg 18deg)` }} />
      {C.under && <BubblesUp />}
      <div style={{ position: 'absolute', top: 470, left: 0, width: 1080, textAlign: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: 60, color: '#cfe3ff', ...stroke(6), letterSpacing: 4 }}>{C.countLabel}</div>
      <div style={{ position: 'absolute', top: 540, left: 0, width: 1080, textAlign: 'center', transform: `scale(${tick})`, fontFamily: fonts.display, fontWeight: 800, fontSize: (C.fmt ? C.fmt(val) : String(val)).length > 5 ? 200 : (C.fmt ? C.fmt(val) : String(val)).length > 3 ? 260 : 380, lineHeight: 1, color: f >= z ? GOLD : '#fff', ...stroke(16), textShadow: f >= z ? '0 0 80px rgba(255,194,61,.9)' : undefined }}>{C.fmt ? C.fmt(val) : val}</div>
      <Face file={C.pics.fav} cx={C.favFace[0]} cy={C.favFace[1]} zoom={0.62} size={260} x={140} y={1040} border="#8bbf5a" label={C.favLabel} guess={C.favGuess} at={a + 2} lose={f >= z} />
      <Face file={C.pics.dog} cx={C.dogFace[0]} cy={C.dogFace[1]} zoom={0.62} size={260} x={680} y={1040} border="#c58bd6" label={C.dogLabel} guess={C.dogGuess} at={a + 6} win={f >= z} />
      {f >= z && <Stamp text={C.finalStamp} at={z} x={540} y={1470} bg={GOLD} px={90} rot={-5} />}
      {flash > 0 && <AbsoluteFill style={{ background: `rgba(255,255,255,${0.55 * flash})` }} />}
    </>
  );
};

const XrayShot: React.FC = () => {
  const f = useCurrentFrame();
  const a = n('c_xray');
  const sx = interpolate(f, [a, a + 14], [0, 1080], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.quad) });
  return (
  <>
    <Scene file={C.pics.hook} a={a} b={n('c_win')} push={0.06} dx={-30} />
    <AbsoluteFill style={{ clipPath: `inset(0 ${1080 - sx}px 0 0)` }}>
      <Scene file={C.pics.xray} a={a} b={n('c_win')} push={0.06} dx={-30} />
    </AbsoluteFill>
    {sx < 1080 && <div style={{ position: 'absolute', left: sx - 6, top: 0, width: 12, height: 1920, background: '#7ff6ff', boxShadow: '0 0 40px 14px rgba(127,246,255,.8)' }} />}
    <Stamp text={C.xrayStamp} at={a + 16} x={540} y={1420} bg={GOLD} px={72} rot={-4} />
  </>
  );
};

const WinShot: React.FC = () => {
  const f = useCurrentFrame();
  const w = n('c_win');
  return (
    <>
      <Scene file={C.pics.win} a={w} b={n('end') + 10} push={0.06} origin="60% 45%" shake={inR(f, w, w + 8) ? 6 : 0} />
      <Confetti at={w + 2} />
      <Stamp text={C.winStamp} at={w + 4} x={540} y={1330} bg={GOLD} px={78} rot={-5} />
      <Pill text={C.youPill} at={v.w1 + Math.round(D.w1 * 0.55)} x={540} y={1480} bg="#ff5c7a" px={64} rot={3} color="#fff" />
    </>
  );
};

export const SharkScenes: React.FC<{ variant: string }> = ({ variant }) => {
  useCut(SHARK_IDS[variant] ?? 'A');
  const f = useCurrentFrame();
  const ducked = (x: number) => ((t.spans as number[][]).some(([a, b]) => x >= a - 4 && x <= b + 6) ? 0.07 : 0.16);
  const counting = inR(f, n('c_count'), n('zero'));
  return (
    <AbsoluteFill style={{ background: '#0b1440' }}>
      <Show a={0} b={n('c_dad')}><Hook /></Show>
      <Show a={n('c_dad')} b={n('c_gma')}><DadShot /></Show>
      <Show a={n('c_gma')} b={n('c_fam')}><GrandmaShot /></Show>
      <Show a={n('c_fam')} b={C.twist ? n('c_count') : n('c_app')}><FamilyShot /></Show>
      <Show a={n('c_app')} b={C.twist ? n('c_win') : n('c_count')}><AppShot /></Show>
      <Show a={n('c_count')} b={C.twist ? n('c_app') : n('c_xray')}><CountShot /></Show>
      <Show a={n('c_xray')} b={n('c_win')}><XrayShot /></Show>
      <Show a={n('c_win')} b={C.more ? n('c_more') : n('end') + 10}><WinShot /></Show>
      {C.more && <Show a={n('c_more')} b={n('end')}><PhoneRun bg={C.pics.laugh} a={n('c_more')} b={n('end')} screens={C.more} cuts={[n('c_more'), v.e1 + Math.round(D.e1 * 0.3), v.e1 + Math.round(D.e1 * 0.55)]} /></Show>}

      {(['h1', 'h1a', 'h1c', 'h1b', 'f1', 'f2', 'x0', 'x1', 'r1', 'r3', 'w1', 'e1'] as const).map((id) => {
        const until = { h1: v.h1a ?? 0, h1a: v.h1c ?? 0, h1c: v.h1b ?? 0, h1b: v.h2 - 4, f1: n('you_chip'), f2: C.twist ? n('c_count') : n('c_app'), x0: v.x1 ?? 0, x1: C.twist ? n('c_win') : n('c_count'), r1: n('zero'), r3: n('c_win'), w1: C.more ? n('c_more') : n('end'), e1: n('end') }[id];
        const px = { h1: 96, h1a: 90, h1c: 90, h1b: 80, f1: 72, f2: 90, x0: 76, x1: 72, r1: C.twist || cut === 'EL' ? 62 : 80, r3: 64, w1: 76, e1: 72 }[id];
        if (id.startsWith('h1') && !C.opener) return null;
        if (!C.caps[id] || v[id] === undefined) return null;
        // "a | b | c" = one chunk at a time, each starting at its share of the spoken line
        const parts = C.caps[id].split(' | ');
        const words = parts.map((x) => x.split(' ').length);
        const total = words.reduce((x, y) => x + y, 0);
        let acc = 0;
        return parts.map((txt, j) => {
          const st = j === 0 ? v[id] : v[id] + Math.round((D[id] * acc) / total);
          acc += words[j];
          const nx = j === parts.length - 1 ? until : v[id] + Math.round((D[id] * acc) / total);
          return <Caption key={`${id}${j}`} text={txt} from={st} to={nx} px={C.lang === 'es' && px > 64 ? px - 6 : px} />;
        });
      })}

      <EndCard at={n('end')} question={C.endQ} lang={C.endLang} seed="t23-end" glow="#1d3f8f" audience={C.party ? 'dual' : 'family'} qpx={62} />

      {/* ── SOUND ── */}
      <Audio src={staticFile('music/blink_bed.wav')} volume={(x) => (inR(x, n('c_count'), n('zero') + 4) ? 0.03 : ducked(x))} name="score" />
      <Audio src={staticFile(`vo/${C.vo}.wav`)} volume={1} name="voice-over" />
      <Fx n="boom" at={0} v={0.45} />
      <Sfx name="whoosh" at={2} volume={0.35} />
      {[0, 1, 2, 3, 4].map((k) => <Fx key={`tk${k}`} n="tick2" at={v.h2 + k * 8} v={0.35} />)}
      <Sfx name="pop" at={n('c_dad')} volume={0.45} />
      <Sfx name="ding" at={v.d1 + Math.round(D.d1 * 0.45)} volume={0.55} />
      <Sfx name="pop" at={n('c_gma')} volume={0.45} />
      <Fx n="rimshot" at={n('laugh')} v={0.7} />
      {[0, 3, 6, 9, 12].map((k) => <Fx key={`ch${k}`} n="thunk" at={n('chips') + k} v={0.45} />)}
      <Sfx name="coin" at={n('you_chip')} volume={0.7} />
      <Sfx name="whoosh" at={n('c_app')} volume={0.4} />
      <Sfx name="underdog" at={n('alert')} volume={0.75} />
      <Sfx name="drumroll" at={n('c_count')} volume={counting || f < n('c_count') ? 0.55 : 0.55} />
      <Fx n="boom" at={n('zero')} v={0.8} />
      <Sfx name="reveal" at={n('zero') + 2} volume={0.6} />
      {C.last ? null : C.under ? <Fx n="splash" at={n('c_xray')} v={0.35} /> : <Sfx name="whoosh" at={n('c_xray')} volume={0.45} />}
      <Sfx name="fanfare" at={n('c_win')} volume={0.55} />
      <Sfx name="coin" at={v.w1 + Math.round(D.w1 * 0.55)} volume={0.7} />
      {C.more && <Sfx name="whoosh" at={n('c_more')} volume={0.45} />}
      {C.opener?.beats && C.opener.beats.slice(1).map((x, i) => <Sfx key={`ob${i}`} name="pop" at={v[x.id] + Math.round((x.frac ?? 0) * D[x.id]) - 2} volume={0.45} />)}
    </AbsoluteFill>
  );
};
