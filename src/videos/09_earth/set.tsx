// SET - "What If Earth Stopped for 1 Second?" built in kit style (flat toon, ink roofs,
// white ball heads are the rig's). Own props: spinning/freezing Earth, clock, 1,000 MPH
// speedometer, tumbling car, tilting tower, ocean wave + boat + fish, wall of water,
// hurricane debris, cracked flooded street, hill + giant clock + flipping calendar.
// Detailed colourful background in every scene. No downtown/grocery template.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {ThingsView} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const boxG = new THREE.BoxGeometry(1, 1, 1), cylG = new THREE.CylinderGeometry(1, 1, 1, 16),
  sphG = new THREE.SphereGeometry(1, 20, 14), coneG = new THREE.ConeGeometry(1, 1, 14), cone4 = new THREE.ConeGeometry(1, 1, 4),
  torusG = new THREE.TorusGeometry(1, 0.035, 8, 48), torusThin = new THREE.TorusGeometry(1, 0.012, 6, 48);
const toon = (c: string) => new THREE.MeshToonMaterial({color: c});
const basic = (c: string) => new THREE.MeshBasicMaterial({color: c});
const M = {
  space: basic('#101736'), space2: basic('#1b2450'), star: basic('#ffffff'), starY: basic('#ffe9a8'),
  ocean: toon('#1e6fd9'), oceanD: toon('#1553a8'), turq: toon('#17b6c9'), foam: basic('#ffffff'),
  land: toon('#2f8446'), land2: toon('#4c9a4e'), sand: basic('#f2d492'), grass: basic('#3f8f4c'),
  ground: basic('#5d8f4e'), road: basic('#5d6470'), pave: basic('#d8c9a8'), ice: basic('#bfe8ff'),
  wall1: toon('#f6dfae'), wall2: toon('#f2b8a0'), wall3: toon('#bfe0ee'), wall4: toon('#f6c8d8'),
  wall5: toon('#cde6b8'), wallRuin: toon('#8a7a6e'), roof: toon('#33455e'), roofR: toon('#c23a2a'),
  roofT: toon('#1e7a78'), wood: toon('#7a5230'), woodD: toon('#54381f'), white: toon('#f8f3e2'),
  ink: toon('#241726'), winLit: basic('#ffe9a8'), winGlass: basic('#8fc4e8'), door: toon('#6a3a22'),
  trunk: toon('#6a4526'), leaf: toon('#2f9440'), leaf2: toon('#57b84a'), pink: toon('#f2a8c0'),
  mount: toon('#4a7a9a'), mount2: toon('#6398b4'), snow: toon('#f4f8fc'), skyCloud: basic('#ffffff'),
  sun: new THREE.MeshBasicMaterial({color: new THREE.Color(2.4, 1.95, 1.05)}),
  moon: basic('#f2ecd8'), orange: basic('#f2761a'), red: toon('#d92b2b'), yellow: toon('#f2b234'),
  teal: toon('#17a2a8'), purple: toon('#7a4ab0'), crack: basic('#2e2a33'),
  flood: new THREE.MeshBasicMaterial({color: '#2e9ad9', transparent: true, opacity: 0.55}),
  spray: new THREE.MeshBasicMaterial({color: '#dff6ff', transparent: true, opacity: 0.75}),
  dust: new THREE.MeshBasicMaterial({color: '#c9a878', transparent: true, opacity: 0.35}),
  flowerR: basic('#e84a6a'), flowerY: basic('#ffd23a'), flowerP: basic('#b478e8'),
};
const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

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
const Sign: React.FC<{p: [number, number, number]; text: string; bg?: string; fg?: string; w?: number; rz?: number}> =
  ({p, text, bg = '#27493f', fg = '#f6e7b4', w = 2.6, rz = 0}) => (
    <mesh geometry={boxG} material={signMat(text, bg, fg)} position={p} rotation={[0, 0, rz]} scale={[w, w * 0.31, 0.08]} />);

const Tree: React.FC<{p: [number, number, number]; s?: number; pink?: boolean; bend?: number; fallen?: boolean}> =
  ({p, s = 1, pink, bend = 0, fallen}) => (
    <group position={p} scale={s} rotation={[0, 0, fallen ? 1.35 : -bend * 0.55]}>
      <mesh geometry={cylG} material={M.trunk} position={[0, 0.9, 0]} scale={[0.14, 1.8, 0.14]} castShadow />
      <mesh geometry={sphG} material={pink ? M.pink : M.leaf} position={[bend * 0.7, 2.5, 0]} scale={[1.15, 1.0, 1.15]} castShadow />
      <mesh geometry={sphG} material={M.leaf2} position={[0.75 + bend * 0.8, 2.0, 0.3]} scale={0.75} castShadow />
      <mesh geometry={sphG} material={pink ? M.pink : M.leaf} position={[-0.7 + bend * 0.6, 2.1, -0.25]} scale={0.7} castShadow />
    </group>);

