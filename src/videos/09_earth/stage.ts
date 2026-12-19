// STAGE - Grimwood "What If Earth Stopped for 1 Second?" Skill: ricks-clips.
// Locations far apart: A space/Earth x=0, B city x=120, C cars x=240, D buildings x=360,
// E ocean x=480, F you/speed x=600, G water wall x=720, H wind street x=840,
// I ruined street x=960, J hill x=1080 (slow/days/end). Voice is master clock (timeline.ts).
// Hero = youngman (orange vest = the one colour accent) in every scene.
import {TOTAL, shotAt, cl, ease} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  shot: string; t: number; lf: number;
  freeze: number; flung: number; slide: number; waveK: number; windK: number;
  tiltK: number; ruinK: number; clockK: number; calK: number; tremor: number; earthSpin: number};
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = f / 30, P: PersonP[] = [], things: Things = {};
  // event keys on the voice clock: "stopped" 0.63, "You" 2.39, "froze" 8.36, wall 14.71,
  // wind 17.28, "started again" ~22.2, strange part 24.80, days 30.72, too late 38.3
  const freeze = ease((t - 0.63) / 0.25);
  const flung = s.name === 'hook' ? ease((t - 2.39) / 1.0) : 0;
  const slide = s.name === 'city' ? ease((t - 8.36) / 1.9) : 0;
  const waveK = s.name === 'wall' ? ease((t - 14.71) / 2.1) : s.name === 'oceans' ? ease(lf / 18) : 0;
  const windK = s.name === 'wind' ? ease((t - 17.28) / 0.9) : 0;
  const tiltK = s.name === 'buildings' ? ease(lf / 16) : s.name === 'restart' ? 1 : 0;
  const ruinK = s.name === 'restart' ? ease((t - 22.2) / 1.2) : 0;
  const clockK = (s.name === 'slow' || s.name === 'days' || s.name === 'end') ? ease((t - 24.8) / 1.4) : freeze;
  const calK = s.name === 'days' ? ease(lf / 70) : 0;
  const tremor = s.name === 'end' && t > 37.6 ? Math.sin(f * 1.7) * 0.03 * ease((t - 37.6) / 0.8) : 0;
  const earthSpin = t < 0.63 ? t * 1.5 : s.name === 'restart' || s.name === 'end' ? 0.95 + Math.max(0, t - 22.2) * 0.55 : 0.95;
  switch (s.name) {
    case 'hook':
      P.push({who: 'youngman', p: [lerp(-1.3, 2.2, flung), 0, 0.4],
        ...seq(lf, [[0, 'wave', 'happy'], [19, 'point', 'surprised'], [72, 'cheer', 'shock']]), gaze: 'cam'});
      break;
    case 'city': {
      const dx = slide * 3.6;
      P.push({who: 'youngman', p: [118.4 + dx, 0, 0.4],
        ...seq(lf, [[0, 'idle', 'neutral'], [55, 'point', 'surprised'], [140, 'cheer', 'shock']]), gaze: 'cam'});
      P.push({who: 'gramin1', p: [115.6 + dx * 0.9, 0, -1.1], act: slide > 0.1 ? 'slump' : 'walk', expr: slide > 0.1 ? 'shock' : 'neutral', bg: true});
      P.push({who: 'patni', p: [122.6 + dx * 0.85, 0, -0.7], act: slide > 0.1 ? 'cheer' : 'idle', expr: slide > 0.1 ? 'surprised' : 'happy', bg: true});
      break; }
    case 'cars':
      P.push({who: 'youngman', p: [237.7, 0, 0.7], act: 'point', expr: 'shock', gaze: [241.5, 1.8, -1.5]});
      P.push({who: 'gramin4', p: [235.2, 0, -0.9], act: 'slump', expr: 'worried', bg: true});
      break;
    case 'buildings':
      P.push({who: 'youngman', p: [357.7, 0, 0.7], act: 'point', expr: 'shock', gaze: [361.5, 3.4, -6]});
      P.push({who: 'gramin5', p: [355.4, 0, -0.8], act: 'cheer', expr: 'surprised', bg: true});
      break;
    case 'oceans':
      P.push({who: 'youngman', p: [477.7, 0, 0.9], act: 'point', expr: 'surprised', gaze: [482, 2.2, -5]});
      P.push({who: 'kid', p: [475.6, 0, 0.2], act: 'bounce', expr: 'happy', bg: true});
      break;
    case 'you': {
      const k = ease(lf / Math.max(1, s.len - 4));
      P.push({who: 'youngman', p: [lerp(598.4, 601.6, k), 0, 0.4], act: 'cheer', expr: 'shock', gaze: 'cam'});
      break; }
    case 'wall': {
      const dx = waveK * 2.6;
      P.push({who: 'youngman', p: [717.4 + dx, 0, 0.7], act: 'cheer', expr: 'shock', gaze: 'cam'});
      P.push({who: 'gramin1', p: [714.8 + dx * 0.9, 0, -1.0], act: 'tiredWalk', expr: 'worried', bg: true});
      P.push({who: 'patni', p: [720.8 + dx * 0.8, 0, -0.6], act: 'cheer', expr: 'surprised', bg: true});
      break; }
    case 'wind': {
      const sway = Math.sin(f * 0.45) * 0.09 * windK;
      P.push({who: 'youngman', p: [840.7 + sway, 0, 0.4], act: 'pull', expr: 'worried', gaze: [842.1, 1.6, 0.2]});
      P.push({who: 'gramin2', p: [837.6 + windK * 1.8, 0, -1.0], act: 'slump', expr: 'shock', bg: true});
      P.push({who: 'gramin3', p: [844.6 + windK * 1.2, 0, -0.8], act: 'cheer', expr: 'surprised', bg: true});
      break; }
    case 'restart':
      P.push({who: 'youngman', p: [960, 0, 0.7], sit: true,
        ...seq(lf, [[0, 'slump', 'tired'], [70, 'lookSide', 'worried'], [95, 'present', 'sad']]), gaze: 'cam'});
      P.push({who: 'gramin1', p: [956.8, 0, -0.9], act: 'tired', expr: 'sad', bg: true});
      P.push({who: 'patni', p: [963.4, 0, -0.7], act: 'slump', expr: 'worried', bg: true});
      break;
    case 'slow':
      P.push({who: 'youngman', p: [1080, 0, 0.4],
        ...seq(lf, [[0, 'present', 'surprised'], [60, 'think', 'neutral'], [125, 'point', 'worried']]), gaze: 'cam'});
      break;
    case 'days':
      P.push({who: 'youngman', p: [1080, 0, 0.4],
        ...seq(lf, [[0, 'point', 'worried'], [35, 'think', 'neutral'], [70, 'point', 'surprised']]), gaze: [1083.4, 2.4, -2.5]});
      break;
    case 'end':
      P.push({who: 'youngman', p: [1080 + tremor, 0, 0.4],
        ...seq(lf, [[0, 'point', 'surprised'], [30, 'present', 'neutral'], [70, 'lookSide', 'worried'], [105, 'point', 'surprised']]), gaze: 'cam'});
      break;
    default:
      P.push({who: 'youngman', p: [0, 0, 0], act: 'idle', expr: 'neutral', gaze: 'cam'});
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things, clock: 8.15 + t / 600, nStoryCars: 0,
    shot: s.name, t, lf, freeze: cl(freeze), flung: cl(flung), slide: cl(slide), waveK: cl(waveK),
    windK: cl(windK), tiltK: cl(tiltK), ruinK: cl(ruinK), clockK: cl(clockK), calK: cl(calK),
    tremor, earthSpin};
}
