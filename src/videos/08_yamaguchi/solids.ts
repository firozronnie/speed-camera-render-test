// Solids for checkers: [x0,x1,y0,y1,z0,z1,name]. Own Hiroshima/Nagasaki set (no downtown template).
type Box = [number, number, number, number, number, number, string];
const houses = (cx: number): Box[] => [-11, -6.6, -2.2, 2.2, 6.6, 11].map((x) => [cx + x - 2, cx + x + 2, 0, 4.6, -9.6, -6.2, 'house'] as Box);
export const SOLIDS: Box[] = [
  ...houses(0), ...houses(120), ...houses(360),
  [233.4, 246.6, 0, 4.4, -4.6, -4.2, 'office back wall'],
  [233.4, 233.8, 0, 4.4, -4.6, 3.4, 'office left wall'],
  [246.2, 246.6, 0, 4.4, -4.6, 3.4, 'office right wall'],
  [239.7, 240.9, 0, 0.85, -1.15, -0.35, 'boss desk'],
  [352.6, 356.6, 0, 1.1, -4.6, -2.2, 'hiroshima diorama'],
  [363.4, 367.4, 0, 1.1, -4.6, -2.2, 'nagasaki diorama'],
  [-0.25, 0.25, 0, 3.4, -3.4, -3.1, 'torii post'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
