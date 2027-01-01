import { startBackground, type Background, type BackgroundMessage } from './background';

let background: Background | null = null;

self.onmessage = ({ data }: MessageEvent<BackgroundMessage>) => {
  if (data.type === 'start') background = startBackground(data.canvas, data.options);
  else if (data.type === 'resize') background?.resize(data.width, data.height);
  else if (data.type === 'running') background?.setRunning(data.running);
  else background?.setScarlet?.(data.scarlet);
};