const Building: React.FC<{p: [number, number, number]; h?: number; wall: THREE.Material; roof: THREE.Material;
  sign?: string; tilt?: number; ruin?: number}> = ({p, h = 5.2, wall, roof, sign, tilt = 0, ruin = 0}) => (
  <group position={p} rotation={[0, 0, tilt * 0.14 * (p[0] % 2 > 1 ? -1 : 1)]}>
    <mesh geometry={boxG} material={ruin > 0.4 ? M.wallRuin : wall} position={[0, h / 2, 0]} scale={[3.9, h, 3.2]} castShadow receiveShadow />
    <mesh geometry={cone4} material={roof} position={[0, h + 0.75, 0]} rotation={[0, Math.PI / 4, 0]} scale={[3.4, 1.6, 3.0]} castShadow />
    {Array.from({length: Math.floor(h / 1.25)}, (_, r) => [-1.15, 0, 1.15].map((x) => (
      <mesh key={r + '_' + x} geometry={boxG}
        material={ruin > 0.4 && (r + Math.round(x)) % 2 === 0 ? M.ink : (r % 2 ? M.winLit : M.winGlass)}
        position={[x, 1.15 + r * 1.25, 1.63]} scale={[0.72, 0.85, 0.06]} />)))}
    <mesh geometry={boxG} material={M.door} position={[0, 0.8, 1.63]} scale={[0.85, 1.6, 0.08]} />
    {sign && ruin < 0.4 && <Sign p={[0, h - 0.45, 1.7]} text={sign} w={2.7} />}
  </group>);

const Car: React.FC<{p: [number, number, number]; col: THREE.Material; rz?: number; ry?: number}> =
  ({p, col, rz = 0, ry = 0}) => (
    <group position={p} rotation={[0, ry, rz]}>
      <mesh geometry={boxG} material={col} position={[0, 0.62, 0]} scale={[2.7, 0.72, 1.35]} castShadow />
      <mesh geometry={boxG} material={col} position={[-0.15, 1.22, 0]} scale={[1.5, 0.62, 1.22]} castShadow />
      <mesh geometry={boxG} material={M.winGlass} position={[-0.15, 1.24, 0.63]} scale={[1.34, 0.46, 0.05]} />
      <mesh geometry={boxG} material={M.winLit} position={[1.36, 0.66, 0.42]} scale={[0.06, 0.24, 0.3]} />
      <mesh geometry={boxG} material={M.winLit} position={[1.36, 0.66, -0.42]} scale={[0.06, 0.24, 0.3]} />
      {[-0.9, 0.9].map((x) => [-0.62, 0.62].map((z) => (
        <mesh key={x + '_' + z} geometry={cylG} material={M.ink} position={[x, 0.34, z]}
          rotation={[Math.PI / 2, 0, 0]} scale={[0.36, 0.16, 0.36]} />)))}
    </group>);

const Lamp: React.FC<{p: [number, number, number]; bend?: number}> = ({p, bend = 0}) => (
  <group position={p} rotation={[0, 0, -bend * 0.18]}>
    <mesh geometry={cylG} material={M.ink} position={[0, 1.7, 0]} scale={[0.07, 3.4, 0.07]} castShadow />
    <mesh geometry={boxG} material={M.ink} position={[0.42, 3.42, 0]} scale={[0.95, 0.09, 0.09]} />
    <mesh geometry={sphG} material={M.winLit} position={[0.85, 3.3, 0]} scale={0.24} />
  </group>);

const ClockFace: React.FC<{p: [number, number, number]; r: number; hand: number; ghost?: boolean}> = ({p, r, hand, ghost}) => (
  <group position={p}>
    <mesh geometry={cylG} material={ghost ? M.spray : M.white} rotation={[Math.PI / 2, 0, 0]} scale={[r, 0.16, r]} />
    <mesh geometry={torusG} material={M.ink} scale={r} />
    {Array.from({length: 12}, (_, i) => (
      <mesh key={i} geometry={boxG} material={M.ink}
        position={[Math.sin(i * Math.PI / 6) * r * 0.84, Math.cos(i * Math.PI / 6) * r * 0.84, 0.1]}
        rotation={[0, 0, -i * Math.PI / 6]} scale={[r * 0.05, r * 0.14, 0.04]} />))}
    <mesh geometry={boxG} material={M.ink} position={[Math.sin(hand) * r * 0.3, Math.cos(hand) * r * 0.3, 0.12]}
      rotation={[0, 0, -hand]} scale={[r * 0.07, r * 0.62, 0.04]} />
    <mesh geometry={boxG} material={M.red} position={[Math.sin(hand * 3 + 1.2) * r * 0.38, Math.cos(hand * 3 + 1.2) * r * 0.38, 0.13]}
      rotation={[0, 0, -(hand * 3 + 1.2)]} scale={[r * 0.045, r * 0.8, 0.04]} />
    <mesh geometry={sphG} material={M.ink} position={[0, 0, 0.14]} scale={r * 0.09} />
  </group>);

