'use client';

import { useEffect, useRef } from 'react';

interface Drop {
  x: number;
  y: number;
  speed: number;
  size: number;
  angle: number;
  spin: number;
  alpha: number;
  bits: string;
}

const WAVE_SPEED = 1400; // pixels per second

const makeDrop = (width: number, height: number): Drop => {
  const depth = Math.random();
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    speed: 50 + depth * 130,
    size: 5 + depth * 11,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() < 0.5 ? -1 : 1) * (6 + Math.random() * 8),
    alpha: 0.25 + depth * 0.5,
    bits: Array.from({ length: 7 }, () => (Math.random() < 0.5 ? '0' : '1')).join(''),
  };
};

const drawBinary = (ctx: CanvasRenderingContext2D, d: Drop) => {
  ctx.fillStyle = '#3b82f6';
  ctx.font = '14px monospace';
  for (let i = 0; i < d.bits.length; i++) {
    ctx.globalAlpha = d.alpha * (1 - i / d.bits.length);
    ctx.fillText(d.bits[i], d.x, d.y - i * 14);
  }
};

const drawTop = (ctx: CanvasRenderingContext2D, d: Drop) => {
  const trail = d.size * 7;
  const streak = ctx.createLinearGradient(0, d.y - trail, 0, d.y);
  streak.addColorStop(0, 'rgba(220, 38, 38, 0)');
  streak.addColorStop(1, 'rgba(239, 68, 68, 0.55)');
  ctx.globalAlpha = d.alpha;
  ctx.fillStyle = streak;
  ctx.fillRect(d.x - d.size * 0.35, d.y - trail, d.size * 0.7, trail);

  ctx.save();
  ctx.translate(d.x, d.y);
  ctx.rotate(d.angle);
  ctx.fillStyle = '#0a0a0a';
  ctx.beginPath();
  ctx.arc(0, 0, d.size, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = d.size * 0.42;
  ctx.strokeStyle = '#dc2626';
  for (let i = 0; i < 3; i++) {
    const from = (i * Math.PI * 2) / 3;
    ctx.beginPath();
    ctx.arc(0, 0, d.size * 0.85, from, from + 1.45);
    ctx.stroke();
  }
  ctx.fillStyle = '#fecaca';
  ctx.beginPath();
  ctx.arc(0, 0, d.size * 0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
};

/** Falling binary that turns into falling tops as a red shockwave passes over it. */
export default function ScarletStorm({ scarlet }: { scarlet: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scarletRef = useRef(scarlet);

  useEffect(() => {
    scarletRef.current = scarlet;
  }, [scarlet]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let drops: Drop[] = [];
    let wave = still ? Infinity : 0;
    let last = performance.now();
    let frame = 0;

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!still) wave = scarletRef.current ? wave + WAVE_SPEED * dt : 0;

      const cx = width / 2;
      const cy = Math.min(height * 0.4, 340);
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, width, height);

      for (const d of drops) {
        d.y += d.speed * dt;
        d.angle += d.spin * dt;
        if (d.y > height + 120) {
          d.y = -20;
          d.x = Math.random() * width;
        }
        if (Math.hypot(d.x - cx, d.y - cy) < wave) drawTop(ctx, d);
        else drawBinary(ctx, d);
      }

      const fade = 1 - wave / Math.hypot(width, height);
      if (wave > 0 && fade > 0) {
        ctx.globalAlpha = fade;
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 6 + 40 * (1 - fade);
        ctx.beginPath();
        ctx.arc(cx, cy, wave, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (!still) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = Math.min(60, Math.round((width * height) / 18000));
      drops = Array.from({ length: count }, () => makeDrop(width, height));
      if (still) draw(performance.now());
    };

    resize();
    window.addEventListener('resize', resize);
    if (!still) frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none opacity-50" />;
}
