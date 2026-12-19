import {VOICE_DATA} from './voiceData';
// SET - Hiroshima / Nagasaki 1945, built in kit style (flat toon, ink-dark roofs, white ball heads
// are the rig's). Own props: mushroom clouds, burning city, train, office window, two-cities memorial.
// No downtown/grocery template. Detailed colourful backgrounds per location.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {ThingsView} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: VOICE_DATA, bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const boxG = new THREE.BoxGeometry(1, 1, 1), cylG = new THREE.CylinderGeometry(1, 1, 1, 14),
  sphG = new THREE.SphereGeometry(1, 16, 12), coneG = new THREE.ConeGeometry(1, 1, 14), cone4 = new THREE.ConeGeometry(1, 1, 4);
const toon = (c: string) => new THREE.MeshToonMaterial({color: c});
const basic = (c: string) => new THREE.MeshBasicMaterial({color: c});
const M = {
  ground: basic('#8a9a5b'), groundBurnt: basic('#5a4a42'), road: basic('#6b6f78'), pave: basic('#cbbfa3'),
  river: basic('#3a8ac2'), river2: basic('#57b6e0'), grass: basic('#6fae4a'),
  wall1: toon('#f2e3c0'), wall2: toon('#e8cfa8'), wall3: toon('#dfe8ee'), wall4: toon('#f2c8b8'), wallBurnt: toon('#6a5a52'),
  roof: toon('#3a4a5e'), roofR: toon('#a83a2a'), roofBurnt: toon('#2e2a30'),
  wood: toon('#7a5230'), woodD: toon('#54381f'), white: toon('#f6f1de'), ink: toon('#241726'),
  winLit: basic('#ffe9a8'), winGlass: basic('#8fc4e8'), door: toon('#6a3a22'),
  trunk: toon('#6a4526'), leaf: toon('#3f8a3a'), leaf2: toon('#57a844'), sakura: toon('#f2a8c0'), sakura2: toon('#e87a9e'),
  mount: toon('#4a7a8a'), mount2: toon('#5e94a6'), snow: toon('#f4f8fc'),
  cloudGrey: toon('#8a8a96'), cloudDark: toon('#5e5e6e'), cloudWarm: toon('#c98a5e'),
  fireO: new THREE.MeshBasicMaterial({color: new THREE.Color(2.4, 0.9, 0.2), transparent: true, opacity: 0.95}),
  fireY: new THREE.MeshBasicMaterial({color: new THREE.Color(2.6, 1.9, 0.5), transparent: true, opacity: 0.95}),
  glow: new THREE.MeshBasicMaterial({color: new THREE.Color(2.8, 2.2, 1.2), transparent: true, opacity: 0.9}),
  smoke: new THREE.MeshBasicMaterial({color: '#4a4a55', transparent: true, opacity: 0.34}),
  torii: toon('#c23a22'), trainBody: toon('#2e5a4a'), trainRoof: toon('#3a3a44'), trainStripe: basic('#f2c23a'),
  rail: basic('#9aa2ae'), sleeper: toon('#5a4632'),
  officeWall: toon('#e8dcc0'), officeWall2: toon('#d8c8a8'), floor: basic('#9a7a52'),
  desk: toon('#6a4a2e'), paper: basic('#f8f4e4'), lampShade: toon('#2f6f53'),
  skyCloud: basic('#ffffff'), sun: new THREE.MeshBasicMaterial({color: new THREE.Color(2.2, 1.9, 1.1)}),
  flowerR: basic('#e84a6a'), flowerY: basic('#ffd23a'),
};
// ---- canvas signs (cache key = text+colours, per skill sandbox recipe) ----
const signCache = new Map<string, THREE.MeshBasicMaterial>();
const signMat = (text: string, bg: string, fg: string) => {
  const key = text + bg + fg;
  if (!signCache.has(key)) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 160;
    const g = c.getContext('2d')!;
    g.fillStyle = bg; g.fillRect(0, 0, 512, 160);
    g.lineWidth = 10; g.strokeStyle = '#241726'; g.strokeRect(5, 5, 502, 150);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    let fs = 76; g.font = `900 ${fs}px "Archivo Black", Impact, sans-serif`;
    while (g.measureText(text).width > 470 && fs > 20) { fs -= 4; g.font = `900 ${fs}px "Archivo Black", Impact, sans-serif`; }
    g.fillText(text, 256, 84);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    signCache.set(key, new THREE.MeshBasicMaterial({map: t}));
  }
  return signCache.get(key)!;
};
const Sign: React.FC<{p: [number, number, number]; text: string; bg?: string; fg?: string; w?: number}> =
  ({p, text, bg = '#27493f', fg = '#f6e7b4', w = 2.6}) => (
    <mesh geometry={boxG} material={signMat(text, bg, fg)} position={p} scale={[w, w * 0.31, 0.08]} />);

