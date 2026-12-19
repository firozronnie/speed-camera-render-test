// Solids for checkers: [x0,x1,y0,y1,z0,z1,name]. Background buildings only (heroes stay z>=0.2).
type Box = [number, number, number, number, number, number, string];
const row = (cx: number, z: number, h: number): Box[] =>
  [-11, -6.6, -2.2, 2.2, 6.6, 11].map((x) => [cx + x - 2, cx + x + 2, 0, h, z - 1.7, z + 1.7, 'building'] as Box);
export const SOLIDS: Box[] = [
  ...row(120, -7.9, 6.5), ...row(240, -7.9, 6.5), ...row(360, -8.5, 8),
  ...row(720, -8.5, 6.5), ...row(840, -7.9, 6.5), ...row(960, -7.9, 6),
  [841.95, 842.25, 0, 3.6, 0.05, 0.35, 'lamp post'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
