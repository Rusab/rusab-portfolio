'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import type { SceneInfo } from './paper-scenes/shared';
import { featuredScenes } from './paper-scenes/featured';
import { headScenes } from './paper-scenes/head';
import { chestScenes } from './paper-scenes/chest';
import { otherScenes } from './paper-scenes/other';

// Drawn illustrations of how each paper works. None of them contain patient images.
const scenes = { ...featuredScenes, ...headScenes, ...chestScenes, ...otherScenes };
export type VisualKind = keyof typeof scenes;

const STEP_MS = 3200;

export default function PaperVisual({ kind }: { kind: VisualKind }) {
  const { Draw, label, steps }: SceneInfo = scenes[kind];
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();
  const inView = useInView(ref, { amount: 0.4 });
  const still = useReducedMotion();
  const [playing, setPlaying] = useState(0);
  const step = still ? steps.length - 1 : playing;

  useEffect(() => {
    if (!inView || still) return;
    const timer = setTimeout(() => setPlaying((s) => (s + 1) % steps.length), STEP_MS);
    return () => clearTimeout(timer);
  }, [inView, still, playing, steps.length]);

  return (
    <div ref={ref} className="w-full max-w-md lg:w-[380px] shrink-0 self-start mx-auto lg:mx-0 rounded-lg overflow-hidden border border-white/10 bg-[#070b14]">
      <svg viewBox="0 0 400 260" role="img" aria-label={label} className="block w-full h-auto">
        <Draw step={step} id={id} />
      </svg>
      <div aria-hidden="true" className="px-4 py-3 border-t border-white/10">
        <p className="text-sm text-gray-200 mb-2">{steps[step]}</p>
        <div className="flex gap-1.5">
          {steps.map((s, i) => (
            <span key={s} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i <= step ? 'bg-blue-500' : 'bg-white/10'}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