const Tree: React.FC<{p: [number, number, number]; s?: number; pink?: boolean; burnt?: number}> = ({p, s = 1, pink, burnt = 0}) => (
  <group position={p} scale={s} rotation={[0, 0, burnt * 0.35]}>
    <mesh geometry={cylG} material={M.trunk} position={[0, 0.9, 0]} scale={[0.14, 1.8, 0.14]} castShadow />
    {burnt < 0.5 && <>
      <mesh geometry={sphG} material={pink ? M.sakura : M.leaf} position={[0, 2.5, 0]} scale={[1.15, 1.0, 1.15]} castShadow />
      <mesh geometry={sphG} material={pink ? M.sakura2 : M.leaf2} position={[0.75, 2.0, 0.3]} scale={0.75} castShadow />
      <mesh geometry={sphG} material={pink ? M.sakura : M.leaf} position={[-0.7, 2.1, -0.25]} scale={0.7} castShadow />
    </>}
    {burnt >= 0.5 && <mesh geometry={coneG} material={M.ink} position={[0.3, 2.2, 0]} rotation={[0, 0, -0.7]} scale={[0.09, 1.6, 0.09]} />}
  </group>);

const House: React.FC<{p: [number, number, number]; wall: THREE.Material; roof: THREE.Material; sign?: string; fall?: number; fire?: number; f: number}> =
  ({p, wall, roof, sign, fall = 0, fire = 0, f}) => (
    <group position={p} rotation={[0, 0, fall * 0.16 * (p[0] > 0 ? -1 : 1)]}>
      <mesh geometry={boxG} material={fall > 0.4 ? M.wallBurnt : wall} position={[0, 1.6, 0]} scale={[3.9, 3.2, 3.2]} castShadow receiveShadow />
      <mesh geometry={cone4} material={fall > 0.4 ? M.roofBurnt : roof} position={[0, 4.0, 0]} rotation={[0, Math.PI / 4, 0]} scale={[3.4, 1.7, 3.0]} castShadow />
      <mesh geometry={boxG} material={M.woodD} position={[0, 3.25, 1.62]} scale={[4.0, 0.16, 0.1]} />
      {[-1.15, 1.15].map((x) => <group key={x}>
        <mesh geometry={boxG} material={M.white} position={[x, 2.1, 1.62]} scale={[0.95, 1.15, 0.07]} />
        <mesh geometry={boxG} material={fire > 0.3 ? M.fireO : M.winGlass} position={[x, 2.1, 1.67]} scale={[0.78, 0.98, 0.05]} />
        <mesh geometry={boxG} material={M.white} position={[x, 2.1, 1.7]} scale={[0.06, 0.98, 0.04]} />
        <mesh geometry={boxG} material={M.white} position={[x, 2.1, 1.7]} scale={[0.78, 0.06, 0.04]} />
      </group>)}
      <mesh geometry={boxG} material={M.door} position={[0, 0.85, 1.62]} scale={[0.85, 1.7, 0.08]} />
      <mesh geometry={sphG} material={M.winLit} position={[0.3, 0.85, 1.7]} scale={0.06} />
      {sign && fall < 0.4 && <Sign p={[0, 3.0, 1.72]} text={sign} w={2.4} />}
      {fire > 0.05 && [0, 1, 2].map((i) => {
        const fl = 0.75 + 0.3 * Math.sin(f * 0.55 + i * 2.1 + p[0]);
        return <mesh key={i} geometry={coneG} material={i === 1 ? M.fireY : M.fireO}
          position={[-1.1 + i * 1.1, 3.4 + fl * 0.5, 0.6]} scale={[0.55 * fire, 1.5 * fl * fire, 0.55 * fire]} />;
      })}
    </group>);

