'use client';

import { useEffect, useRef } from 'react';
import { startBackground, type Background, type BackgroundMessage, type BackgroundStart } from '@/lib/background';

type Running = Background & { stop: () => void };

/** Draws in a worker, so a busy page (or a browser extension scanning it) cannot freeze the animation. */
const startInWorker = (canvas: HTMLCanvasElement, options: BackgroundStart): Running => {
  const worker = new Worker(new URL('../lib/background.worker.ts', import.meta.url), { type: 'module' });
  const send = (message: BackgroundMessage, transfer: Transferable[] = []) => worker.postMessage(message, transfer);
  const offscreen = canvas.transferControlToOffscreen();
  send({ type: 'start', canvas: offscreen, options }, [offscreen]);
  return {
    resize: (width, height) => send({ type: 'resize', width, height }),
    setRunning: (running) => send({ type: 'running', running }),
    setScarlet: (scarlet) => send({ type: 'scarlet', scarlet }),
    stop: () => worker.terminate(),
  };
};

const startOnPage = (canvas: HTMLCanvasElement, options: BackgroundStart): Running | null => {
  const background = startBackground(canvas, options);
  return background && { ...background, stop: () => background.setRunning(false) };
};

interface Props {
  kind: BackgroundStart['kind'];
  scarlet?: boolean;
  className: string;
}

export default function BackgroundCanvas({ kind, scarlet = false, className }: Props) {
  const holderRef = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef<Running | null>(null);

  useEffect(() => {
    const holder = holderRef.current;
    if (!holder) return;

    // A canvas can be handed to a worker only once, so each mount gets a new one
    const canvas = document.createElement('canvas');
    holder.append(canvas);
    const options = {
      kind,
      width: window.innerWidth,
      height: window.innerHeight,
      still: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    };
    const inWorker = 'OffscreenCanvasRenderingContext2D' in window && 'transferControlToOffscreen' in canvas;
    const background = inWorker ? startInWorker(canvas, options) : startOnPage(canvas, options);
    backgroundRef.current = background;

    const handleResize = () => background?.resize(window.innerWidth, window.innerHeight);
    const handleVisibility = () => background?.setRunning(!document.hidden);
    window.addEventListener('resize', handleResize);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
      background?.stop();
      backgroundRef.current = null;
      canvas.remove();
    };
  }, [kind]);

  // After the effect above, so a new background is told the current colour
  useEffect(() => {
    backgroundRef.current?.setScarlet?.(scarlet);
  }, [kind, scarlet]);

  return <div ref={holderRef} aria-hidden="true" className={`fixed inset-0 z-0 pointer-events-none ${className}`} />;
}
