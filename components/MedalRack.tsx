'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Image from 'next/image';
import SpinningTop from './SpinningTop';
import type { BeybladeMedal } from '@/data/medals';

const awardColor: Record<BeybladeMedal['metal'], string> = {
  gold: 'text-[#fcd34d]',
  silver: 'text-[#d1d5db]',
  bronze: 'text-[#e39a63]',
};

const RIBBON_WIDTH = 48;
const RIBBON_HEIGHT = 72;
const RIBBON_POINTS = 24;

/** Ribbon outline, given how far it is turned at each point from the medal (first) to the top (last). */
const ribbonPath = (angles: number[]) => {
  const edge = (side: 1 | -1) =>
    angles.map((angle, i) => {
      const x = RIBBON_WIDTH / 2 + side * (RIBBON_WIDTH / 2) * Math.cos(angle);
      const y = RIBBON_HEIGHT * (1 - i / (angles.length - 1));
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    });
  return `M${[...edge(-1), ...edge(1).reverse()].join('L')}Z`;
};

const FLAT_RIBBON = ribbonPath(Array(RIBBON_POINTS).fill(0));

/** Turns the medal on a soft spring and lets the twist travel up the ribbon behind it. */
function useFlip(flipped: boolean) {
  const discRef = useRef<HTMLSpanElement>(null);
  const ribbonRef = useRef<SVGPathElement>(null);
  const motion = useRef({ velocity: 0, angles: Array<number>(RIBBON_POINTS).fill(0) });

  useEffect(() => {
    const target = flipped ? Math.PI : 0;
    const m = motion.current;
    const draw = () => {
      if (discRef.current) discRef.current.style.transform = `rotateY(${m.angles[0]}rad)`;
      ribbonRef.current?.setAttribute('d', ribbonPath(m.angles));
    };
    const settle = () => {
      m.velocity = 0;
      m.angles.fill(target);
      draw();
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      settle();
      return;
    }

    const step = 1 / 240;
    let last = performance.now();
    let owed = 0;
    let frame = 0;
    const tick = (now: number) => {
      owed += Math.min(Math.max(now - last, 0) / 1000, 0.05);
      last = now;
      for (; owed >= step; owed -= step) {
        m.velocity += (70 * (target - m.angles[0]) - 13.5 * m.velocity) * step;
        m.angles[0] += m.velocity * step;
        for (let i = 1; i < RIBBON_POINTS; i++) m.angles[i] += (m.angles[i - 1] - m.angles[i]) * 0.35;
      }
      const resting = Math.abs(m.velocity) < 0.01 && m.angles.every((a) => Math.abs(a - target) < 0.002);
      if (resting) {
        settle();
        return;
      }
      draw();
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [flipped]);

  return { discRef, ribbonRef };
}

function FlipMedal({ medal }: { medal: BeybladeMedal }) {
  const [flipped, setFlipped] = useState(false);
  const [loaded, setLoaded] = useState({ front: false, back: false });
  const ready = loaded.front && loaded.back;
  const { discRef, ribbonRef } = useFlip(flipped);
  const gradient = useId();

  return (
    <li className="w-[calc(50%-0.5rem)] md:w-52 flex flex-col items-center text-center">
      <button
        type="button"
        aria-pressed={flipped}
        aria-busy={!ready}
        aria-label={`${medal.award}, ${medal.tournament}. Flip the medal over.`}
        onClick={() => setFlipped((f) => !f)}
        // A mouse flips by hovering; touch and keyboard flip by pressing.
        onPointerEnter={(e) => e.pointerType === 'mouse' && setFlipped(true)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && setFlipped(false)}
        className="relative block w-36 md:w-44 pt-16 cursor-pointer rounded-2xl"
      >
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${RIBBON_WIDTH} ${RIBBON_HEIGHT}`}
          className="absolute inset-x-0 top-0 mx-auto w-12 h-[72px]"
        >
          <linearGradient id={gradient} gradientUnits="userSpaceOnUse" x1="0" x2={RIBBON_WIDTH} y1="0" y2="0">
            <stop offset="0" stopColor="var(--color-blue-800)" />
            <stop offset="0.5" stopColor="var(--color-blue-500)" />
            <stop offset="1" stopColor="var(--color-blue-800)" />
          </linearGradient>
          <path ref={ribbonRef} d={FLAT_RIBBON} fill={`url(#${gradient})`} stroke="var(--color-blue-800)" strokeLinejoin="round" />
        </svg>
        <span className="relative block w-36 h-36 md:w-44 md:h-44">
          {/* A spinning top holds the medal's place until both photos are in. */}
          <span
            aria-hidden="true"
            className={`absolute inset-0 flex items-center justify-center rounded-full border border-blue-500/30 bg-black/50 transition-opacity duration-500 ${ready ? 'opacity-0' : ''}`}
          >
            {!ready && <SpinningTop className="w-20 h-20 md:w-24 md:h-24" />}
          </span>
          <span className={`absolute inset-0 [perspective:900px] transition-opacity duration-500 ${ready ? '' : 'opacity-0'}`}>
            <span ref={discRef} className="absolute inset-0 [transform-style:preserve-3d]">
              {(['front', 'back'] as const).map((side) => (
                <Image
                  key={side}
                  src={`/medals/${medal.image}-${side}.webp`}
                  alt=""
                  fill
                  unoptimized // already sized; resizing on request made the first visit slow
                  loading="eager"
                  fetchPriority="low"
                  onLoad={() => setLoaded((l) => ({ ...l, [side]: true }))}
                  onError={() => setLoaded((l) => ({ ...l, [side]: true }))}
                  className={`absolute inset-0 rounded-full object-contain [backface-visibility:hidden] ${side === 'back' ? '[transform:rotateY(180deg)]' : ''}`}
                />
              ))}
            </span>
          </span>
        </span>
      </button>
      <p className={`mt-4 font-bold ${awardColor[medal.metal]}`}>{medal.award}</p>
      <p className="text-gray-300 text-balance">{medal.tournament}</p>
    </li>
  );
}

/** Photos of the real medals, hanging from ribbons. Each one flips to show its back. */
export default function MedalRack({ medals }: { medals: BeybladeMedal[] }) {
  if (medals.length === 0) return null;

  return (
    <section className="mb-20" aria-labelledby="medals-heading">
      <h2 id="medals-heading" className="text-2xl md:text-3xl font-bold text-center mb-2">
        The medals so far
      </h2>
      <p className="text-gray-400 text-center mb-8">Flip one over to see the back.</p>
      <ul className="flex flex-wrap justify-center gap-x-4 gap-y-10">
        {medals.map((m) => (
          <FlipMedal key={m.image} medal={m} />
        ))}
      </ul>
    </section>
  );
}