const Mushroom: React.FC<{p: [number, number, number]; k: number; f: number; s?: number}> = ({p, k, f, s = 1}) => {
  if (k <= 0.01) return null;
  const grow = 0.25 + 0.75 * k, wob = Math.sin(f * 0.05) * 0.12;
  return (<group position={p} scale={s * grow}>
    <mesh geometry={sphG} material={M.glow} position={[0, 1.2, 0]} scale={[3.2, 1.6, 3.2]} />
    <mesh geometry={cylG} material={M.cloudWarm} position={[0, 3.4, 0]} scale={[1.15, 6.8, 1.15]} />
    <mesh geometry={cylG} material={M.cloudGrey} position={[wob, 5.2, 0]} scale={[1.7, 3.4, 1.7]} />
    <mesh geometry={sphG} material={M.cloudDark} position={[0, 8.6, 0]} scale={[4.6, 2.5, 4.6]} />
    <mesh geometry={sphG} material={M.cloudGrey} position={[-2.6, 7.6, 0.6]} scale={[2.6, 1.8, 2.6]} />
    <mesh geometry={sphG} material={M.cloudGrey} position={[2.7, 7.7, -0.4]} scale={[2.8, 1.9, 2.8]} />
    <mesh geometry={sphG} material={M.cloudWarm} position={[0, 9.7, 0]} scale={[3.2, 1.7, 3.2]} />
    {[0, 1, 2, 3, 4, 5].map((i) => <mesh key={i} geometry={sphG} material={M.smoke}
      position={[Math.cos(i * 1.05 + f * 0.01) * 4.4, 6.4 + (i % 3) * 1.1, Math.sin(i * 1.05) * 2.2]} scale={1.15} />)}
  </group>);
};

const Mountains: React.FC<{cx: number}> = ({cx}) => (<>
  {[[-26, -38, 15, 13], [-8, -44, 19, 17], [12, -42, 17, 15], [28, -36, 13, 11]].map(([x, z, w, h], i) => (
    <group key={i} position={[cx + x, 0, z]}>
      <mesh geometry={coneG} material={i % 2 ? M.mount2 : M.mount} position={[0, h / 2, 0]} scale={[w, h, w * 0.7]} />
      <mesh geometry={coneG} material={M.snow} position={[0, h - h * 0.14, 0]} scale={[w * 0.28, h * 0.28, w * 0.2]} />
    </group>))}
  <mesh geometry={sphG} material={M.sun} position={[cx + 20, 17, -46]} scale={2.6} />
  {[[-18, 13.5], [2, 15.5], [16, 12.5]].map(([x, y], i) => (
    <group key={'c' + i} position={[cx + x, y, -40]}>
      <mesh geometry={sphG} material={M.skyCloud} scale={[3.4, 1.1, 1.4]} />
      <mesh geometry={sphG} material={M.skyCloud} position={[2.2, 0.35, 0]} scale={[2.2, 0.9, 1.2]} />
    </group>))}
</>);

