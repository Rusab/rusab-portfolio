import { BLUE, Box, Brain, CYAN, GREEN, Label, ORANGE, RED, Result, Trace, YELLOW, blob, draw, fade, random, round, signal, type Scene, type SceneInfo } from './shared';

// Brain, neck, teeth and brain-signal papers.

/* ---- Brain tumor segmentation ---- */
const TUMOR = [
  { d: blob(146, 88, 27, 25, 3, 0.3), gray: '#a9b1bd', color: BLUE },
  { d: blob(147, 88, 18, 17, 5, 0.25), gray: '#4b5563', color: ORANGE },
  { d: blob(148, 89, 11, 10, 8, 0.25), gray: '#f3f4f6', color: YELLOW },
];
const Tumor = ({ colored = false }: { colored?: boolean }) => (
  <>{TUMOR.map((t) => <path key={t.d} d={t.d} fill={colored ? t.color : t.gray} />)}</>
);
const GliomaScene: Scene = ({ step }) => (
  <>
    <g transform="translate(110 124) scale(1.12)"><Brain /></g>
    <Tumor />
    <Box x={112} y={54} w={68} h={68} color={BLUE} show={step >= 1} />
    <g style={fade(step >= 4)} fill="#0b1220" stroke={BLUE} strokeOpacity={0.6}>
      <rect x={246} y={14} width={140} height={140} />
      <rect x={238} y={22} width={140} height={140} />
    </g>
    <g style={fade(step >= 2)}>
      <path d="M180 54L230 30M180 122L230 170" stroke={BLUE} strokeWidth={1.5} strokeOpacity={0.7} />
      <svg x={230} y={30} width={140} height={140} viewBox="112 54 68 68">
        <rect x={112} y={54} width={68} height={68} fill="#7d8696" />
        <Tumor />
        <g style={fade(step >= 3)}><Tumor colored /></g>
      </svg>
      <rect x={230} y={30} width={140} height={140} fill="none" stroke={BLUE} strokeWidth={2.5} />
    </g>
    <Result right show={step >= 4} value="92.3%" label="Dice, tumor core" />
  </>
);

/* ---- Ischemic stroke ---- */
const LESION = blob(30, -8, 21, 28, 12, 0.35);
const CHANNELS = [
  { name: 'DWI', dice: '83.88%', tone: '#59616e', lesion: '#f9fafb' },
  { name: '+ ADC', dice: '85.86%', tone: '#9aa3b1', lesion: '#1f2937' },
  { name: '+ eDWI', dice: '87.49%', tone: '#6b7a99', lesion: '#dbeafe' },
];
const StrokeScene: Scene = ({ step }) => (
  <>
    {CHANNELS.map((c, i) => (
      <g key={c.name} style={fade(step >= i, 0, 1)}>
        <g transform={`translate(${70 + i * 130} 80) scale(0.76)`}>
          <Brain tone={c.tone} />
          <path d={LESION} fill={c.lesion} />
          <Trace d={LESION} color={ORANGE} show={step >= 3} width={4} fill={0.45} />
        </g>
        <Label x={70 + i * 130} y={170} middle bold color="#fff">{c.name}</Label>
        <Label x={70 + i * 130} y={190} middle color={i === 2 ? GREEN : '#9ca3af'}>{c.dice}</Label>
      </g>
    ))}
    <Result show={step >= 4} value="87.49%" label="Dice, all three" />
  </>
);