const EarthBall: React.FC<{p: [number, number, number]; r: number; spin: number; frozen: number; f: number}> =
  ({p, r, spin, frozen, f}) => (
    <group position={p}>
      <mesh geometry={sphG} material={M.ocean} scale={r} castShadow />
      <group rotation={[0.18, spin, 0.12]}>
        {[[-0.45, 0.35, 0.82, 0.42], [0.3, 0.55, 0.76, 0.34], [0.55, -0.15, 0.8, 0.4],
          [-0.15, -0.5, 0.85, 0.36], [-0.75, -0.25, 0.6, 0.3], [0.05, 0.05, 0.97, 0.3]].map(([x, y, z, s], i) => (
          <mesh key={i} geometry={sphG} material={i % 2 ? M.land2 : M.land}
            position={[x * r, y * r, z * r]} scale={[s * r * 0.85, s * r * 0.6, s * r * 0.22]} />))}
        {[[-0.6, 0.62, 0.72], [0.42, 0.28, 0.88], [-0.25, -0.28, 0.93], [0.68, -0.48, 0.62]].map(([x, y, z], i) => (
          <mesh key={'c' + i} geometry={sphG} material={M.foam}
            position={[x * r, y * r, z * r]} scale={[r * 0.34, r * 0.11, r * 0.16]} />))}
      </group>
      <mesh geometry={sphG} material={M.snow} position={[0, r * 0.94, 0]} scale={[r * 0.42, r * 0.2, r * 0.42]} />
      {frozen < 0.6 && [0, 1, 2].map((i) => (
        <mesh key={'m' + i} geometry={torusThin} material={M.foam}
          position={[0, (i - 1) * r * 0.42, 0]} rotation={[Math.PI / 2.25, 0, f * 0.06 + i * 2.1]}
          scale={r * (1.1 + i * 0.07)} />))}
    </group>);

const Stars: React.FC<{cx: number; n?: number; seed?: number}> = ({cx, n = 46, seed = 0}) => (<>
  {Array.from({length: n}, (_, i) => (
    <mesh key={i} geometry={sphG} material={i % 4 ? M.star : M.starY}
      position={[cx - 26 + hash(i + seed) * 52, 2.5 + hash(i + 90 + seed) * 15, -26 - hash(i + 40 + seed) * 8]}
      scale={0.07 + hash(i + 7 + seed) * 0.11} />))}
</>);

const Mountains: React.FC<{cx: number}> = ({cx}) => (<>
  {[[-26, -38, 15, 13], [-8, -44, 19, 17], [12, -42, 17, 15], [28, -36, 13, 11]].map(([x, z, w, h], i) => (
    <group key={i} position={[cx + x, 0, z]}>
      <mesh geometry={coneG} material={i % 2 ? M.mount2 : M.mount} position={[0, h / 2, 0]} scale={[w, h, w * 0.7]} />
      <mesh geometry={coneG} material={M.snow} position={[0, h - h * 0.14, 0]} scale={[w * 0.28, h * 0.28, w * 0.2]} />
    </group>))}
  {[[-18, 13.5], [2, 15.5], [16, 12.5]].map(([x, y], i) => (
    <group key={'c' + i} position={[cx + x, y, -40]}>
      <mesh geometry={sphG} material={M.skyCloud} scale={[3.4, 1.1, 1.4]} />
      <mesh geometry={sphG} material={M.skyCloud} position={[2.2, 0.35, 0]} scale={[2.2, 0.9, 1.2]} />
    </group>))}
</>);

const StreetBase: React.FC<{cx: number; ground?: THREE.Material}> = ({cx, ground = M.ground}) => (<>
  <mesh geometry={boxG} material={ground} position={[cx, -0.06, -8]} scale={[76, 0.1, 54]} receiveShadow />
  <mesh geometry={boxG} material={M.road} position={[cx, 0.005, 2.9]} scale={[76, 0.03, 4.4]} />
  <mesh geometry={boxG} material={M.pave} position={[cx, 0.012, -0.4]} scale={[76, 0.03, 2.2]} />
  {Array.from({length: 18}, (_, i) => (
    <mesh key={i} geometry={boxG} material={M.white} position={[cx - 34 + i * 4, 0.03, 2.9]} scale={[1.8, 0.02, 0.22]} />))}
</>);

const BuildingRow: React.FC<{cx: number; signs: string[]; tilt?: number; ruin?: number; z?: number}> =
  ({cx, signs, tilt = 0, ruin = 0, z = -7.9}) => {
    const walls = [M.wall1, M.wall2, M.wall3, M.wall4, M.wall5, M.wall1];
    const roofs = [M.roof, M.roofR, M.roofT, M.roofR, M.roof, M.roofT];
    return (<>{[-11, -6.6, -2.2, 2.2, 6.6, 11].map((x, i) => (
      <Building key={x} p={[cx + x, 0, z]} h={4.6 + (i % 3) * 1.15} wall={walls[i]} roof={roofs[i]}
        sign={signs[i]} tilt={tilt * (0.5 + (i % 3) * 0.35)} ruin={ruin} />))}</>);
  };

