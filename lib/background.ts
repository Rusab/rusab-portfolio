import { startRain } from './rain';
import { startStorm } from './storm';

export type Context2D = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;

/** An animated page background. The same code runs in a worker where possible, on the page otherwise. */
export interface Background {
  resize: (width: number, height: number) => void;
  setRunning: (running: boolean) => void;
  setScarlet?: (scarlet: boolean) => void;
}

export interface BackgroundStart {
  kind: 'rain' | 'storm';
  width: number;
  height: number;
  still: boolean; // reduced motion; only the storm uses it
}

export type BackgroundMessage =
  | { type: 'start'; canvas: OffscreenCanvas; options: BackgroundStart }
  | { type: 'resize'; width: number; height: number }
  | { type: 'running'; running: boolean }
  | { type: 'scarlet'; scarlet: boolean };

export const startBackground = (canvas: HTMLCanvasElement | OffscreenCanvas, { kind, width, height, still }: BackgroundStart) =>
  kind === 'rain' ? startRain(canvas, width, height) : startStorm(canvas, width, height, still);
