// The list of reels. Each <Composition> is one video you can preview and render.
import { Composition, Folder } from 'remotion';
import { cookieFaceDuration, CookieFace, cookieFaceSchema, type CookieFaceProps } from './reels/CookieFace';
import { loadBrandFonts } from './brand/Fonts';
import { VIDEO } from './brand/theme';
import {
  DEMO_DURATION, DEMO_TIMELINE, DemoReel, demoReelSchema, EndScene, FaceOffScene, Hook, WheelScene, WinScene,
} from './reels/DemoReel';
import {
  FILMU_DURATION, FILMU_TIMELINE, FilmUReel, filmUSchema, type FilmUProps,
  HookScene, ClipAScene, ClipBScene, ClipCScene, FilmUEndScene,
} from './reels/FilmU';

import { CalibGroupPop, CalibPushIn, CalibStaccato } from './reels/Calibration';
import { CAST_TEST_DURATION, CastTest } from './reels/CastTest';
import { FILMU_CAST_DURATION, FILMU_CAST_VARIANTS, FilmUCast } from './reels/FilmUCast';
import { WATER_DURATION, WATER_VARIANTS, WaterCup } from './reels/WaterCup';
import { PARTY_DURATION, PARTY_VARIANTS, PartyFlip } from './reels/PartyFlip';
import { STARE_VARIANTS, StareDown } from './reels/StareDown';
import { ALPHA_DURATION, ALPHA_VARIANTS, AlphabetRace } from './reels/AlphabetRace';
import { BLINK_DURATION, BLINK_VARIANTS, BlinkGuess } from './reels/BlinkGuess';
import { BLINK_SCENE_IDS, BlinkScenes } from './reels/BlinkScenes';
import { CUP_IDS, CupScenes, cupTotal } from './reels/CupScenes';
import { PIZZA_IDS, ColdPizza, PIZZA_TOTAL } from './reels/ColdPizza';
import { POKER_IDS, PokerFace, POKER_TOTAL } from './reels/PokerFace';
import { SEARCH_IDS, SearchHistory, SEARCH_TOTAL } from './reels/SearchHistory';
import { ExScenes, EX_IDS, exTotal } from './reels/ExScenes';
import { TOWER_IDS, TowerScenes, TOWER_TOTALS } from './reels/TowerScenes';
import { POPCORN_IDS, PopcornScenes, POPCORN_TOTALS } from './reels/PopcornScenes';
import { SHARK_IDS, SharkScenes, SHARK_TOTALS } from './reels/SharkScenes';
import { P3D_IDS, Party3D, P3D_TOTALS } from './reels/Party3D';
import { U3_ID, U3_TOTAL, U3InThisPartyGame } from './reels/u3d/U3InThisPartyGame';
import { U1_ID, U1_TOTAL, U1CircleOfDoubters } from './reels/u3d/U1CircleOfDoubters';
import { U2_ID, U2_TOTAL, U2HereItsSam } from './reels/u3d/U2HereItsSam';
import { U4_ID, U4_TOTAL, U4BackItOrDoubtIt } from './reels/u3d/U4BackItOrDoubtIt';
import { U5NobodyBetsOn, U5_ID, U5_TOTAL } from './reels/u3d/U5NobodyBetsOn';
import { U6UnaRondaMas, U6_ID, U6_TOTAL } from './reels/u3d/U6UnaRondaMas';
import { U7ThinkAboutIt, U7_ID, U7_TOTAL } from './reels/u3d/U7ThinkAboutIt';
import { U8SheWarnedThem, U8_ID, U8_TOTAL } from './reels/u3d/U8SheWarnedThem';
import { U9ByRoundFive, U9_ID, U9_TOTAL } from './reels/u3d/U9ByRoundFive';
import { U10HowToPlay, U10_ID, U10_TOTAL } from './reels/u3d/U10HowToPlay';
import { U11CircleExplodes, U11_ID, U11_TOTAL } from './reels/u3d/U11CircleExplodes';
import { U12TresPasos, U12_ID, U12_TOTAL } from './reels/u3d/U12TresPasos';
import { U13StopPlaying, U13_ID, U13_TOTAL } from './reels/u3d/U13StopPlaying';
import { U14YourSign, U14_ID, U14_TOTAL } from './reels/u3d/U14YourSign';
import { U15SecretOdds, U15_ID, U15_TOTAL } from './reels/u3d/U15SecretOdds';
import { U16EstaNoche, U16_ID, U16_TOTAL } from './reels/u3d/U16EstaNoche';
import { U17TipsyImpressions, U17_ID, U17_TOTAL } from './reels/u3d/U17TipsyImpressions';
import { U18CupRace, U18_ID, U18_TOTAL } from './reels/u3d/U18CupRace';
import { U19ClubNight, U19_ID, U19_TOTAL } from './reels/u3d/U19ClubNight';
import { U20InYourGroup, U20_ID, U20_TOTAL } from './reels/u3d/U20InYourGroup';
import { U21PovBest, U21_ID, U21_TOTAL } from './reels/u3d/U21PovBest';
import { U22TopThree, U22_ID, U22_TOTAL } from './reels/u3d/U22TopThree';
import { U23PartOne, U23_ID, U23_TOTAL } from './reels/u3d/U23PartOne';
import { U24TrashTalk, U24_ID, U24_TOTAL } from './reels/u3d/U24TrashTalk';
import { T45_COMPS, T45_TOTAL } from './reels/u3d/T45BlindPour';
import { T47_COMPS, T47_TOTAL } from './reels/u3d/T47FaceOff';
import { SAM_IDS, SamScenes, samTotal } from './reels/SamScenes';
import { SNACK_DURATION, SNACK_VARIANTS, SnackGuess } from './reels/SnackGuess';
import { STRAIGHT_DURATION, STRAIGHT_VARIANTS, StraightFace } from './reels/StraightFace';