const Street: React.FC<{cx: number; st: Stage; f: number; label: string}> = ({cx, st, f, label}) => {
  const burnt = st.fire;
  const walls = [M.wall1, M.wall2, M.wall3, M.wall4, M.wall1, M.wall2];
  const signs = [label, 'HOTEL', 'TEA HOUSE', 'STATION', 'BOOKS', 'MARKET'];
  return (<group>
    <mesh geometry={boxG} material={burnt > 0.4 ? M.groundBurnt : M.ground} position={[cx, -0.06, -8]} scale={[72, 0.1, 52]} receiveShadow />
    <mesh geometry={boxG} material={M.road} position={[cx, 0.005, 2.6]} scale={[72, 0.03, 4.6]} />
    <mesh geometry={boxG} material={M.pave} position={[cx, 0.01, -0.6]} scale={[72, 0.03, 2.0]} />
    {Array.from({length: 18}, (_, i) => <mesh key={i} geometry={boxG} material={M.white} position={[cx - 34 + i * 4, 0.03, 2.6]} scale={[1.8, 0.02, 0.22]} />)}
    <mesh geometry={boxG} material={M.river} position={[cx, 0.0, -16.5]} scale={[72, 0.04, 4.4]} />
    <mesh geometry={boxG} material={M.river2} position={[cx, 0.03, -16.5]} scale={[72, 0.02, 1.2]} />
    <group position={[cx + 8.5, 0, -16.5]}>
      <mesh geometry={boxG} material={M.wood} position={[0, 0.55, 0]} scale={[2.6, 0.22, 5.6]} castShadow />
      {[-1.15, 1.15].map((x) => <mesh key={x} geometry={boxG} material={M.torii} position={[x, 1.15, 0]} scale={[0.14, 1.0, 5.6]} />)}
    </group>
    {[-11, -6.6, -2.2, 2.2, 6.6, 11].map((x, i) => (
      <House key={x} p={[cx + x, 0, -7.9]} wall={walls[i]} roof={i % 2 ? M.roofR : M.roof} sign={signs[i]} fall={st.fall} fire={st.fire} f={f} />))}
    {[-15.5, -13.8, 13.8, 15.5].map((x, i) => <Tree key={x} p={[cx + x, 0, -5.4]} s={1.05} pink={i % 2 === 0} burnt={burnt} />)}
    {[-8.8, 8.8].map((x) => <Tree key={'s' + x} p={[cx + x, 0, -3.2]} s={0.8} pink burnt={burnt} />)}
    {/* torii gate */}
    <group position={[cx - 14.5, 0, -3.2]}>
      {[-1.3, 1.3].map((x) => <mesh key={x} geometry={cylG} material={M.torii} position={[x, 1.9, 0]} scale={[0.2, 3.8, 0.2]} castShadow />)}
      <mesh geometry={boxG} material={M.torii} position={[0, 3.95, 0]} scale={[4.2, 0.34, 0.4]} castShadow />
      <mesh geometry={boxG} material={M.torii} position={[0, 3.15, 0]} scale={[3.2, 0.26, 0.32]} />
    </group>
    {/* lamps, crates, flowers */}
    {[-9, -3, 3, 9].map((x) => <group key={'l' + x} position={[cx + x, 0, 0.9]}>
      <mesh geometry={cylG} material={M.ink} position={[0, 1.6, 0]} scale={[0.07, 3.2, 0.07]} castShadow />
      <mesh geometry={sphG} material={M.winLit} position={[0, 3.35, 0]} scale={0.24} /></group>)}
    {[[-5.4, 1.2], [5.6, 1.3]].map(([x, z], i) => <group key={'cr' + i} position={[cx + x, 0, z]}>
      <mesh geometry={boxG} material={M.wood} position={[0, 0.35, 0]} scale={[0.7, 0.7, 0.7]} castShadow />
      <mesh geometry={cylG} material={M.woodD} position={[0.8, 0.45, 0]} scale={[0.3, 0.9, 0.3]} castShadow /></group>)}
    {burnt < 0.4 && Array.from({length: 14}, (_, i) => <mesh key={'fl' + i} geometry={sphG}
      material={i % 2 ? M.flowerY : M.flowerR} position={[cx - 13 + i * 2, 0.22, -1.7]} scale={0.13} />)}
    {st.fire > 0.05 && Array.from({length: 10}, (_, i) => {
      const rise = ((f * 0.6 + i * 37) % 90) / 90;
      return <mesh key={'sm' + i} geometry={sphG} material={M.smoke}
        position={[cx - 12 + i * 2.7 + rise * 1.6, 4.6 + rise * 4.5, -7.5]} scale={0.7 + rise * 1.3} />;
    })}
    <Mountains cx={cx} />
  </group>);
};