const SpeedLines: React.FC<{cx: number; f: number; y?: number; n?: number; col?: THREE.Material}> =
  ({cx, f, y = 1.6, n = 9, col = M.foam}) => (<>
    {Array.from({length: n}, (_, i) => {
      const x = cx + 9 - ((f * 0.55 + i * 4.7) % 19);
      return <mesh key={i} geometry={boxG} material={col}
        position={[x, y - 1.1 + hash(i + 3) * 2.6, -1.6 - hash(i + 8) * 2.4]} scale={[1.7 + hash(i) * 1.6, 0.07, 0.07]} />;
    })}
  </>);

const WaveWall: React.FC<{p: [number, number, number]; w: number; h: number; f: number}> = ({p, w, h, f}) => (
  <group position={p}>
    <mesh geometry={boxG} material={M.turq} position={[0, h / 2, 0]} scale={[w, h, 2.6]} castShadow />
    <mesh geometry={cylG} material={M.ocean} position={[0, h, 0.4]} rotation={[0, 0, Math.PI / 2]} scale={[0.95, w, 0.95]} />
    {Array.from({length: 11}, (_, i) => (
      <mesh key={i} geometry={sphG} material={M.foam}
        position={[-w / 2 + i * (w / 10), h + 0.55 + Math.sin(f * 0.3 + i * 1.7) * 0.22, 1.15]}
        scale={0.52 + hash(i + 5) * 0.4} />))}
    {Array.from({length: 8}, (_, i) => {
      const r = ((f * 0.7 + i * 23) % 45) / 45;
      return <mesh key={'s' + i} geometry={sphG} material={M.spray}
        position={[-w / 2 + hash(i + 11) * w, h + 0.6 + r * 1.9, 1.5 + r]} scale={0.3 + r * 0.55} />;
    })}
    {[0.25, 0.5, 0.75].map((k, i) => (
      <mesh key={'l' + i} geometry={boxG} material={M.foam} position={[0, h * k, 1.34]} scale={[w * 0.96, 0.13, 0.05]} />))}
  </group>);

const Boat: React.FC<{p: [number, number, number]; rz?: number}> = ({p, rz = 0}) => (
  <group position={p} rotation={[0, 0, rz]}>
    <mesh geometry={boxG} material={M.roofR} position={[0, 0.3, 0]} scale={[2.6, 0.6, 1.0]} castShadow />
    <mesh geometry={cylG} material={M.woodD} position={[0, 1.35, 0]} scale={[0.07, 2.1, 0.07]} />
    <mesh geometry={coneG} material={M.white} position={[0.55, 1.45, 0]} rotation={[0, 0, -0.35]} scale={[0.75, 1.9, 0.08]} />
    <mesh geometry={boxG} material={M.yellow} position={[-0.85, 0.78, 0]} scale={[0.7, 0.4, 0.8]} />
  </group>);

const Fish: React.FC<{p: [number, number, number]; col: THREE.Material; rz?: number}> = ({p, col, rz = 0}) => (
  <group position={p} rotation={[0, 0, rz]}>
    <mesh geometry={sphG} material={col} scale={[0.55, 0.3, 0.2]} />
    <mesh geometry={coneG} material={col} position={[-0.62, 0, 0]} rotation={[0, 0, Math.PI / 2]} scale={[0.3, 0.55, 0.12]} />
    <mesh geometry={sphG} material={M.ink} position={[0.34, 0.1, 0.18]} scale={0.07} />
  </group>);

// orange scarf trailing behind the hero (the one colour accent, scenes-2.md)
const Scarf: React.FC<{st: Stage; f: number}> = ({st, f}) => {
  const hero = st.people[0]; if (!hero) return null;
  const [hx, hy, hz] = hero.p;
  const flow = 0.5 + st.flung * 0.8 + st.slide * 0.7 + st.windK * 0.9 + (st.shot === 'you' ? 0.8 : 0);
  return (<group>
    {[0, 1, 2].map((i) => (
      <mesh key={i} geometry={boxG} material={M.orange}
        position={[hx - 0.3 - i * 0.26 * flow, hy + 0.88 + Math.sin(f * 0.42 + i * 1.4) * 0.06 * flow, hz - 0.12]}
        rotation={[0, 0, Math.sin(f * 0.42 + i * 1.4) * 0.3]} scale={[0.28 * flow, 0.09, 0.06]} />))}
  </group>);
};

