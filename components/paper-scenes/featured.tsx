import type { CSSProperties } from 'react';
import { BLUE, CYAN, Foot, GREEN, ORANGE, Result, draw, fade, type Point, type Scene, type SceneInfo } from './shared';

/* ------------------------------------------------ Diabetic foot ulcers */

const Ulcer = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <g>
    <ellipse cx={x} cy={y} rx={r * 1.35} ry={r * 1.15} fill="#b45353" opacity={0.55} />
    <ellipse cx={x} cy={y} rx={r} ry={r * 0.82} fill="#7f1d1d" />
    <ellipse cx={x - r * 0.2} cy={y - r * 0.15} rx={r * 0.45} ry={r * 0.35} fill="#dc2626" />
  </g>
);

const UlcerScene: Scene = ({ step }) => {
  const move = (x: number, y: number, on: boolean): CSSProperties => ({
    transform: on ? `translate(${x}px, ${y}px)` : 'none',
    transition: 'transform 0.9s ease-in-out',
  });
  const box = { rx: 3, fill: 'none', strokeWidth: 3 };

  return (
    <>
      <Foot />
      <Ulcer x={245} y={106} r={15} />
      <Ulcer x={90} y={130} r={13} />

      {/* First detector: finds one ulcer and misses the other. */}
      <g style={fade(step === 1 || step === 2)}>
        <g style={move(6, 3, step >= 3)}>
          <rect {...box} x={211} y={76} width={56} height={50} stroke={BLUE} />
        </g>
      </g>
      {/* Second detector: finds both. */}
      <g style={fade(step === 2)}>
        <g style={move(-9, -5, step >= 3)}>
          <rect {...box} x={226} y={84} width={56} height={54} stroke={ORANGE} />
        </g>
        <rect {...box} x={62} y={104} width={56} height={52} stroke={ORANGE} />
      </g>
      {/* The two answers blended. */}
      <g style={fade(step >= 3)}>
        <rect {...box} x={217} y={79} width={56} height={52} stroke={GREEN} strokeWidth={4} />
        <rect {...box} x={62} y={104} width={56} height={52} stroke={GREEN} strokeWidth={4} />
      </g>
      <Result show={step >= 4} value="86.4%" label="mAP on DFUC2020" />
    </>
  );
};

/* ------------------------------------------------ Carotid artery wall */

const ROI = { x: 40, y: 138, width: 320, height: 72 };
const WALL_THICKNESS = 15;
// The same curve the background illustration was generated with.
const wallY = (x: number) => 165 + 7 * Math.sin((x / 400) * 3.1 + 0.3) - 3 * Math.sin((x / 400) * 7);
const wallXs = Array.from({ length: 31 }, (_, i) => 50 + i * 10);
const line = (offset: number) => wallXs.map((x) => `${x},${(wallY(x) + offset).toFixed(1)}`);
const INNER = `M${line(0).join('L')}`;
const OUTER = `M${line(WALL_THICKNESS).join('L')}`;
const BAND = `${INNER}L${line(WALL_THICKNESS).reverse().join('L')}Z`;

/** The wall as one network stage sees it: a small grid, with cells lit where the wall is. */
const stageCells = (cell: number) => {
  const cells: { x: number; y: number }[] = [];
  for (let x = 0; x < 72; x += cell) {
    for (let y = 0; y < 36; y += cell) {
      const middle = 18 + (wallY(50 + ((x + cell / 2) / 72) * 300) - 167) * 0.9;
      if (Math.abs(y + cell / 2 - middle) < Math.max(cell / 2, 4)) cells.push({ x, y });
    }
  }
  return cells;
};
const STAGES = [12, 6, 3, 1.5].map((cell) => ({ cell, cells: stageCells(cell) }));