const Train: React.FC<{st: Stage; f: number}> = ({st, f}) => {
  const x = st.trainX;
  const car = (dx: number, label?: string) => (
    <group position={[x + dx, 0, -3.2]}>
      <mesh geometry={boxG} material={M.trainBody} position={[0, 1.75, 0]} scale={[6.4, 2.3, 2.3]} castShadow />
      <mesh geometry={boxG} material={M.trainRoof} position={[0, 3.05, 0]} scale={[6.6, 0.35, 2.5]} castShadow />
      <mesh geometry={boxG} material={M.trainStripe} position={[0, 0.95, 1.17]} scale={[6.4, 0.3, 0.05]} />
      {[-2.4, -1.2, 0, 1.2, 2.4].map((wx) => <mesh key={wx} geometry={boxG} material={M.winLit} position={[wx, 2.15, 1.17]} scale={[0.85, 0.85, 0.05]} />)}
      {label && <Sign p={[0, 1.45, 1.22]} text={label} bg="#f2c23a" fg="#241726" w={3.2} />}
      {[-2.3, 2.3].map((wx) => [-0.85, 0.85].map((wz) => (
        <mesh key={wx + '_' + wz} geometry={cylG} material={M.ink} position={[wx, 0.42, wz]} rotation={[Math.PI / 2, 0, 0]} scale={[0.42, 0.18, 0.42]} />)))}
    </group>);
  return (<group>
    {[-0.75, 0.75].map((dz) => <mesh key={dz} geometry={boxG} material={M.rail} position={[120, 0.12, -3.2 + dz]} scale={[64, 0.1, 0.14]} />)}
    {Array.from({length: 30}, (_, i) => <mesh key={i} geometry={boxG} material={M.sleeper} position={[92 + i * 2, 0.04, -3.2]} scale={[0.5, 0.08, 2.3]} />)}
    <group position={[126.5, 0, -0.9]}>
      <mesh geometry={boxG} material={M.pave} position={[0, 0.28, 0]} scale={[13, 0.56, 2.4]} receiveShadow />
      {[-5.5, 5.5].map((px) => <mesh key={px} geometry={cylG} material={M.woodD} position={[px, 2.0, -0.8]} scale={[0.12, 3.4, 0.12]} castShadow />)}
      <mesh geometry={cone4} material={M.roof} position={[0, 3.95, -0.4]} rotation={[0, Math.PI / 4, 0]} scale={[8.5, 1.0, 2.6]} castShadow />
    </group>
    {car(0, 'NAGASAKI')}{car(-7.0)}{car(-14.0)}
    {[0, 1, 2].map((i) => { const r = ((f * 0.8 + i * 30) % 60) / 60;
      return <mesh key={i} geometry={sphG} material={M.skyCloud} position={[x + 2.6 - r * 3, 3.6 + r * 1.8, -3.2]} scale={0.45 + r * 0.8} />; })}
  </group>);
};