const SpaceScene: React.FC<{st: Stage; f: number}> = ({st, f}) => (<group>
  <mesh geometry={boxG} material={M.space} position={[0, 9, -30]} scale={[90, 42, 1]} />
  <Stars cx={0} />
  <mesh geometry={sphG} material={M.sun} position={[13.5, 10.5, -24]} scale={2.5} />
  <mesh geometry={sphG} material={M.moon} position={[-13, 12, -24]} scale={1.15} />
  <mesh geometry={sphG} material={M.space2} position={[-12.55, 12.3, -23.4]} scale={0.95} />
  {/* continent ground the hero stands on */}
  <mesh geometry={boxG} material={M.land} position={[0, -0.06, -6]} scale={[76, 0.1, 50]} receiveShadow />
  {[[-9, -3, 7, 4], [6, -5, 9, 5], [-2, 2.2, 8, 3], [12, 0.5, 6, 3.4]].map(([x, z, w, d], i) => (
    <mesh key={i} geometry={sphG} material={i % 2 ? M.ocean : M.land2}
      position={[x, -0.32, z]} scale={[w / 2, 0.42, d / 2]} />))}
  {[-8.5, 8.5].map((x, i) => <Tree key={x} p={[x, 0, -3]} s={0.9} pink={i === 1} />)}
  <EarthBall p={[-2.6, 3.4, -12]} r={3.2} spin={st.earthSpin} frozen={st.freeze} f={f} />
  <ClockFace p={[4.4, 4.1, -7.5]} r={1.25} hand={st.freeze > 0.5 ? 0.9 : f * 0.05} />
  <Sign p={[4.4, 2.35, -7.4]} text={st.freeze > 0.5 ? 'STOPPED!' : 'SPINNING'} bg="#b2391f" fg="#ffffff" w={2.7} />
  {st.flung > 0.03 && <SpeedLines cx={0} f={f} y={1.5} />}
  {Array.from({length: 12}, (_, i) => (
    <mesh key={'fl' + i} geometry={sphG} material={i % 2 ? M.flowerY : M.flowerR}
      position={[-13 + i * 2.3, 0.2, -1.5]} scale={0.09} />))}
</group>);

const CityScene: React.FC<{st: Stage; f: number}> = ({st, f}) => {
  const dx = st.slide * 4.2;
  return (<group>
    <StreetBase cx={120} />
    <BuildingRow cx={120} signs={['CAFE', 'HOTEL', 'BAKERY', 'CINEMA', 'BOOKS', 'MARKET']} z={-9.5} />
    <Mountains cx={120} />
    <mesh geometry={sphG} material={M.sun} position={[138, 13, -42]} scale={2.7} />
    {[-9, -3, 3, 9].map((x) => <Lamp key={x} p={[120 + x, 0, 0.9]} />)}
    {[-8.8, 8.8].map((x) => <Tree key={x} p={[120 + x + dx * 0.55, 0, -3.1]} s={0.9} bend={st.slide * 0.5} />)}
    <Car p={[114.9 + dx, 0, 3.9]} col={M.red} />
    <Car p={[124.8 + dx * 1.05, 0, 3.1]} col={M.yellow} ry={Math.PI} />
    <Car p={[126.8 + dx * 0.9, 0, 3.6]} col={M.teal} />
    {/* 1,000 MPH speedometer */}
    <group position={[120.9, 0, -2.4]}>
      <mesh geometry={cylG} material={M.ink} position={[0, 1.1, 0]} scale={[0.09, 2.2, 0.09]} castShadow />
      <ClockFace p={[0, 3.0, 0]} r={1.12} hand={-2.1 + Math.min(1, st.t / 6.4) * 3.6 + st.slide * 0.5} />
      <Sign p={[-0.25, 1.45, 0.15]} text="1,000 MPH" bg="#b2391f" fg="#ffffff" w={2.0} />
    </group>
    {st.slide > 0.03 && <>
      {Array.from({length: 9}, (_, i) => (
        <mesh key={'ice' + i} geometry={boxG} material={M.ice}
          position={[111 + i * 2.4, 0.045, 1.4 + hash(i + 2) * 2.6]} rotation={[0, hash(i) * 1.4, 0]}
          scale={[1.7, 0.025, 0.3]} />))}
      <SpeedLines cx={120} f={f} y={1.7} col={M.ice} />
    </>}
    {Array.from({length: 14}, (_, i) => (
      <mesh key={'fl' + i} geometry={sphG} material={i % 2 ? M.flowerY : M.flowerR}
        position={[107 + i * 2, 0.2, -1.7]} scale={0.09} />))}
  </group>);
};

const CarsScene: React.FC<{st: Stage; f: number}> = ({st, f}) => {
  const k = Math.min(1, st.lf / 22);
  return (<group>
    <StreetBase cx={240} />
    <BuildingRow cx={240} signs={['GARAGE', 'HOTEL', 'CAFE', 'SHOP', 'BOOKS', 'MARKET']} z={-9.5} />
    <Mountains cx={240} />
    {[-6, 6].map((x) => <Lamp key={x} p={[240 + x, 0, 0.9]} />)}
    <Tree p={[233.5, 0, -3]} s={0.95} bend={0.4} />
    <Car p={[239.4, 0.35 + Math.sin(k * Math.PI) * 1.6, -2.6]} col={M.red} rz={k * 2.4} />
    <Car p={[236.5, 0, 3.5]} col={M.teal} rz={0.12} />
    <Car p={[245.5, 0.25, 2.4]} col={M.yellow} ry={Math.PI} rz={-0.3} />
    <SpeedLines cx={240} f={f} y={2.2} />
    <Sign p={[240, 4.7, -5.2]} text="CARS!" bg="#b2391f" fg="#ffffff" w={3.2} />
  </group>);
};

