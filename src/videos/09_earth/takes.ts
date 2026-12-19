// CAMERA (03_CAMERA_GRAMMAR): one continuous take per location, push-in default, arc/pan travel
// on the narration word, never still (push creep every key), cuts only at location/beat changes.
// Beat cuts (Cars/Buildings/Oceans/You) are separate takes, one per word.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  earth: [[-2.4, 4, -10.5], [3.5, 3.5, 3]], speedo: [[120.9, 2.6, -2.4], [1.25, 1.6, 0.6]],
  tumbleCar: [[241.6, 1.7, -1.6], [2.2, 1.2, 1.2]], tiltTower: [[361.5, 3.6, -6.5], [2.6, 3.8, 2]],
  wave: [[482.5, 2.4, -6], [5, 3, 2.5]], wallWave: [[714, 3.2, -7], [6, 4, 3]],
  clockHill: [[1080, 3.6, -7.2], [3.1, 3, 2]], calendar: [[1082.2, 2.2, -2.6], [1.2, 1.5, 0.5]],
};
const MV = {move: 'arc' as const, lead: 0.4, dur: 1.0, smooth: 8};
export const TAKES: Take[] = [
  {name: 'space', why: 'Earth spins, freezes on stopped, whip with the flung hero', keys: [
    K(R.hook, 'youngman', 'WS', 8, 7, 46, {push: 1.08, smooth: 8}),
    K(T('hook', 'stopped'), 'youngman', 'WS', -10, 7, 46, {...MV, push: 1.07}),
    K(T('hook', 'You'), 'youngman', 'WS', 10, 6, 46, {move: 'arc', lead: 0.35, dur: 1.1, push: 1.08, smooth: 8})]},
  {name: 'city', why: 'golden city, speedometer, freeze-slide tracking dolly', keys: [
    K(R.city, 'youngman', 'FS', 14, 6, 44, {push: 1.06, smooth: 8}),
    K(T('city', 'thousand'), ['youngman', 'prop:speedo'], 'WS', -8, 7, 46, {...MV, push: 1.06, occOK: true}),
    K(T('city', 'froze'), 'youngman', 'FS', -16, 6, 42, {move: 'dolly', lead: 0.3, dur: 0.9, push: 1.07, smooth: 8}),
    K(T('city', 'flying'), 'youngman', 'MS', 14, 6, 40, {...MV, push: 1.06})]},
  {name: 'cars', why: 'beat cut: tumbling red car', keys: [
    K(R.cars, 'youngman', 'WS', 10, 7, 46, {push: 1.12, smooth: 4, occOK: true})]},
  {name: 'buildings', why: 'beat cut: tower tilts off foundation', keys: [
    K(R.buildings, 'youngman', 'WS', -8, 8, 46, {push: 1.1, smooth: 4, occOK: true})]},
  {name: 'oceans', why: 'beat cut: ocean surges with boat and fish', keys: [
    K(R.oceans, 'youngman', 'WS', 10, 8, 46, {push: 1.1, smooth: 4, occOK: true})]},
  {name: 'you', why: 'beat cut: hero flies at camera, shocked face', keys: [
    K(R.you, 'youngman', 'MS', 8, 5, 42, {push: 1.14, smooth: 0, track: 0, ecu: true})]},
  {name: 'wall', why: 'aerial sweep with the wall of water over the coast', keys: [
    K(R.wall, 'youngman', 'WS', 12, 10, 46, {push: 1.08, smooth: 8, occOK: true}),
    K(T('wall', 'continents'), 'youngman', 'FS', -14, 8, 42, {...MV, push: 1.07})]},
  {name: 'wind', why: 'low tracking with debris, hero clings to lamp post', keys: [
    K(R.wind, 'youngman', 'WS', 0, 8, 46, {push: 1.07, smooth: 8}),
    K(T('wind', 'hurricane'), 'youngman', 'MS', 16, 6, 40, {...MV, push: 1.08}),
    K(T('wind', 'apart'), 'youngman', 'MS', -10, 5, 42, {...MV, push: 1.06})]},
  {name: 'restart', why: 'slow pull-back reveal of cracked flooded street', keys: [
    K(R.restart, 'youngman', 'WS', 12, 8, 46, {push: 0.92, smooth: 8}),
    K(T('restart', 'damage'), 'youngman', 'WS', -12, 10, 46, {move: 'arc', lead: 0.4, dur: 1.4, push: 0.94, smooth: 8})]},
  {name: 'hill', why: 'calm hill: slow orbit, calendar flips, dusk closing push-in', keys: [
    K(R.slow, 'youngman', 'WS', 12, 8, 46, {push: 1.06, smooth: 8, occOK: true}),
    K(T('slow', 'slowing'), 'youngman', 'MS', -16, 7, 42, {...MV, dur: 1.3, push: 1.06}),
    K(R.days, ['youngman', 'prop:calendar'], 'FS', 12, 7, 44, {...MV, push: 1.07, occOK: true}),
    K(R.end, 'youngman', 'WS', -8, 10, 46, {...MV, dur: 1.4, push: 0.95}),
    K(T('end', 'whether'), 'youngman', 'MS', 10, 6, 42, {...MV, dur: 1.2, push: 1.1})]},
];
export const KICKS: Kick[] = [{t: 0.68, a: 0.4, z: 0.3}, {t: 8.4, a: 0.45, z: 0.35}, {t: 22.25, a: 0.4, z: 0.3}];
export const WHIPS: Whip[] = [{t: 2.39, s: 1}];
export const FLASHES: Flash[] = [{t: 0.63, a: 0.55}];