const CarotidScene: Scene = ({ step }) => (
  <>
    <image href="/papers/carotid-illustration.webp" width={400} height={260} preserveAspectRatio="none" />
    <path
      d={`M0 0H400V260H0ZM${ROI.x} ${ROI.y}V${ROI.y + ROI.height}H${ROI.x + ROI.width}V${ROI.y}Z`}
      fill="#000"
      fillOpacity={0.6}
      style={fade(step >= 1)}
    />
    <rect {...ROI} rx={3} fill="none" stroke={BLUE} strokeWidth={2.5} pathLength={1} style={{ ...draw(step >= 1, 1), ...(step === 0 ? { opacity: 0 } : {}) }} />

    {/* Coarse to fine views of the wall, which then merge. */}
    {STAGES.map((stage, i) => (
      <g
        key={stage.cell}
        style={{
          opacity: step === 2 ? 1 : 0,
          transform: step >= 3 ? 'translate(164px, 156px) scale(1.6)' : `translate(${26 + i * 92}px, 34px)`,
          transition: step >= 2 ? `transform 0.9s ease-in-out, opacity 0.7s ease ${step === 2 ? i * 0.25 : 0.25}s` : 'opacity 0.3s',
        }}
      >
        <rect width={72} height={36} fill="#04101f" stroke={CYAN} strokeOpacity={0.7} />
        {stage.cells.map((c) => (
          <rect key={`${c.x}-${c.y}`} x={c.x} y={c.y} width={stage.cell} height={stage.cell} fill={CYAN} />
        ))}
      </g>
    ))}

    <path d={BAND} fill={CYAN} fillOpacity={0.35} style={fade(step >= 3, 0.9)} />
    <g style={fade(step >= 3)} fill="none" strokeWidth={2.5} strokeLinecap="round">
      <path d={INNER} stroke={CYAN} pathLength={1} style={draw(step >= 3, 1.4, 0.4)} />
      <path d={OUTER} stroke={ORANGE} pathLength={1} style={draw(step >= 3, 1.4, 0.4)} />
    </g>

    {/* Thickness, measured square to the wall. */}
    {[80, 130, 180, 230, 280, 330].map((x, i) => {
      const slope = (wallY(x + 1) - wallY(x - 1)) / 2;
      return (
        <line
          key={x}
          x1={x}
          y1={(wallY(x) - 3).toFixed(1)}
          x2={(x - slope * WALL_THICKNESS).toFixed(1)}
          y2={(wallY(x) + WALL_THICKNESS + 3).toFixed(1)}
          stroke="#fff"
          strokeWidth={2.5}
          style={fade(step >= 4, i * 0.12)}
        />
      );
    })}
  </>
);

/* ------------------------------------------------ Coronary arteries */

interface Vessel { curve: [Point, Point, Point, Point]; from: number; to: number; narrowAt?: number }

const VESSELS: Vessel[] = [
  { curve: [[64, 26], [120, 20], [150, 62], [196, 84]], from: 15, to: 13 },
  { curve: [[196, 84], [262, 112], [300, 150], [330, 232]], from: 12, to: 5, narrowAt: 0.42 },
  { curve: [[196, 84], [180, 130], [196, 180], [158, 236]], from: 10, to: 4 },
  { curve: [[240, 104], [300, 96], [340, 110], [378, 92]], from: 7, to: 3 },
  { curve: [[186, 136], [140, 150], [110, 180], [62, 184]], from: 6, to: 2.5 },
  { curve: [[306, 176], [270, 196], [262, 220], [236, 246]], from: 5, to: 2.5 },
  { curve: [[130, 46], [100, 84], [84, 96], [44, 112]], from: 6, to: 2.5 },
];

const curveAt = ([a, b, c, d]: Vessel['curve'], t: number): Point => {
  const u = 1 - t;
  const mix = (i: 0 | 1) => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i];
  return [mix(0), mix(1)];
};

/** A vessel outline that tapers along its length, pinched where it is narrowed. */
const vesselShape = (v: Vessel) => {
  const left: string[] = [];
  const right: string[] = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    const [x, y] = curveAt(v.curve, t);
    const [ax, ay] = curveAt(v.curve, Math.max(0, t - 0.01));
    const [bx, by] = curveAt(v.curve, Math.min(1, t + 0.01));
    const length = Math.hypot(bx - ax, by - ay);
    const pinch = v.narrowAt === undefined ? 1 : 1 - 0.78 * Math.exp(-(((t - v.narrowAt) / 0.06) ** 2));
    const half = ((v.from + (v.to - v.from) * t) / 2) * pinch;
    const nx = (-(by - ay) / length) * half;
    const ny = ((bx - ax) / length) * half;
    left.push(`${(x + nx).toFixed(1)},${(y + ny).toFixed(1)}`);
    right.push(`${(x - nx).toFixed(1)},${(y - ny).toFixed(1)}`);
  }
  return `M${left.join('L')}L${right.reverse().join('L')}Z`;
};