const BuildingsScene: React.FC<{st: Stage; f: number}> = ({st, f}) => (<group>
  <StreetBase cx={360} />
  <BuildingRow cx={360} signs={['HOTEL', 'CAFE', 'TOWER', 'CINEMA', 'BOOKS', 'MARKET']} tilt={st.tiltK} z={-8.5} />
  <Mountains cx={360} />
  {[-7, 7].map((x) => <Lamp key={x} p={[360 + x, 0, 0.9]} bend={st.tiltK} />)}
  <Tree p={[353.5, 0, -3]} s={0.95} bend={st.tiltK * 0.7} />
  <Tree p={[366.5, 0, -3.2]} s={0.9} pink bend={st.tiltK * 0.7} />
  {[356, 359.5, 363, 366].map((x, i) => (
    <mesh key={x} geometry={boxG} material={M.pave} position={[x, 0.3 + (i % 2) * 0.35, -3.6 - (i % 3)]}
      rotation={[0, i * 0.7, i * 0.35]} scale={[0.9, 0.6, 0.9]} castShadow />))}
  <SpeedLines cx={360} f={f} y={3.4} n={7} col={M.dust} />
  <Sign p={[360, 7.6, -6]} text="BUILDINGS!" bg="#27493f" fg="#ffffff" w={4.4} />
</group>);

const OceansScene: React.FC<{st: Stage; f: number}> = ({st, f}) => (<group>
  <mesh geometry={boxG} material={M.sand} position={[480, -0.06, 2]} scale={[76, 0.1, 22]} receiveShadow />
  <mesh geometry={boxG} material={M.ocean} position={[480, -0.02, -16]} scale={[76, 0.08, 26]} />
  <mesh geometry={boxG} material={M.turq} position={[480, 0.02, -6.5]} scale={[76, 0.05, 3.2]} />
  {Array.from({length: 12}, (_, i) => (
    <mesh key={'w' + i} geometry={sphG} material={M.foam}
      position={[462 + i * 3.2 + Math.sin(f * 0.12 + i) * 0.7, 0.16, -5.4 - (i % 3) * 1.6]} scale={[1.15, 0.22, 0.4]} />))}
  <WaveWall p={[481.8, 0, -8.2]} w={15} h={3.1 + st.waveK * 1.0} f={f} />
  <Boat p={[481.2, 3.6 + st.waveK * 0.9 + Math.sin(f * 0.2) * 0.18, -6.8]} rz={-0.28 + Math.sin(f * 0.16) * 0.1} />
  {[478.5, 481, 485.5, 488].map((x, i) => (
    <Fish key={x} p={[x, 1.2 + Math.abs(Math.sin(f * 0.14 + i * 1.6)) * 2.0, -6.8 - i * 0.7]}
      col={[M.orange, M.yellow, M.purple, M.red][i]} rz={0.5} />))}
  {[-11, 11].map((x) => <Tree key={x} p={[480 + x, 0, -2.4]} s={1.1} bend={0.35} />)}
  <Mountains cx={480} />
  <mesh geometry={sphG} material={M.sun} position={[497, 12.5, -42]} scale={2.6} />
  <Sign p={[477.5, 3.0, -3.2]} text="OCEANS!" bg="#1553a8" fg="#ffffff" w={3.0} />
</group>);

const YouScene: React.FC<{st: Stage; f: number}> = ({st, f}) => (<group>
  <mesh geometry={boxG} material={M.space2} position={[600, 9, -28]} scale={[86, 40, 1]} />
  <Stars cx={600} n={30} seed={31} />
  <StreetBase cx={600} ground={M.land} />
  {[-13, -8.5, -4, 0.5, 5, 9.5, 14].map((x, i) => (
    <Building key={x} p={[600 + x, 0, -11 - (i % 2) * 2.5]} h={5.5 + (i % 3) * 2.2}
      wall={[M.wall3, M.wall4, M.wall1, M.wall5][i % 4]} roof={M.roof} />))}
  <EarthBall p={[589.5, 7.6, -17]} r={3.1} spin={st.earthSpin} frozen={1} f={f} />
  <ClockFace p={[610.5, 7.2, -15]} r={1.7} hand={0.9} />
  <SpeedLines cx={600} f={f} y={1.8} n={13} />
  <SpeedLines cx={600} f={f + 9} y={3.6} n={9} col={M.starY} />
  {[-8, 8].map((x) => <Lamp key={x} p={[600 + x, 0, 0.9]} />)}
  <Sign p={[600, 5.9, -6.5]} text="YOU!" bg="#b2391f" fg="#ffffff" w={3.0} />
</group>);

