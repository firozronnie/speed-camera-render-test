// Light story: day Hiroshima -> golden after blast -> workshop office -> golden memorial. No grocery store FX.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day'], [11.33, 'golden'], [23.21, 'workshop'], [33.94, 'golden']];
export const INTERIOR = {shots: ['office', 'boss', 'flash'], centre: [240, 0] as [number, number], pool: [240, 0, 0] as [number, number, number],
  lamp: [240, 3.1, 0.5] as [number, number, number], lampPt: [240, 3.0, 0.5] as [number, number, number], cool: [240, 2.6, -3] as [number, number, number], warm: [240, 3.2, 1] as [number, number, number]};
export const MOOD = (_f: number) => 0;
export const STORE_FX = false;