const Office: React.FC<{st: Stage; f: number}> = ({st, f}) => (<group>
  <mesh geometry={boxG} material={M.floor} position={[240, -0.05, 0]} scale={[14, 0.1, 9]} receiveShadow />
  {Array.from({length: 7}, (_, i) => <mesh key={i} geometry={boxG} material={M.woodD} position={[234.5 + i * 1.85, 0.01, 0]} scale={[0.06, 0.02, 8.6]} />)}
  {/* back wall with big window hole (4 pieces around opening x 236.8..243.2, y 1.3..3.9) */}
  <mesh geometry={boxG} material={M.officeWall} position={[235.1, 2.2, -4.4]} scale={[3.4, 4.4, 0.35]} receiveShadow />
  <mesh geometry={boxG} material={M.officeWall} position={[244.9, 2.2, -4.4]} scale={[3.4, 4.4, 0.35]} receiveShadow />
  <mesh geometry={boxG} material={M.officeWall} position={[240, 0.65, -4.4]} scale={[6.4, 1.3, 0.35]} receiveShadow />
  <mesh geometry={boxG} material={M.officeWall} position={[240, 4.15, -4.4]} scale={[6.4, 0.5, 0.35]} />
  <mesh geometry={boxG} material={M.officeWall2} position={[233.6, 2.2, -0.6]} scale={[0.35, 4.4, 7.9]} />
  <mesh geometry={boxG} material={M.officeWall2} position={[246.4, 2.2, -0.6]} scale={[0.35, 4.4, 7.9]} />
  {/* window frame + mullions */}
  {[236.8, 240, 243.2].map((x) => <mesh key={x} geometry={boxG} material={M.woodD} position={[x, 2.6, -4.35]} scale={[0.14, 2.7, 0.14]} />)}
  {[1.3, 2.6, 3.9].map((y) => <mesh key={y} geometry={boxG} material={M.woodD} position={[240, y, -4.35]} scale={[6.5, 0.14, 0.14]} />)}
  {st.flashK > 0.02 && <mesh geometry={boxG} material={new THREE.MeshBasicMaterial({color: new THREE.Color(3, 2.9, 2.4), transparent: true, opacity: st.flashK})}
    position={[240, 2.6, -4.7]} scale={[6.4, 2.6, 0.1]} />}
  {/* Nagasaki outside the window */}
  <mesh geometry={boxG} material={M.ground} position={[240, -0.06, -14]} scale={[56, 0.1, 20]} />
  {[-11, -6.6, -2.2, 2.2, 6.6, 11].map((x, i) => (
    <House key={x} p={[240 + x, 0, -11.5]} wall={[M.wall2, M.wall3, M.wall1, M.wall4, M.wall2, M.wall3][i]}
      roof={i % 2 ? M.roof : M.roofR} fall={st.cloudB * 0.8} fire={st.cloudB} f={f} />))}
  <Mushroom p={[240, 0, -24]} k={st.cloudB} f={f} s={1.05} />
  <Mountains cx={240} />
  {/* desk, papers, lamp, chair, map, clock, shelves */}
  <group position={[240.3, 0, -0.75]}>
    <mesh geometry={boxG} material={M.desk} position={[0, 0.82, 0]} scale={[2.6, 0.12, 1.1]} castShadow />
    {[-1.15, 1.15].map((x) => <mesh key={x} geometry={boxG} material={M.woodD} position={[x, 0.4, 0]} scale={[0.5, 0.8, 0.95]} />)}
    {[[-0.6, 0.2], [0.1, -0.15], [0.7, 0.25]].map(([x, z], i) => (
      <mesh key={i} geometry={boxG} material={M.paper} position={[x, 0.9 + i * 0.012, z]} rotation={[0, i * 0.5, 0]} scale={[0.55, 0.02, 0.75]} />))}
    <mesh geometry={cylG} material={M.ink} position={[1.05, 1.15, -0.3]} scale={[0.05, 0.55, 0.05]} />
    <mesh geometry={coneG} material={M.lampShade} position={[1.05, 1.5, -0.3]} scale={[0.3, 0.32, 0.3]} />
    <mesh geometry={sphG} material={M.winLit} position={[1.05, 1.38, -0.3]} scale={0.11} />
  </group>
  <Sign p={[234.9, 3.1, -4.15]} text="NAGASAKI" bg="#2f5a3a" fg="#f6e7b4" w={2.2} />
  <group position={[245.1, 2.9, -4.15]}>
    <mesh geometry={cylG} material={M.white} rotation={[Math.PI / 2, 0, 0]} scale={[0.55, 0.09, 0.55]} />
    <mesh geometry={boxG} material={M.ink} position={[0, 0.16, 0.07]} scale={[0.06, 0.34, 0.03]} />
    <mesh geometry={boxG} material={M.ink} position={[0.13, 0, 0.07]} rotation={[0, 0, -1.1]} scale={[0.05, 0.42, 0.03]} />
  </group>
  {[-3.2, 3.2].map((dx) => <group key={dx} position={[240 + dx * 1.55, 0, 1.9]}>
    <mesh geometry={boxG} material={M.desk} position={[0, 0.45, 0]} scale={[1.7, 0.1, 0.8]} castShadow />
    {[-0.7, 0.7].map((x) => <mesh key={x} geometry={boxG} material={M.woodD} position={[x, 0.22, 0]} scale={[0.09, 0.45, 0.7]} />)}
    {[0, 1, 2].map((i) => <mesh key={i} geometry={boxG} material={[M.roofR, M.trainBody, M.wall3][i]}
      position={[-0.4 + i * 0.4, 0.72, 0]} scale={[0.3, 0.45, 0.55]} />)}
  </group>)}
  <Tree p={[235.2, 0, 2.6]} s={0.55} pink />
</group>);