/* ---- Neck fractures ---- */
const NECK = Array.from({ length: 7 }, (_, i) => ({
  side: [82 - round(9 * Math.sin((i / 6) * 3.14)), 32 + i * 23] as const,
  tilt: -12 + i * 4,
  color: [BLUE, CYAN, GREEN, YELLOW, ORANGE, RED, '#c084fc'][i],
}));
const Neck = ({ front, colored }: { front?: boolean; colored?: boolean }) => (
  <>
    {NECK.map((v, i) => (
      <g key={v.color} transform={front ? `translate(82 ${v.side[1]})` : `translate(${v.side[0]} ${v.side[1]}) rotate(${v.tilt})`} fill={colored ? v.color : '#cbd5e1'}>
        {front ? (
          <path d="M-30 -5Q-34 0 -30 5L-16 8H16L30 5Q34 0 30 -5L16 -8H-16Z" />
        ) : (
          <><rect x={-17} y={-8} width={30} height={16} rx={3} /><path d={`M17 -3L${i === 6 ? 46 : 36} 3L${i === 6 ? 44 : 34} 9L17 5Z`} /></>
        )}
      </g>
    ))}
  </>
);
const NeckScene: Scene = ({ step }) => (
  <>
    <g style={fade(step === 0)}>
      {Array.from({ length: 9 }, (_, i) => (
        <g key={i} transform={`translate(200 ${216 - i * 21})`}>
          <ellipse rx={92} ry={26} fill="#1f2937" stroke="#64748b" />
          <ellipse rx={24} ry={9} fill="#cbd5e1" />
          <ellipse cy={9} rx={9} ry={4} fill="#1f2937" />
        </g>
      ))}
    </g>
    {[false, true].map((front) => (
      <g key={String(front)} style={fade(step >= 1, front ? 0.4 : 0)} transform={`translate(${front ? 166 : 12} 12)`}>
        <rect width={144} height={190} rx={4} fill="#111827" stroke="#334155" />
        <rect x={front ? 34 : 42} y={4} width={front ? 96 : 80} height={182} rx={34} fill="#273244" />
        <Neck front={front} />
        <g style={fade(step >= 3)}><Neck front={front} colored /></g>
        <Box x={34} y={14} w={98} h={172} color={BLUE} show={step === 2} />
      </g>
    ))}
    <g style={fade(step >= 4, 0.3)}>
      <path d="M118 136L352 96" stroke={RED} strokeWidth={1.5} />
      <circle cx={352} cy={96} r={38} fill="#0b1220" stroke={RED} strokeWidth={3} />
      <rect x={328} y={82} width={48} height={28} rx={5} fill={ORANGE} />
      <path d="M346 80L352 90L347 98L356 112" fill="none" stroke="#0b1220" strokeWidth={4} />
    </g>
    <Result right show={step >= 4} value="82.28%" label="F1, per patient" />
  </>
);

/* ---- Teeth ---- */
const TOOTH_COLORS = [BLUE, ORANGE, GREEN, '#c084fc', YELLOW, CYAN, RED];
const TEETH = Array.from({ length: 14 }, (_, i) => {
  const r = random(i + 2);
  const a = ((12 + i * 12) * Math.PI) / 180;
  const size = 11 + Math.abs(i - 6.5) * 0.9;
  const cx = round(200 - 138 * Math.cos(a));
  const cy = round(196 - 150 * Math.sin(a));
  const dots = Array.from({ length: 26 }, () => {
    const t = r() * 6.28;
    const k = Math.sqrt(r()) * size;
    return `M${round(cx + Math.cos(t) * k)} ${round(cy + Math.sin(t) * k)}h0`;
  }).join('');
  return { cx, cy, size: round(size), dots, color: TOOTH_COLORS[i % 7] };
});
const TeethScene: Scene = ({ step }) => (
  <g style={{ transform: step === 2 ? 'rotate(-9deg) scale(0.94)' : 'none', transformOrigin: '200px 130px', transition: 'transform 1.2s ease-in-out' }}>
    <path d={`M${TEETH.map((t) => `${t.cx},${t.cy}`).join('L')}`} fill="none" stroke="#9f5b64" strokeWidth={46} strokeLinejoin="round" strokeLinecap="round" style={fade(step === 0, 0, 0.8)} />
    {TEETH.map((t, i) => (
      <g key={t.cx}>
        <circle cx={t.cx} cy={t.cy} r={t.size} fill="#f1ede2" style={fade(step === 0)} />
        <path d={t.dots} stroke="#94a3b8" strokeWidth={3.5} strokeLinecap="round" style={fade(step >= 1 && step < 3)} />
        <path d={t.dots} stroke={t.color} strokeWidth={4.5} strokeLinecap="round" style={fade(step >= 3, i * 0.1)} />
      </g>
    ))}
    <Label x={200} y={140} middle color="#9ca3af">{step >= 3 ? 'one color per tooth' : ''}</Label>
    <Result show={step >= 4} value="0.84" label="mean IoU" />
  </g>
);

