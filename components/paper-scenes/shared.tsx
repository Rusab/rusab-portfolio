import type { CSSProperties, ReactNode } from 'react';

// Shared pieces for the drawn paper illustrations. Every scene uses a 400 x 260 canvas.
// Generated coordinates are rounded so the server and every browser produce the same markup.

export const BLUE = '#3b82f6';
export const CYAN = '#22d3ee';
export const ORANGE = '#f97316';
export const GREEN = '#4ade80';
export const YELLOW = '#facc15';
export const RED = '#f87171';

export type Scene = (props: { step: number; id: string }) => ReactNode;
export type Point = [number, number];
export interface SceneInfo { Draw: Scene; label: string; steps: string[] }

export const fade = (visible: boolean, delay = 0, full = 1): CSSProperties => ({
  opacity: visible ? full : 0,
  transition: `opacity 0.6s ease ${visible ? delay : 0}s`,
});

/** For a path with pathLength={1}: draws itself when `drawn` turns true. */
export const draw = (drawn: boolean, seconds = 1.4, delay = 0): CSSProperties => ({
  strokeDasharray: 1,
  strokeDashoffset: drawn ? 0 : 1,
  transition: drawn ? `stroke-dashoffset ${seconds}s ease-in-out ${delay}s` : 'stroke-dashoffset 0s 0.6s',
});

export const round = (n: number) => Number(n.toFixed(1));

export const Result = ({ show, value, label, right }: { show: boolean; value: string; label: string; right?: boolean }) => (
  <g style={fade(show, 0.4)} transform={right ? 'translate(188 0)' : undefined}>
    <rect x={12} y={200} width={188} height={50} rx={6} fill="#050505" fillOpacity={0.88} stroke={GREEN} strokeOpacity={0.6} />
    <text x={24} y={222} fill={GREEN} fontSize={19} fontWeight={700}>{value}</text>
    <text x={24} y={241} fill="#d1d5db" fontSize={15}>{label}</text>
  </g>
);

export const Box = ({ x, y, w, h, color, show, delay }: { x: number; y: number; w: number; h: number; color: string; show: boolean; delay?: number }) => (
  <rect x={x} y={y} width={w} height={h} rx={3} fill="none" stroke={color} strokeWidth={3} style={fade(show, delay)} />
);

export const Label = ({ x, y, children, color = '#d1d5db', size = 15, middle, bold }: { x: number; y: number; children: ReactNode; color?: string; size?: number; middle?: boolean; bold?: boolean }) => (
  <text x={x} y={y} fill={color} fontSize={size} fontWeight={bold ? 700 : 400} textAnchor={middle ? 'middle' : 'start'}>{children}</text>
);

/** An outline that draws itself. */
export const Trace = ({ d, color, show, delay, width = 3, fill }: { d: string; color: string; show: boolean; delay?: number; width?: number; fill?: number }) => (
  <g style={fade(show)}>
    {fill !== undefined && <path d={d} fill={color} fillOpacity={fill} />}
    <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinejoin="round" strokeLinecap="round" pathLength={1} style={draw(show, 1.2, delay)} />
  </g>
);

/** Repeatable "random" numbers from 0 to 1. */
export const random = (seed: number) => {
  let s = seed * 7919 + 17;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
};

/** A smooth closed shape with an uneven edge. */
export const blob = (cx: number, cy: number, rx: number, ry: number, seed: number, wobble = 0.16, n = 11) => {
  const r = random(seed);
  const pts = Array.from({ length: n }, (_, i): Point => {
    const k = 1 - wobble / 2 + r() * wobble;
    const a = (i / n) * Math.PI * 2;
    return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k];
  });
  const mid = (a: Point, b: Point) => `${round((a[0] + b[0]) / 2)} ${round((a[1] + b[1]) / 2)}`;
  return `M${mid(pts[n - 1], pts[0])}${pts.map((p, i) => `Q${round(p[0])} ${round(p[1])} ${mid(p, pts[(i + 1) % n])}`).join('')}Z`;
};

/** A wavy signal running left to right. */
export const signal = (x: number, y: number, width: number, height: number, seed: number, shape: (t: number) => number = () => 1) => {
  const r = random(seed);
  const n = Math.round(width / 3);
  return `M${Array.from({ length: n + 1 }, (_, i) => `${round(x + (i / n) * width)},${round(y + (r() - 0.5) * height * shape(i / n))}`).join('L')}`;
};

/* ---- Anatomy used by more than one paper ---- */

const SULCI = Array.from({ length: 26 }, (_, i) => {
  const a = (i / 26) * Math.PI * 2 + 0.12;
  const at = (k: number, turn = 0) => `${round(Math.cos(a + turn) * 62 * k)} ${round(Math.sin(a + turn) * 78 * k)}`;
  return `M${at(0.98)}Q${at(0.86, i % 2 ? 0.1 : -0.1)} ${at(i % 3 ? 0.74 : 0.64)}`;
}).join('');

/** A brain seen from above, about 150 x 180, centred on 0,0. */
export const Brain = ({ tone = '#7d8696' }: { tone?: string }) => (
  <g>
    <ellipse rx={75} ry={91} fill="#4b5563" />
    <ellipse rx={69} ry={85} fill="#05070c" />
    <ellipse rx={63} ry={79} fill={tone} />
    <path d={SULCI} fill="none" stroke="#05070c" strokeOpacity={0.6} strokeWidth={2.5} strokeLinecap="round" />
    <path d="M0 -78V-30M0 34V78" stroke="#05070c" strokeWidth={2.5} />
    <path d="M-4 -26C-20 -34 -24 -18 -12 -4C-18 8 -22 24 -14 30C-4 20 -4 4 -4 -26ZM4 -26C20 -34 24 -18 12 -4C18 8 22 24 14 30C4 20 4 4 4 -26Z" fill="#05070c" />
  </g>
);

/** The sole of a foot lying on its side. */
export const Foot = () => (
  <g transform="translate(350 66) rotate(90)" fill="#c99a80">
    <path d="M62 295C36 295 26 272 30 245C34 215 44 195 36 165C30 145 12 130 12 102C12 74 34 60 62 60C94 58 114 78 112 112C110 150 100 170 100 215C100 260 92 295 62 295Z" />
    <ellipse cx="28" cy="37" rx="17" ry="22" />
    <ellipse cx="56" cy="31" rx="11" ry="17" />
    <ellipse cx="76" cy="36" rx="10" ry="15" />
    <ellipse cx="93" cy="46" rx="9" ry="13" />
    <ellipse cx="108" cy="60" rx="8" ry="11" />
  </g>
);