const WallScene: React.FC<{st: Stage; f: number}> = ({st, f}) => {
  const wx = 702 + st.waveK * 9.5;
  return (<group>
    <StreetBase cx={720} ground={M.grass} />
    <BuildingRow cx={720} signs={['PORT', 'HOTEL', 'CAFE', 'SHOP', 'BOOKS', 'MARKET']} z={-8.5} />
    <Mountains cx={720} />
    <mesh geometry={boxG} material={M.flood} position={[720 - 18 + st.waveK * 22, 0.05, -1]}
      scale={[36, 0.06, 13]} />
    <WaveWall p={[wx, 0, -9]} w={17} h={3.8} f={f} />
    <Car p={[wx + 2.6, 1.3 + Math.sin(f * 0.25) * 0.3, -3.6]} col={M.red} rz={0.5} />
    <Boat p={[wx - 2, 4.1 + Math.sin(f * 0.2) * 0.25, -7.6]} rz={-0.35} />
    {[714, 719, 724].map((x, i) => (
      <Fish key={x} p={[x, 1.4 + Math.abs(Math.sin(f * 0.15 + i * 1.8)) * 1.8, -2.6]}
        col={[M.orange, M.yellow, M.purple][i]} rz={0.45} />))}
    {[-10, 10].map((x) => <Tree key={x} p={[720 + x, 0, -3]} s={0.95} bend={0.6} />)}
    <SpeedLines cx={720} f={f} y={2.6} n={8} col={M.spray} />
  </group>);
};

const WindScene: React.FC<{st: Stage; f: number}> = ({st, f}) => (<group>
  <StreetBase cx={840} />
  <BuildingRow cx={840} signs={['CAFE', 'HOTEL', 'BAKERY', 'CINEMA', 'BOOKS', 'MARKET']} z={-9.5} />
  <Mountains cx={840} />
  {[-9, -3, 3, 9].map((x) => <Lamp key={x} p={[840 + x, 0, 0.9]} bend={st.windK} />)}
  <Lamp p={[842.1, 0, 0.2]} bend={st.windK * 0.4} />
  {[-8.8, -5.5, 5.8, 8.8].map((x, i) => (
    <Tree key={x} p={[840 + x, 0, -3.1]} s={0.92} pink={i === 2} bend={st.windK} />))}
  <Car p={[835.8 + st.windK * 2.4, 0, 3.5]} col={M.red} rz={st.windK * 0.1} />
  <Car p={[846.5 + st.windK * 1.6, 0, 2.3]} col={M.teal} ry={Math.PI} />
  <Sign p={[836.5, 3.1, -2.2]} text="WIND!" bg="#b2391f" fg="#ffffff" w={2.7} rz={-st.windK * 0.35} />
  {Array.from({length: 14}, (_, i) => {
    const x = 831 + ((f * 0.85 + i * 3.9) % 20);
    return <mesh key={'d' + i} geometry={boxG}
      material={[M.roofR, M.wood, M.yellow, M.pave][i % 4]}
      position={[x, 0.7 + hash(i + 4) * 3.4 + Math.sin(f * 0.3 + i) * 0.25, -2.2 + hash(i + 9) * 3.4]}
      rotation={[f * 0.09 + i, i * 1.3, f * 0.07]} scale={[0.55, 0.16, 0.4]} />;
  })}
  <SpeedLines cx={840} f={f} y={2.4} n={12} />
</group>);

const RestartScene: React.FC<{st: Stage; f: number}> = ({st, f}) => (<group>
  <StreetBase cx={960} ground={M.wallRuin} />
  <BuildingRow cx={960} signs={['CAFE', 'HOTEL', 'BAKERY', 'CINEMA', 'BOOKS', 'MARKET']} tilt={0.85} ruin={st.ruinK} z={-12} />
  <Mountains cx={960} />
  <mesh geometry={sphG} material={M.sun} position={[977, 8.5, -42]} scale={3.0} />
  <EarthBall p={[949.5, 8.2, -18]} r={2.7} spin={st.earthSpin} frozen={0} f={f} />
  <ClockFace p={[970.5, 7.6, -15]} r={1.5} hand={0.9 + Math.max(0, st.t - 22.2) * 0.8} />
  <mesh geometry={boxG} material={M.flood} position={[960, 0.055, 2.4]} scale={[34, 0.06, 5.2]} />
  {Array.from({length: 10}, (_, i) => (
    <mesh key={'cr' + i} geometry={boxG} material={M.crack}
      position={[948 + i * 2.6, 0.075, 0.4 + (i % 3) * 1.3]} rotation={[0, (i % 2 ? 0.55 : -0.45), 0]}
      scale={[2.3, 0.03, 0.34]} />))}
  {[953, 957, 963.5, 967].map((x, i) => (
    <mesh key={x} geometry={boxG} material={i % 2 ? M.pave : M.wood}
      position={[x, 0.32, -2.8 - (i % 2) * 1.2]} rotation={[0, i * 0.8, i * 0.3]} scale={[1.0, 0.62, 0.9]} castShadow />))}
  <Tree p={[954.5, 0, -3.2]} s={0.95} fallen />
  <Tree p={[966.5, 0, -3.4]} s={0.9} bend={0.45} />
  <Car p={[955.5, 0.18, 3.6]} col={M.red} rz={0.22} />
  <Car p={[965.8, 0.1, 2.5]} col={M.yellow} ry={Math.PI} rz={-0.14} />
  {[-6, 6].map((x) => <Lamp key={x} p={[960 + x, 0, 0.9]} bend={0.7} />)}
  {Array.from({length: 7}, (_, i) => {
    const r = ((f * 0.35 + i * 31) % 80) / 80;
    return <mesh key={'du' + i} geometry={sphG} material={M.dust}
      position={[950 + i * 3.4 + r * 2, 1 + r * 3.2, -4.5]} scale={0.8 + r * 1.4} />;
  })}
</group>);

