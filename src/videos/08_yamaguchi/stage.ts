// STAGE - "He Survived TWO Atomic Bombs" (Tsutomu Yamaguchi). Skill: ricks-clips.
// Locations far apart: A Hiroshima street x=0, B burning city+train x=120,
// C Nagasaki office x=240, D two-cities memorial x=360. Voice is master clock (timeline.ts).
import {TOTAL, shotAt, cl, ease} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  shot: string; t: number; lf: number; cloudA: number; cloudB: number; fall: number; fire: number; trainX: number; flashK: number};
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = f / 30, P: PersonP[] = [], things: Things = {};
  let cloudA = 0, cloudB = 0, fall = 0, fire = 0, trainX = 120 - 26, flashK = 0;
  if (s.name === 'hook') { cloudA = ease(lf / 25); cloudB = ease((lf - 70) / 25); }
  if (s.name === 'blast') { cloudA = ease((t - 11.75) / 1.6); fall = ease((t - 12.0) / 1.4); fire = ease((t - 12.2) / 1.2); flashK = t >= 11.72 && t < 12.2 ? 1 - (t - 11.72) / 0.48 : 0; }
  if (s.name === 'hurt' || s.name === 'crawl' || s.name === 'train') { cloudA = 1; fall = 1; fire = 1; }
  if (s.name === 'train') trainX = lerp(120 - 24, 120 + 3.5, ease(lf / Math.max(1, s.len - 12)));
  if (s.name === 'flash') { cloudB = ease((t - 32.15) / 1.5); flashK = t >= 32.05 && t < 32.5 ? 1 - (t - 32.05) / 0.45 : 0; }
  if (s.name === 'survived' || s.name === 'old' || s.name === 'end') { cloudA = 1; cloudB = 1; }
  switch (s.name) {
    case 'hook':
      P.push({who: 'babu', p: [-1.4, 0, 0.4], ...seq(lf, [[0, 'present', 'proud'], [95, 'point', 'surprised']]), gaze: 'cam'});
      P.push({who: 'gramin1', p: [-4.2, 0, -1.2], act: 'idle', expr: 'neutral', bg: true});
      P.push({who: 'patni', p: [4.0, 0, -0.8], act: 'idle', expr: 'happy', bg: true});
      break;
    case 'hiroshima': {
      const k = ease(lf / 130);
      P.push({who: 'babu', p: [lerp(-1.4, 0.2, k), 0, lerp(0.4, 0, k)], ...seq(lf, [[0, 'point', 'surprised'], [18, 'walk', 'happy'], [135, 'present', 'proud']]), gaze: 'cam'});
      P.push({who: 'gramin1', p: [-4.2 + lf * 0.006, 0, -1.2], ...seq(lf, [[0, 'idle', 'neutral'], [12, 'walk', 'neutral']]), bg: true});
      P.push({who: 'patni', p: [4.0 - lf * 0.005, 0, -0.8], ...seq(lf, [[0, 'idle', 'happy'], [12, 'walk', 'happy']]), bg: true});
      P.push({who: 'gramin3', p: [6.2, 0, -2.2], act: 'idle', expr: 'neutral', bg: true});
      break; }
    case 'blast':
      P.push({who: 'babu', p: [0.2 - ease((t - 11.75) / 0.5) * 0.5, 0, 0.25], ...seq(lf, [[0, 'present', 'happy'], [13, 'point', 'surprised'], [45, 'slump', 'worried']]), gaze: [-13, 6, -24]});
      P.push({who: 'gramin1', p: [-3.4, 0, -1.2], ...seq(lf, [[0, 'walk', 'neutral'], [15, 'slump', 'worried']]), bg: true});
      P.push({who: 'patni', p: [3.3, 0, -0.8], ...seq(lf, [[0, 'walk', 'happy'], [15, 'slump', 'surprised']]), bg: true});
      break;
    case 'hurt':
      P.push({who: 'babu', p: [-0.3, 0, 0.3], ...seq(lf, [[0, 'slump', 'tired'], [55, 'tired', 'sad'], [105, 'present', 'proud']]), gaze: 'cam', sweat: lf < 100});
      P.push({who: 'gramin1', p: [-3.4, 0, -1.2], act: 'slump', expr: 'tired', bg: true});
      P.push({who: 'patni', p: [3.3, 0, -0.8], act: 'tired', expr: 'sad', bg: true});
      break;
    case 'crawl': {
      const k = ease(lf / Math.max(1, s.len - 6));
      P.push({who: 'babu', p: [lerp(114.5, 118.6, k), 0, 1.6], act: 'tiredWalk', expr: 'tired', sweat: true});
      P.push({who: 'gramin2', p: [115.8, 0, -1.4], act: 'tired', expr: 'sad', bg: true});
      break; }
    case 'train': {
      const k = ease(lf / 55);
      P.push({who: 'babu', p: [lerp(118.6, 120.8, k), 0, lerp(1.6, 1.1, k)], ...seq(lf, [[0, 'tiredWalk', 'tired'], [58, 'present', 'happy']]), gaze: 'cam'});
      P.push({who: 'gramin2', p: [115.8, 0, -1.4], ...seq(lf, [[0, 'tired', 'sad'], [60, 'wave', 'happy']]), bg: true});
      things.placards = [{p: [124.6, 1.7, -0.6], text: 'NAGASAKI'}];
      break; }
    case 'office':
      P.push({who: 'babu', p: [238.4, 0, 0.2], ...seq(lf, [[0, 'talk', 'worried'], [40, 'point', 'surprised']]), gaze: [241.8, 1.2, -0.6]});
      P.push({who: 'magee', p: [241.8, 0, -0.6], ...seq(lf, [[0, 'cross', 'neutral'], [45, 'shrug', 'smirk']]), gaze: [238.4, 1.2, 0.2]});
      break;
    case 'boss':
      P.push({who: 'babu', p: [238.4, 0, 0.2], ...seq(lf, [[0, 'slump', 'sad'], [70, 'point', 'worried']]), gaze: [241.8, 1.2, -0.6]});
      P.push({who: 'magee', p: [241.8, 0, -0.6], ...seq(lf, [[0, 'shrug', 'smirk'], [20, 'bounce', 'happy'], [60, 'present', 'smug'], [100, 'cross', 'smirk']]), gaze: [238.4, 1.2, 0.2]});
      break;
    case 'flash':
      P.push({who: 'babu', p: [238.4, 0, 0.2], ...seq(lf, [[0, 'point', 'worried'], [52, 'point', 'surprised'], [85, 'slump', 'tired']]), gaze: [240, 3.2, -6]});
      P.push({who: 'magee', p: [241.8, 0, -0.6], ...seq(lf, [[0, 'cross', 'smirk'], [52, 'shrug', 'surprised'], [85, 'slump', 'worried']]), gaze: [240, 3.2, -6]});
      break;
    case 'survived':
      P.push({who: 'babu', p: [360, 0, 0.4], ...seq(lf, [[0, 'slump', 'tired'], [35, 'present', 'proud']]), gaze: 'cam'});
      P.push({who: 'gramin4', p: [356.8, 0, -0.6], act: 'idle', expr: 'neutral', bg: true});
      P.push({who: 'gramin5', p: [363.4, 0, -0.4], act: 'idle', expr: 'happy', bg: true});
      break;
    case 'old':
      P.push({who: 'magee', p: [360, 0, 0.4], ...seq(lf, [[0, 'present', 'proud'], [80, 'wave', 'happy']]), gaze: 'cam'});
      P.push({who: 'kid', p: [362.0, 0, 0.7], ...seq(lf, [[0, 'bounce', 'happy'], [90, 'cheer', 'happy']]), gaze: 'cam'});
      things.placards = [{p: [354.6, 1.8, -1.6], text: 'HIROSHIMA'}, {p: [365.6, 1.8, -1.6], text: 'NAGASAKI'}];
      break;
    case 'end':
      P.push({who: 'magee', p: [360, 0, 0.4], ...seq(lf, [[0, 'wave', 'happy'], [25, 'present', 'proud'], [95, 'cheer', 'happy']]), gaze: 'cam'});
      P.push({who: 'kid', p: [362.0, 0, 0.7], ...seq(lf, [[0, 'cheer', 'happy']]), expr: 'happy', gaze: 'cam'});
      things.placards = [{p: [354.6, 1.8, -1.6], text: 'HIROSHIMA'}, {p: [365.6, 1.8, -1.6], text: 'NAGASAKI'}];
      break;
    default:
      P.push({who: 'babu', p: [0, 0, 0], act: 'idle', expr: 'neutral', gaze: 'cam'});
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things, clock: 8.15 + t / 600, nStoryCars: 0,
    shot: s.name, t, lf, cloudA: cl(cloudA), cloudB: cl(cloudB), fall: cl(fall), fire: cl(fire), trainX, flashK: cl(flashK)};
}
