import type { Background, Context2D } from './background';

const FONT_SIZE = 14;
const TICK_MS = 50;

/** Falling binary. */
export function startRain(canvas: HTMLCanvasElement | OffscreenCanvas, startWidth: number, startHeight: number): Background | null {
  const ctx = canvas.getContext('2d') as Context2D | null;
  if (!ctx) return null;

  let width = 0;
  let height = 0;
  let timer: ReturnType<typeof setInterval> | undefined;
  const drops: number[] = []; // row of each column, starting above the screen

  const resize = (w: number, h: number) => {
    width = canvas.width = w;
    height = canvas.height = h;
    const columns = Math.ceil(width / FONT_SIZE);
    while (drops.length < columns) drops.push(Math.random() * -100);
    drops.length = columns;
  };

  const draw = () => {
    // Fading the last frame instead of clearing it leaves the trails
    ctx.fillStyle = 'rgba(5, 5, 5, 0.05)';
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = '#3b82f6';
    ctx.font = `${FONT_SIZE}px monospace`;
    for (let i = 0; i < drops.length; i++) {
      const y = drops[i] * FONT_SIZE;
      ctx.fillText(Math.random() < 0.5 ? '0' : '1', i * FONT_SIZE, y);
      if (y > height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  };

  const setRunning = (running: boolean) => {
    clearInterval(timer);
    if (running) timer = setInterval(draw, TICK_MS);
  };

  resize(startWidth, startHeight);
  setRunning(true);
  return { resize, setRunning };
}