const Memorial: React.FC<{st: Stage; f: number}> = ({st, f}) => (<group>
  <mesh geometry={boxG} material={M.grass} position={[360, -0.06, -8]} scale={[72, 0.1, 52]} receiveShadow />
  <mesh geometry={boxG} material={M.pave} position={[360, 0.01, 1.6]} scale={[30, 0.03, 5.5]} />
  <mesh geometry={boxG} material={M.river} position={[360, 0.0, -13]} scale={[72, 0.04, 3.6]} />
  {/* two mini cities on plinths */}
  {[354.6, 365.4].map((cx, side) => (
    <group key={cx}>
      <mesh geometry={boxG} material={M.pave} position={[cx, 0.5, -3.4]} scale={[4.2, 1.0, 2.6]} castShadow receiveShadow />
      {[-1.4, -0.45, 0.5, 1.4].map((dx, i) => (
        <group key={dx} position={[cx + dx, 1.0, -3.4 - (i % 2) * 0.7]}>
          <mesh geometry={boxG} material={[M.wall1, M.wall3, M.wall4, M.wall2][i]} position={[0, 0.55, 0]} scale={[0.8, 1.1, 0.8]} castShadow />
          <mesh geometry={cone4} material={side ? M.roofR : M.roof} position={[0, 1.35, 0]} rotation={[0, Math.PI / 4, 0]} scale={[0.75, 0.5, 0.75]} />
          <mesh geometry={boxG} material={M.winLit} position={[0, 0.6, 0.42]} scale={[0.4, 0.5, 0.04]} />
        </group>))}
    </group>))}
  <Mushroom p={[347, 0, -25]} k={st.cloudA} f={f} s={1.15} />
  <Mushroom p={[373, 0, -25]} k={st.cloudB} f={f} s={1.15} />
  {[-16, -8, 8, 16].map((x, i) => <Tree key={x} p={[360 + x, 0, -5.6]} s={1.1} pink={i % 2 === 0} />)}
  {[-5.5, 5.5].map((x) => <Tree key={'p' + x} p={[360 + x, 0, 2.8]} s={0.85} pink />)}
  <group position={[360, 0, -8.5]}>
    {[-1.3, 1.3].map((x) => <mesh key={x} geometry={cylG} material={M.torii} position={[x, 1.9, 0]} scale={[0.2, 3.8, 0.2]} castShadow />)}
    <mesh geometry={boxG} material={M.torii} position={[0, 3.95, 0]} scale={[4.2, 0.34, 0.4]} castShadow />
    <mesh geometry={boxG} material={M.torii} position={[0, 3.15, 0]} scale={[3.2, 0.26, 0.32]} />
  </group>
  {Array.from({length: 16}, (_, i) => <mesh key={i} geometry={sphG} material={i % 2 ? M.flowerY : M.flowerR}
    position={[346 + i * 1.9, 0.22, -1.2]} scale={0.14} />)}
  <Mountains cx={360} />
</group>);

export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const loc = st.shot === 'crawl' || st.shot === 'train' ? 'B'
    : ['office', 'boss', 'flash'].includes(st.shot) ? 'C'
    : ['survived', 'old', 'end'].includes(st.shot) ? 'D' : 'A';
  return (<>
    <ambientLight intensity={0.25} color="#fff2dd" />
    <directionalLight position={[cam.x + 7, 15, cam.z + 11]} intensity={0.55} color="#ffe3b8" />
    {loc === 'A' && <>
      <Street cx={0} st={st} f={f} label="HIROSHIMA" />
      <Mushroom p={[-10, 0, -21]} k={st.cloudA} f={f} s={1.1} />
      {st.shot === 'hook' && <Mushroom p={[10, 0, -21]} k={st.cloudB} f={f} s={1.1} />}
    </>}
    {loc === 'B' && <>
      <Street cx={120} st={st} f={f} label="HIROSHIMA" />
      <Mushroom p={[107, 0, -25]} k={st.cloudA} f={f} s={1.2} />
      <Train st={st} f={f} />
    </>}
    {loc === 'C' && <Office st={st} f={f} />}
    {loc === 'D' && <Memorial st={st} f={f} />}
    {st.flashK > 0.02 && loc !== 'C' && (
      <mesh geometry={sphG} material={new THREE.MeshBasicMaterial({color: new THREE.Color(3, 2.9, 2.4), transparent: true, opacity: st.flashK * 0.85})}
        position={[-10, 7, -21]} scale={9} />)}
    <ThingsView t={st.things} f={f} cam={cam} />
  </>);
};
export const SetAfter: React.FC<P> = () => null;
