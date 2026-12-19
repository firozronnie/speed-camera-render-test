// CAMERA (03_CAMERA_GRAMMAR): one continuous take per location, push-in default, arc/pan travel
// between subjects on the narration word, never still (push creep every key), cuts only at
// location/time changes. Avg shot ~4s.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  cloudA: [[-8, 4.2, -19], [4.5, 4.5, 3]], cloudB: [[8, 4.2, -19], [4.5, 4.5, 3]],
  train: [[120, 1.6, -3.2], [7, 1.8, 1.6]], window: [[240, 2.6, -4.4], [3.4, 1.7, 0.5]],
  cities: [[360, 3.2, -6], [9, 4.5, 4]],
};
const MV = {move: 'arc' as const, lead: 0.4, dur: 1.05, smooth: 8};
export const TAKES: Take[] = [
  {name: 'hiroshima', why: 'hook two clouds -> street walk -> blast -> hurt, one travelling camera', keys: [
    K(R.hook, 'babu', 'FS', 14, 6, 44, {push: 1.08, smooth: 8}),
    K(T('hook', 'another'), ['babu', 'prop:cloudB'], 'WS', 6, 10, 46, {...MV, push: 1.05, occOK: true, ecu: true}),
    K(R.hiroshima, 'babu', 'FS', 24, 8, 42, {...MV, push: 1.05}),
    K(T('hiroshima', 'Hiroshima'), 'babu', 'MS', 10, 6, 40, {move: 'dolly', lead: 0.3, dur: 0.9, push: 1.07, smooth: 8}),
    K(R.blast, 'babu', 'MS', -14, 6, 40, {...MV, push: 1.04}),
    K(T('blast', 'exploded'), ['babu', 'prop:cloudA'], 'FS', -4, 8, 46, {move: 'arc', lead: 0.3, dur: 1.0, push: 1.06, occOK: true, smooth: 8}),
    K(R.hurt, 'babu', 'MCU', 16, 5, 38, {...MV, push: 1.08}),
    K(T('hurt', 'lived'), 'babu', 'MS', -18, 7, 40, {...MV, push: 1.06})]},
  {name: 'train', why: 'burning city crawl, arc to arriving train', keys: [
    K(R.crawl, 'babu', 'WS', 12, 10, 44, {push: 1.04, smooth: 0, track: 0}),
    K(R.train, 'babu', 'FS', -18, 6, 42, {...MV, push: 1.05}),
    K(T('train', 'Nagasaki'), 'prop:train', 'WS', 18, 10, 44, {...MV, push: 1.04, occOK: true})]},
  {name: 'office', why: 'office two-shot, push on boss laugh, pan to window flash', keys: [
    K(R.office, ['babu', 'magee'], 'MS', 14, 4, 42, {push: 1.06, smooth: 0}),
    K(R.boss, 'magee', 'MCU', -16, 5, 38, {...MV, push: 1.08}),
    K(T('boss', 'never'), 'babu', 'MCU', 18, 5, 38, {...MV, push: 1.06}),
    K(R.flash, 'prop:window', 'MS', 6, 4, 42, {move: 'pan', lead: 0.35, dur: 0.9, push: 1.07, occOK: true, smooth: 8}),
    K(T('flash', 'flash'), ['babu', 'magee'], 'FS', -10, 5, 42, {...MV, push: 1.05})]},
  {name: 'end', why: 'survived, old man, pull-back reveal two cities + two clouds', keys: [
    K(R.survived, 'babu', 'MS', 16, 7, 40, {push: 1.07, smooth: 0}),
    K(R.old, ['magee', 'kid'], 'FS', -14, 8, 42, {...MV, push: 1.05}),
    K(R.end, 'magee', 'MS', 12, 6, 40, {...MV, push: 1.05}),
    K(T('end', 'bombs'), 'prop:cities', 'WS', 0, 10, 46, {move: 'arc', lead: 0.4, dur: 1.4, push: 1.0, occOK: true, ecu: true, smooth: 8})]},
];
export const KICKS: Kick[] = [{t: 11.78, a: 0.55, z: 0.4}, {t: 32.1, a: 0.45, z: 0.35}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: 11.72, a: 0.92}, {t: 32.05, a: 0.9}];