loadBrandFonts();

const v = { fps: VIDEO.fps, width: VIDEO.width, height: VIDEO.height };

const R1_PROPS: FilmUProps = { hook: 'This game might ruin our friendship.', showSafeZones: false, clipATrim: 0 };
const R2_PROPS: FilmUProps = { hook: 'Nobody bet on her.', showSafeZones: false, clipATrim: 0 };
const R3_PROPS: FilmUProps = { hook: 'Everyone backs the favourite.\nWhoever backs the underdog wins ×3.', showSafeZones: false, clipATrim: 0 };

export const Root: React.FC = () => (
  <>
    {/* ── Test 1 (hooks): Film U built in code with the ChatGPT cast. Plan: reel-research/tests/TEST1_hooks.md ── */}
    <Folder name="Test1-Hooks">
      {Object.keys(FILMU_CAST_VARIANTS).map((id) => (
        <Composition key={id} id={id} component={FilmUCast} durationInFrames={FILMU_CAST_DURATION} {...v} defaultProps={{ variant: id }} />
      ))}
    </Folder>
    {/* ── Test 16 (hook-first, family / game night, Classic): Turns round "Name breakfast foods", cold pizza; A = female narrator (af_heart), B = male narrator (am_michael). Plan: reel-research/tests/TEST16_coldpizza.md ── */}
    {/* ── Test 20 (13 Dec): "search history" party / pregame reel; A = comment ask, B = send ask (DESIRE D-T5) ── */}
    <Folder name="Test20-SearchHistory">
      {Object.keys(SEARCH_IDS).map((id) => (
        <Composition key={id} id={id} component={SearchHistory} durationInFrames={SEARCH_TOTAL} {...v} defaultProps={{ variant: id }} />
      ))}
    </Folder>
    {/* ── Test 19 (12 Dec): "poker face" family reel; A = story hook, B = "In this game…" opener (voiced) ── */}
    <Folder name="Test19-PokerFace">
      {Object.keys(POKER_IDS).map((id) => (
        <Composition key={id} id={id} component={PokerFace} durationInFrames={POKER_TOTAL} {...v} defaultProps={{ variant: id }} />
      ))}
    </Folder>
    <Folder name="Test16-ColdPizza">
      {Object.keys(PIZZA_IDS).map((id) => (
        <Composition key={id} id={id} component={ColdPizza} durationInFrames={PIZZA_TOTAL} {...v} defaultProps={{ variant: id }} />
      ))}
    </Folder>
    {/* ── Test 17 (11 Dec): "who knows Sam?" hook-first rebuild of Test 13; A = tag ending, B = "how to get it" ending ── */}
    {/* ── Test 18 (party, owner OK 11 Dec): "text your ex"; the HOOK is the variable (A card / B bet / C shock). Plan: reel-research/tests/TEST18_textyourex.md ── */}
    {/* ── Test 21 (party, 13 Dec): "cup tower"; the FIRST 2 SECONDS are the variable. Plan: reel-research/tests/TEST21_firsttwo.md ── */}
    <Folder name="Test21-CupTower">
      {Object.keys(TOWER_IDS).map((id) => (
        <Composition key={id} id={id} component={TowerScenes} durationInFrames={TOWER_TOTALS[id]} {...v} defaultProps={{ variant: id }} />
      ))}
    </Folder>
    {/* ── Test 22 (family, 14 Dec): "popcorn catch"; WHAT HAPPENS AT SECOND 4 is the variable. Plan: reel-research/tests/TEST22_fourseconds.md ── */}
    <Folder name="Test22-PopcornCatch">
      {Object.keys(POPCORN_IDS).map((id) => (
        <Composition key={id} id={id} component={PopcornScenes} durationInFrames={POPCORN_TOTALS[id]} {...v} defaultProps={{ variant: id }} />
      ))}
    </Folder>
    <Folder name="Test23-SharkBones">
      {Object.keys(SHARK_IDS).map((id) => (
        <Composition key={id} id={id} component={SharkScenes} durationInFrames={SHARK_TOTALS[id]} {...v} defaultProps={{ variant: id }} />
      ))}
    </Folder>
    <Folder name="U-CompetitorReplicas">
      <Composition id={U3_ID} component={U3InThisPartyGame} durationInFrames={U3_TOTAL} {...v} />
      <Composition id={U1_ID} component={U1CircleOfDoubters} durationInFrames={U1_TOTAL} {...v} />
      <Composition id={U2_ID} component={U2HereItsSam} durationInFrames={U2_TOTAL} {...v} />
      <Composition id={U4_ID} component={U4BackItOrDoubtIt} durationInFrames={U4_TOTAL} {...v} />

      <Composition id={U5_ID} component={U5NobodyBetsOn} durationInFrames={U5_TOTAL} {...v} />


      <Composition id={U6_ID} component={U6UnaRondaMas} durationInFrames={U6_TOTAL} {...v} />



      <Composition id={U7_ID} component={U7ThinkAboutIt} durationInFrames={U7_TOTAL} {...v} />




      <Composition id={U8_ID} component={U8SheWarnedThem} durationInFrames={U8_TOTAL} {...v} />
      <Composition id={U9_ID} component={U9ByRoundFive} durationInFrames={U9_TOTAL} {...v} />
      <Composition id={U10_ID} component={U10HowToPlay} durationInFrames={U10_TOTAL} {...v} />
      <Composition id={U11_ID} component={U11CircleExplodes} durationInFrames={U11_TOTAL} {...v} />
      <Composition id={U12_ID} component={U12TresPasos} durationInFrames={U12_TOTAL} {...v} />
      <Composition id={U13_ID} component={U13StopPlaying} durationInFrames={U13_TOTAL} {...v} />
      <Composition id={U14_ID} component={U14YourSign} durationInFrames={U14_TOTAL} {...v} />
      <Composition id={U15_ID} component={U15SecretOdds} durationInFrames={U15_TOTAL} {...v} />
      <Composition id={U16_ID} component={U16EstaNoche} durationInFrames={U16_TOTAL} {...v} />
      <Composition id={U17_ID} component={U17TipsyImpressions} durationInFrames={U17_TOTAL} {...v} />
      <Composition id={U18_ID} component={U18CupRace} durationInFrames={U18_TOTAL} {...v} />
      <Composition id={U19_ID} component={U19ClubNight} durationInFrames={U19_TOTAL} {...v} />
      <Composition id={U20_ID} component={U20InYourGroup} durationInFrames={U20_TOTAL} {...v} />
      <Composition id={U21_ID} component={U21PovBest} durationInFrames={U21_TOTAL} {...v} />
      <Composition id={U22_ID} component={U22TopThree} durationInFrames={U22_TOTAL} {...v} />
      <Composition id={U23_ID} component={U23PartOne} durationInFrames={U23_TOTAL} {...v} />
      <Composition id={U24_ID} component={U24TrashTalk} durationInFrames={U24_TOTAL} {...v} />
      {T45_COMPS.map((c) => <Composition key={c.id} id={c.id} component={c.component} durationInFrames={T45_TOTAL(c.id)} {...v} />)}
      {T47_COMPS.map((c) => <Composition key={c.id} id={c.id} component={c.component} durationInFrames={T47_TOTAL(c.id)} {...v} />)}
    </Folder>
    <Folder name="Test35-Party3D">
      {Object.keys(P3D_IDS).map((id) => (
        <Composition key={id} id={id} component={Party3D} durationInFrames={P3D_TOTALS[id]} {...v} defaultProps={{ variant: id }} />
      ))}
    </Folder>
    <Folder name="Test18-TextYourEx">
      {Object.keys(EX_IDS).map((id) => (
        <Composition key={id} id={id} component={ExScenes} durationInFrames={exTotal(id)} {...v} defaultProps={{ variant: id }} />
      ))}
    </Folder>
    <Folder name="Test17-WhoKnowsSam">
      {Object.keys(SAM_IDS).map((id) => (
        <Composition key={id} id={id} component={SamScenes} durationInFrames={samTotal(id)} {...v} defaultProps={{ variant: id }} />
      ))}
    </Folder>
    {/* ── Test 15 (HOOK-FIRST, owner 10 Dec): steady-hand cup, party; A = 4 s tension hook (not an ad), B = "Pregame… or grandma's 80th?" direct hook. Plan: reel-research/tests/TEST15_hookfirst.md ── */}
    <Folder name="Test15-HookFirst">
      {Object.keys(CUP_IDS).map((id) => (
        <Composition key={id} id={id} component={CupScenes} durationInFrames={cupTotal(id)} {...v} defaultProps={{ variant: id }} />
      ))}
    </Folder>
    {/* ── Test 14 (name tag, cast, party-led pregame): straight-face duel; no tag vs "Underdog · free app" tag from 5 s. Plan: reel-research/tests/TEST14_nametag.md ── */}
    <Folder name="Test14-StraightFace">
      {Object.keys(STRAIGHT_VARIANTS).map((id) => (
        <Composition key={id} id={id} component={StraightFace} durationInFrames={STRAIGHT_DURATION} {...v} defaultProps={{ variant: id }} />
      ))}
    </Folder>
    {/* ── Test 13 (opener, cast): Know Your Friends "who knows Sam better?"; story hook / "In this game…" / story hook + promise. Plan: reel-research/tests/TEST13_opener.md ── */}
    <Folder name="Test13-Opener">
      {Object.keys(SNACK_VARIANTS).map((id) => (
        <Composition key={id} id={id} component={SnackGuess} durationInFrames={SNACK_DURATION} {...v} defaultProps={{ variant: id }} />
      ))}
    </Folder>
    {/* ── Test 12 (perspective, cast): closest-number trivia; narrator / backer POV / underdog POV x big title / native bar. Plan: reel-research/tests/TEST12_perspective.md ── */}
    <Folder name="Test12-Perspective">
      {Object.keys(BLINK_VARIANTS).map((id) => (
        <Composition key={id} id={id} component={BlinkGuess} durationInFrames={BLINK_DURATION} {...v} defaultProps={{ variant: id }} />
      ))}
    </Folder>
    {/* ── Test 12 day 2, SCENES look (owner, 9 Dec): same story/voice, real places + shot changes ── */}
    <Folder name="Test12-Scenes">
      {Object.keys(BLINK_SCENE_IDS).map((id) => (
        <Composition key={id} id={id} component={BlinkScenes} durationInFrames={BLINK_DURATION} {...v} defaultProps={{ variant: id }} />
      ))}
    </Folder>
    {/* ── Test 11 (viewer invite, cast): alphabet-backwards race; none / play along / place a bet. Plan: reel-research/tests/TEST11_invite.md ── */}
    <Folder name="Test11-Invite">
      {Object.keys(ALPHA_VARIANTS).map((id) => (
        <Composition key={id} id={id} component={AlphabetRace} durationInFrames={ALPHA_DURATION} {...v} defaultProps={{ variant: id }} />
      ))}
    </Folder>
    {/* ── Test 10 (length, cast): the same stare-down story at 22 / 29 / 38 s. Plan: reel-research/tests/TEST10_length.md ── */}
    <Folder name="Test10-Length">
      {Object.entries(STARE_VARIANTS).map(([id, c]) => (
        <Composition key={id} id={id} component={StareDown} durationInFrames={c.total} {...v} defaultProps={{ variant: id }} />
      ))}
    </Folder>
    {/* ── Test 9 (party): points vs sips, and leading with drinking. Organic only, 18+. Plan: reel-research/tests/TEST9_party.md ── */}
    <Folder name="Test9-Party">
      {Object.keys(PARTY_VARIANTS).map((id) => (
        <Composition key={id} id={id} component={PartyFlip} durationInFrames={PARTY_DURATION} {...v} defaultProps={{ variant: id }} />
      ))}
    </Folder>
    {/* ── Test 8 (water wall sit): when do we answer "does she spill?". Plan: reel-research/tests/TEST8_water.md ── */}
    <Folder name="Test8-Water">
      {Object.keys(WATER_VARIANTS).map((id) => (
        <Composition key={id} id={id} component={WaterCup} durationInFrames={WATER_DURATION} {...v} defaultProps={{ variant: id }} />
      ))}
    </Folder>

    {/* ── Film U: R1, R2, R3 (same footage, different hooks) ── */}
    <Composition id="R1" component={FilmUReel} durationInFrames={FILMU_DURATION} {...v}
      schema={filmUSchema} defaultProps={R1_PROPS} />
    <Composition id="R2" component={FilmUReel} durationInFrames={FILMU_DURATION} {...v}
      schema={filmUSchema} defaultProps={R2_PROPS} />
    <Composition id="R3" component={FilmUReel} durationInFrames={FILMU_DURATION} {...v}
      schema={filmUSchema} defaultProps={R3_PROPS} />
    <Folder name="FilmU-Scenes">
      <Composition id="FilmU-1-Hook" component={() => <HookScene text={R1_PROPS.hook} />}
        durationInFrames={FILMU_TIMELINE.hook} {...v} />
      <Composition id="FilmU-2-ClipA" component={() => <ClipAScene trim={0} />}
        durationInFrames={FILMU_TIMELINE.clipA} {...v} />
      <Composition id="FilmU-3-ClipB" component={ClipBScene}
        durationInFrames={FILMU_TIMELINE.clipB} {...v} />
      <Composition id="FilmU-4-ClipC" component={ClipCScene}
        durationInFrames={FILMU_TIMELINE.clipC} {...v} />
      <Composition id="FilmU-5-End" component={FilmUEndScene}
        durationInFrames={FILMU_TIMELINE.end} {...v} />
    </Folder>

    {/* ── DemoReel (animated avatars) ── */}
    <Composition id="DemoReel" component={DemoReel} durationInFrames={DEMO_DURATION} {...v}
      schema={demoReelSchema} defaultProps={{ showSafeZones: false }} />
    <Folder name="DemoReel-Scenes">
      <Composition id="Demo-1-Hook" component={Hook} durationInFrames={DEMO_TIMELINE.hook} {...v} />
      <Composition id="Demo-2-Wheel" component={WheelScene} durationInFrames={DEMO_TIMELINE.wheel} {...v} />
      <Composition id="Demo-3-FaceOff" component={FaceOffScene} durationInFrames={DEMO_TIMELINE.faceoff} {...v} />
      <Composition id="Demo-4-Win" component={WinScene} durationInFrames={DEMO_TIMELINE.win} {...v} />
      <Composition id="Demo-5-End" component={EndScene} durationInFrames={DEMO_TIMELINE.end} {...v} />
    </Folder>
    <Folder name="Calibration">
      <Composition id="Calib-GroupPop" component={CalibGroupPop} durationInFrames={60} {...v} />
      <Composition id="Calib-Staccato" component={CalibStaccato} durationInFrames={120} {...v} />
      <Composition id="Calib-PushIn" component={CalibPushIn} durationInFrames={90} {...v} />
      <Composition id="Calib-CastRig" component={CastTest} durationInFrames={CAST_TEST_DURATION} {...v} />
    </Folder>
    <Folder name="CookieFace">
      {(['A', 'B', 'C', 'D1', 'D2'] as const).map((variant) => (
        <Composition key={variant} id={`CookieFace-${variant}`} component={CookieFace} schema={cookieFaceSchema}
          durationInFrames={cookieFaceDuration(variant)} {...v}
          defaultProps={{ variant, useFootage: false, showSafeZones: false } satisfies CookieFaceProps} />
      ))}
    </Folder>
  </>
);