const HillScene: React.FC<{st: Stage; f: number}> = ({st, f}) => {
  const dusk = st.shot === 'end';
  const sunA = 0.5 + (st.t - 24.8) * 0.055;
  return (<group>
    {dusk && <><mesh geometry={boxG} material={M.space2} position={[1080, 13, -34]} scale={[92, 26, 1]} />
      <Stars cx={1080} n={34} seed={77} /></>}
    <mesh geometry={boxG} material={M.grass} position={[1080, -0.06, -8]} scale={[80, 0.1, 56]} receiveShadow />
    <mesh geometry={sphG} material={M.land2} position={[1080, -2.65, -1.5]} scale={[10.5, 2.75, 7.5]} receiveShadow />
    <mesh geometry={sphG} material={M.land} position={[1066, -1.9, -7]} scale={[8, 2.1, 6]} />
    <mesh geometry={sphG} material={M.land} position={[1095, -2.1, -8]} scale={[9, 2.3, 6.5]} />
    <Mountains cx={1080} />
    <ClockFace p={[1080, 3.45, -7.2]} r={1.7} hand={0.9 + Math.max(0, st.t - 24.8) * 0.028} ghost />
    <mesh geometry={sphG} material={M.sun}
      position={[1080 + Math.cos(sunA) * 17, 4.5 + Math.sin(sunA) * 8.5, -30]} scale={dusk ? 3.2 : 2.5} />
    <mesh geometry={sphG} material={M.moon}
      position={[1080 - Math.cos(sunA) * 16, 6 + Math.cos(sunA) * 5, -30]} scale={1.5} />
    {[-11, -7.5, 8, 11.5].map((x, i) => <Tree key={x} p={[1080 + x, 0, -3.4 - (i % 2)]} s={1.05} pink={i === 1} />)}
    {/* flipping calendar */}
    <group position={[1082.2, 0, -2.6]}>
      <mesh geometry={cylG} material={M.woodD} position={[0, 0.8, 0]} scale={[0.08, 1.6, 0.08]} castShadow />
      <mesh geometry={boxG} material={M.white} position={[0, 2.35, 0]} scale={[1.9, 2.1, 0.1]} castShadow />
      <Sign p={[0, 3.05, 0.08]} text="100 YEARS" bg="#b2391f" fg="#ffffff" w={1.95} />
      {[0, 1, 2].map((i) => {
        const flip = st.shot === 'days' ? ((f * 0.16 + i * 0.33) % 1) : 0;
        return <mesh key={i} geometry={boxG} material={i % 2 ? M.winLit : M.white}
          position={[Math.sin(flip * Math.PI) * 0.55, 2.05 + flip * 0.5, 0.1 + i * 0.035]}
          rotation={[0, flip * 2.4, flip * 0.5]} scale={[1.55, 1.25, 0.035]} />;
      })}
    </group>
    <Sign p={[1079.3, 1.65, -3.2]} text={dusk ? 'TOO LATE?' : 'SLOWING...'} bg="#27493f" fg="#ffffff" w={2.4} />
    {Array.from({length: 18}, (_, i) => (
      <mesh key={'fl' + i} geometry={sphG} material={[M.flowerR, M.flowerY, M.flowerP][i % 3]}
        position={[1067 + i * 1.55, 0.22, -1.3 - (i % 3) * 0.8]} scale={0.09} />))}
    {dusk && <EarthBall p={[1092, 9.5, -22]} r={2.9} spin={st.earthSpin} frozen={0} f={f} />}
  </group>);
};

export const SetBefore: React.FC<P> = ({f, st, cam}) => (<>
  <ambientLight intensity={0.25} color="#fff2dd" />
  <directionalLight position={[cam.x + 7, 15, cam.z + 11]} intensity={0.55} color="#ffe3b8" />
  {st.shot === 'hook' && <SpaceScene st={st} f={f} />}
  {st.shot === 'city' && <CityScene st={st} f={f} />}
  {st.shot === 'cars' && <CarsScene st={st} f={f} />}
  {st.shot === 'buildings' && <BuildingsScene st={st} f={f} />}
  {st.shot === 'oceans' && <OceansScene st={st} f={f} />}
  {st.shot === 'you' && <YouScene st={st} f={f} />}
  {st.shot === 'wall' && <WallScene st={st} f={f} />}
  {st.shot === 'wind' && <WindScene st={st} f={f} />}
  {st.shot === 'restart' && <RestartScene st={st} f={f} />}
  {(st.shot === 'slow' || st.shot === 'days' || st.shot === 'end') && <HillScene st={st} f={f} />}
  <Scarf st={st} f={f} />
  <ThingsView t={st.things} f={f} cam={cam} />
</>);
export const SetAfter: React.FC<P> = () => null;