/* ---- Silent speech ---- */
const WAVES = [0, 1, 2, 3].map((i) => signal(176, 46 + i * 30, 200, 22, 20 + i));
const SpeechScene: Scene = ({ step }) => (
  <>
    <path d="M40 232C40 196 62 190 76 186V168H124V186C138 190 160 196 160 232Z" fill="#334155" />
    <ellipse cx={100} cy={118} rx={46} ry={58} fill="#c99a80" />
    <path d="M54 108C52 50 148 50 146 108C136 84 64 84 54 108Z" fill="#1f2937" />
    <path d="M76 116q8 5 16 0M108 116q8 5 16 0M88 148h24" fill="none" stroke="#4a2f26" strokeWidth={3} strokeLinecap="round" />
    <g style={fade(step === 0)}>
      <circle cx={160} cy={72} r={5} fill="#e2e8f0" /><circle cx={176} cy={60} r={8} fill="#e2e8f0" />
      <rect x={188} y={18} width={150} height={70} rx={35} fill="#e2e8f0" />
      <text x={263} y={64} textAnchor="middle" fontSize={32} fill="#0f172a">أ ب ت</text>
    </g>
    <g style={fade(step >= 1)}>
      <path d="M58 92Q100 44 142 92" fill="none" stroke={BLUE} strokeWidth={4} />
      {[[60, 88], [76, 74], [100, 68], [124, 74], [140, 88]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={6} fill={CYAN} />)}
    </g>
    <g style={fade(step === 1 || step === 2)}>
      {WAVES.map((d, i) => <path key={d} d={d} fill="none" stroke={i % 2 ? BLUE : CYAN} strokeWidth={2} pathLength={1} style={draw(step >= 1, 1.8, i * 0.15)} />)}
    </g>
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${178 + i * 70} 176)`} style={fade(step >= 2, i * 0.2)}>
        <rect width={62} height={34} rx={6} fill="#0f1b33" stroke={BLUE} />
        <Label x={31} y={22} middle size={14}>{`Team ${i + 1}`}</Label>
      </g>
    ))}
    {['ت', 'أ', 'ب'].map((w, i) => (
      <g key={w} style={fade(step === 3, i * 0.25)}>
        <path d={`M${209 + i * 70} 170V146`} stroke={BLUE} strokeWidth={2} />
        <rect x={182 + i * 70} y={92} width={54} height={54} rx={8} fill="#0b1220" stroke={i === 1 ? GREEN : '#475569'} strokeWidth={3} />
        <text x={209 + i * 70} y={129} textAnchor="middle" fontSize={28} fill={i === 1 ? GREEN : '#cbd5e1'}>{w}</text>
      </g>
    ))}
    {[56, 104, 76].map((h, i) => (
      <rect key={h} x={186 + i * 70} y={168 - h} width={46} height={h} rx={4} fill={i === 1 ? GREEN : BLUE} style={fade(step >= 4, i * 0.2, 0.85)} />
    ))}
  </>
);

export const headScenes = {
  glioma: {
    Draw: GliomaScene,
    label: 'Illustration: a brain tumor is found on an MRI, enlarged, and its three regions are colored.',
    steps: ['MRI of a brain', 'Find the tumor first', 'Zoom in on it', 'Color its three regions', 'Checked against nearby slices'],
  },
  stroke: {
    Draw: StrokeScene,
    label: 'Illustration: three kinds of MRI are added one by one, and the outline of a stroke gets more accurate.',
    steps: ['One kind of MRI', 'Add a second', 'Add a third', 'Outline the damaged area', 'More views, better outline'],
  },
  neck: {
    Draw: NeckScene,
    label: 'Illustration: a 3D neck scan is flattened into two views, the seven vertebrae are colored, and a fracture is found.',
    steps: ['A 3D scan of the neck', 'Flatten it into 2D views', 'Find the spine', 'Tell the seven bones apart', 'Check each one for a fracture'],
  },
  teeth: {
    Draw: TeethScene,
    label: 'Illustration: a row of teeth becomes a cloud of points, and each tooth gets its own color.',
    steps: ['A 3D model of the teeth', 'Turn it into points', 'Tilt and nudge it for training', 'Separate every tooth', 'Each tooth on its own'],
  },
  speech: {
    Draw: SpeechScene,
    label: 'Illustration: a person thinks of a word in silence, brain signals are recorded, and teams try to guess the word.',
    steps: ['Think of a word, silently', 'Record the brain signals', 'Every team gets the same data', 'Each one guesses the word', 'Then the results are compared'],
  },
} satisfies Record<string, SceneInfo>;
