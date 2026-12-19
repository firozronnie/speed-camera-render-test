// Light story: space day -> golden city -> day beats/wall/wind -> golden restart/dusk hill. No store FX.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day'], [3.77, 'golden'], [11.33, 'day'], [20.71, 'golden'], [24.8, 'day'], [33.99, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 3.1, 0.5] as [number, number, number], lampPt: [0, 3.0, 0.5] as [number, number, number], cool: [0, 2.6, -3] as [number, number, number], warm: [0, 3.2, 1] as [number, number, number]};
export const MOOD = (_f: number) => 0;
export const STORE_FX = false;