export const TREE = VESSELS.map((v) => ({
  shape: vesselShape(v),
  middle: `M${v.curve[0]}C${v.curve[1]} ${v.curve[2]} ${v.curve[3]}`,
}));
const [NX, NY] = curveAt(VESSELS[1].curve, VESSELS[1].narrowAt!).map((n) => Number(n.toFixed(1)));
const LENS = { x: 88, y: 196, r: 50, zoom: 3.2 };

const CoronaryScene: Scene = ({ step, id }) => {
  const shapes = TREE.map((v) => <path key={v.shape} d={v.shape} />);
  return (
    <>
      <defs>
        <mask id={`${id}-trace`}>
          {TREE.map((v, i) => (
            <path
              key={v.middle}
              d={v.middle}
              pathLength={1}
              fill="none"
              stroke="#fff"
              strokeWidth={22}
              style={draw(step >= 1, 1, [0, 0.7, 0.7, 1.1, 1.2, 1.5, 0.5][i])}
            />
          ))}
        </mask>
        <clipPath id={`${id}-lens`}>
          <circle cx={LENS.x} cy={LENS.y} r={LENS.r} />
        </clipPath>
      </defs>
      <image href="/papers/angiogram-illustration.webp" width={400} height={260} preserveAspectRatio="none" />
      <g fill="#14161a" opacity={0.78} style={{ filter: 'blur(0.8px)' }}>{shapes}</g>
      <g style={fade(step >= 1)}>
        <g fill={CYAN} mask={`url(#${id}-trace)`}>{shapes}</g>
      </g>

      {/* Searching along the tree, then settling on the narrowing. */}
      <circle
        r={20}
        fill={ORANGE}
        fillOpacity={0.18}
        stroke={ORANGE}
        strokeWidth={2.5}
        style={{
          opacity: step >= 2 ? 1 : 0,
          transform: step >= 3 ? `translate(${NX}px, ${NY}px)` : step === 2 ? 'translate(176px, 196px)' : 'translate(96px, 30px)',
          transition: 'transform 1s ease-in-out, opacity 0.5s',
        }}
      />
      <g style={fade(step === 3, 0.7)}>
        <line x1={NX - 18} y1={NY + 8} x2={LENS.x + 44} y2={LENS.y - 24} stroke={ORANGE} strokeWidth={2} />
        <g clipPath={`url(#${id}-lens)`}>
          <circle cx={LENS.x} cy={LENS.y} r={LENS.r} fill="#0b1220" />
          <g fill={CYAN} transform={`translate(${LENS.x - NX * LENS.zoom} ${LENS.y - NY * LENS.zoom}) scale(${LENS.zoom})`}>{shapes}</g>
        </g>
        <circle cx={LENS.x} cy={LENS.y} r={LENS.r} fill="none" stroke={ORANGE} strokeWidth={3} />
      </g>
      <Result show={step >= 4} value="90.35%" label="Dice, whole artery" />
    </>
  );
};

export const featuredScenes = {
  ulcer: {
    Draw: UlcerScene,
    label: 'Illustration: two detectors mark ulcers on a foot, and their boxes are blended into one result.',
    steps: ['A photo of a foot', 'YOLOv8 spots one ulcer', 'Faster R-CNN spots both', 'Their boxes are blended', 'One answer from both'],
  },
  carotid: {
    Draw: CarotidScene,
    label: 'Illustration: the carotid artery wall is found, outlined and measured on an ultrasound image.',
    steps: ['Ultrasound of the neck artery', 'Zoom in on the wall', 'See it from coarse to fine', 'Merge, then outline the wall', 'Measure its thickness'],
  },
  coronary: {
    Draw: CoronaryScene,
    label: 'Illustration: the coronary arteries are traced on an X-ray angiogram and a narrowing is found.',
    steps: ['X-ray of the heart arteries', 'Trace the whole artery tree', 'Search for narrow spots', 'Found: a narrowing', 'Traced automatically'],
  },
} satisfies Record<string, SceneInfo>;
