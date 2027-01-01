import { TREE } from './featured';
import { BLUE, Box, CYAN, GREEN, Label, ORANGE, RED, Result, Trace, YELLOW, blob, fade, random, round, type Point, type Scene, type SceneInfo } from './shared';

// Heart, artery and lung papers, including the lung cancer slides.

/* ---- Carotid plaque on MRI ---- */
const WALL = blob(128, 112, 74, 72, 4, 0.12);
const LUMEN = blob(146, 98, 36, 34, 9, 0.18);
const PLAQUE = blob(104, 140, 24, 18, 6, 0.3);
const TISSUE = Array.from({ length: 9 }, (_, i) => blob(20 + (i % 3) * 110, 20 + Math.floor(i / 3) * 105, 62, 50, i + 30, 0.5));
const PlaqueScene: Scene = ({ step }) => (
  <>
    <svg width={250} height={260} viewBox="0 0 250 260">
      <rect width={250} height={260} fill="#1b212b" />
      {TISSUE.map((d, i) => <path key={d} d={d} fill={i % 2 ? '#262e3a' : '#313b49'} />)}
      <path d={WALL} fill="#aab3c0" /><path d={PLAQUE} fill="#717b8a" /><path d={LUMEN} fill="#05070c" />
      <Trace d={WALL} color={ORANGE} show={step >= 1} />
      <Trace d={LUMEN} color={CYAN} show={step >= 1} delay={0.5} />
      <path d={WALL + LUMEN} fillRule="evenodd" fill={ORANGE} style={fade(step >= 2, 0, 0.35)} />
      <Trace d={PLAQUE} color={YELLOW} show={step >= 2} delay={0.4} fill={0.4} />
    </svg>
    {[70, 42, 96, 58, 110, 34, 82].map((h, i) => (
      <rect key={h} x={268 + i * 17} y={170 - h} width={11} height={h} rx={2} fill={i % 3 ? BLUE : CYAN} style={fade(step >= 3, i * 0.1)} />
    ))}
    <g style={fade(step >= 3)}><Label x={326} y={190} middle size={14}>466 measurements</Label></g>
    <Result right show={step >= 4} value="86.94%" label="accuracy" />
  </>
);

/* ---- CASR-Net: cleaning, tracing, refining ---- */
const STRAYS = [blob(70, 60, 13, 5, 2, 0.4), blob(330, 190, 15, 6, 7, 0.4), blob(300, 226, 9, 5, 3, 0.4), blob(128, 196, 12, 5, 11, 0.4)];
const CasrScene: Scene = ({ step }) => {
  const shapes = TREE.map((v) => <path key={v.shape} d={v.shape} />);
  const flip = 'translate(400 0) scale(-1 1)';
  return (
    <>
      <image href="/papers/angiogram-illustration.webp" width={400} height={260} preserveAspectRatio="none" />
      <rect width={400} height={260} fill="#8b9099" style={fade(step === 0, 0, 0.5)} />
      <g transform={flip} fill="#14161a">
        <g opacity={0.3}>{shapes}</g>
        <g style={fade(step >= 1, 0, 0.8)}>{shapes}</g>
      </g>
      <g transform={flip} fill={CYAN} style={fade(step >= 2)}>{shapes}</g>
      <g fill={step >= 3 ? RED : CYAN} style={{ ...fade(step === 2 || step === 3), transition: 'opacity 0.6s, fill 0.4s' }}>
        {STRAYS.map((d) => <path key={d} d={d} />)}
      </g>
      <g stroke={RED} strokeWidth={3} style={fade(step === 3, 0.5)}>
        {[[70, 60], [330, 190], [300, 226], [128, 196]].map(([x, y]) => <path key={x} d={`M${x - 14} ${y - 14}l28 28m0 -28l-28 28`} />)}
      </g>
      <Result right show={step >= 4} value="76.10%" label="Dice" />
    </>
  );
};

/* ---- ECG rhythms as a graph ---- */
const BEATS = [20, 92, 164, 212, 308];
const ECG = `M0 80${BEATS.map((x) => `L${x} 80Q${x + 7} 68 ${x + 14} 80L${x + 19} 80L${x + 23} 88L${x + 29} 26L${x + 35} 102L${x + 39} 80L${x + 46} 80Q${x + 55} 60 ${x + 64} 80`.replace(x === 164 ? /L\d+ 80Q\d+ 60 \d+ 80$/ : /$^/, '')).join('')}L400 80`;
const NODES = Array.from({ length: 10 }, (_, i) => {
  const beat = BEATS[Math.floor(i / 2)];
  const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
  return { from: [beat + (i % 2 ? 35 : 29), i % 2 ? 102 : 26] as const, to: [round(300 + 56 * Math.cos(a)), round(186 + 56 * Math.sin(a))] as const };
});
const EcgScene: Scene = ({ step }) => (
  <>
    <path d={Array.from({ length: 20 }, (_, i) => `M${i * 20} 0V120`).join('') + Array.from({ length: 7 }, (_, i) => `M0 ${i * 20}H400`).join('')} stroke="#7f1d1d" strokeOpacity={0.45} />
    <path d={ECG} fill="none" stroke="#e5e7eb" strokeWidth={2.5} strokeLinejoin="round" />
    <path d={`M${NODES.map((n) => n.to.join(',')).join('L')}Z`} fill={BLUE} fillOpacity={step >= 3 ? 0.25 : 0} stroke={BLUE} strokeWidth={3} style={fade(step >= 2, 0.9)} />
    {NODES.map((n, i) => {
      const [x, y] = step >= 2 ? n.to : n.from;
      return <circle key={i} r={7} fill={step >= 3 && (i === 6 || i === 7) ? ORANGE : CYAN} style={{ opacity: step >= 1 ? 1 : 0, transform: `translate(${x}px, ${y}px)`, transition: 'transform 1s ease-in-out, opacity 0.5s, fill 0.5s' }} />;
    })}
    <rect x={206} y={12} width={78} height={100} rx={4} fill={ORANGE} fillOpacity={0.15} stroke={ORANGE} strokeWidth={2.5} style={fade(step >= 3)} />
    <Result show={step >= 4} value="95.5%" label="accuracy" />
  </>
);

/* ---- Chest X-ray ---- */
const LUNG_L = 'M112 40C84 44 60 90 52 138C48 168 56 186 72 184C92 182 112 176 114 160C118 120 122 60 112 40Z';
const LUNG_R = 'M148 40C176 44 200 90 208 138C212 168 204 186 188 184C168 182 158 176 154 150C146 120 138 60 148 40Z';
const RIBS = Array.from({ length: 6 }, (_, i) => `M124 ${44 + i * 23}Q${80 - i * 3} ${30 + i * 23} ${56 - i * 2} ${74 + i * 21}M136 ${44 + i * 23}Q${180 + i * 3} ${30 + i * 23} ${204 + i * 2} ${74 + i * 21}`).join('');
const Chest = () => (
  <>
    <rect width={260} height={200} fill="#0d1117" />
    <path d="M10 200C12 90 40 30 100 22H160C220 30 248 90 250 200Z" fill="#8a93a1" />
    <path d={LUNG_L + LUNG_R} fill="#242b36" />
    <path d="M122 18h16v182h-16Z" fill="#b6bec9" />
    <path d="M124 104C150 96 178 128 172 166C160 184 126 184 118 170Z" fill="#a4adb9" />
    <path d={RIBS} fill="none" stroke="#cbd5e1" strokeOpacity={0.3} strokeWidth={7} />
    <circle cx={82} cy={104} r={9} fill="#c4ccd6" opacity={0.85} />
  </>
);
const LOOKS = ['brightness(1.5)', 'contrast(1.9)', 'invert(1)', 'brightness(0.75) contrast(1.6)'];
const NoduleScene: Scene = ({ step, id }) => (
  <>
    <defs><radialGradient id={`${id}-heat`}><stop offset="0" stopColor="#ef4444" stopOpacity={0.9} /><stop offset="0.5" stopColor="#facc15" stopOpacity={0.5} /><stop offset="1" stopColor="#3b82f6" stopOpacity={0} /></radialGradient></defs>
    <svg x={0} y={0} width={256} height={197} viewBox="0 0 260 200"><Chest /></svg>
    {LOOKS.map((look, i) => (
      <g key={look} style={fade(step >= 1, i * 0.2)}>
        <svg x={264 + (i % 2) * 66} y={12 + Math.floor(i / 2) * 92} width={62} height={48} viewBox="0 0 260 200"><g style={{ filter: look }}><Chest /></g></svg>
        <rect x={264 + (i % 2) * 66} y={68 + Math.floor(i / 2) * 92} width={62} height={8} rx={4} fill="#1f2937" />
        <rect x={264 + (i % 2) * 66} y={68 + Math.floor(i / 2) * 92} width={[56, 50, 44, 53][i]} height={8} rx={4} fill={CYAN} style={fade(step >= 2, i * 0.2)} />
      </g>
    ))}
    <circle cx={81} cy={102} r={40} fill={`url(#${id}-heat)`} style={fade(step >= 3)} />
    <Result show={step >= 4} value="89.40%" label="on a new dataset" />
  </>
);

/* ---- Lung cancer staging by measurement ---- */
const CT_L = blob(118, 108, 56, 70, 14, 0.14);
const CT_R = blob(282, 108, 56, 70, 15, 0.14);
const CENTER = blob(200, 104, 30, 46, 16, 0.2);
const MASS = blob(290, 84, 21, 17, 17, 0.3);
const StageScene: Scene = ({ step }) => (
  <>
    <ellipse cx={200} cy={110} rx={168} ry={98} fill="#59626f" />
    <ellipse cx={200} cy={110} rx={154} ry={86} fill="#747e8d" />
    <path d={CT_L} fill="#0d1117" /><path d={CT_R} fill="#0d1117" />
    <path d={CENTER} fill="#98a2b0" /><circle cx={200} cy={172} r={15} fill="#e5e7eb" />
    <path d={MASS} fill="#aeb7c4" />
    <Trace d={CT_L} color={BLUE} show={step >= 1} fill={0.15} />
    <Trace d={CT_R} color={BLUE} show={step >= 1} fill={0.15} />
    <Trace d={CENTER} color={YELLOW} show={step >= 1} delay={0.4} fill={0.25} />
    <Trace d={MASS} color={ORANGE} show={step >= 1} delay={0.7} fill={0.45} />
    <path d="M270 84H310M270 77V91M310 77V91" stroke="#fff" strokeWidth={3} style={fade(step >= 2)} />
    <g stroke={GREEN} strokeWidth={3} strokeDasharray="5 4" style={fade(step >= 3)}>
      <path d="M268 88L230 98" /><path d="M311 82L334 76" /><path d="M290 102V172" />
    </g>
    {['T1', 'T2', 'T3', 'T4'].map((t, i) => (
      <g key={t} style={fade(step >= 4, 0.3)}>
        <rect x={218 + i * 44} y={212} width={38} height={30} rx={5} fill={i === 1 ? GREEN : '#111827'} stroke={i === 1 ? GREEN : '#475569'} />
        <Label x={237 + i * 44} y={232} middle bold color={i === 1 ? '#050505' : '#9ca3af'}>{t}</Label>
      </g>
    ))}
    <Result show={step >= 4} value="91.36%" label="accuracy" />
  </>
);

/* ---- Pulmonary embolism ---- */
const branch = (flip: number) => {
  const r = random(41);
  const lines: { d: string; w: number }[] = [];
  const grow = (x: number, y: number, a: number, len: number, depth: number) => {
    const end: Point = [x + Math.cos(a) * len, y + Math.sin(a) * len];
    const X = (v: number) => round(200 + flip * v);
    lines.push({ d: `M${X(x)} ${round(y)}L${X(end[0])} ${round(end[1])}`, w: depth * 2.6 });
    if (depth > 1) [-0.5, 0.45].forEach((t) => grow(end[0], end[1], a + t + (r() - 0.5) * 0.3, len * 0.72, depth - 1));
  };
  grow(14, 104, 0.05, 50, 4);
  return lines;
};
const VESSELS = [...branch(1), ...branch(-1)];
const PE_LUNGS = [blob(106, 110, 84, 94, 21, 0.1), blob(294, 110, 84, 94, 22, 0.1)];
const EmbolismScene: Scene = ({ step, id }) => (
  <>
    <defs><radialGradient id={`${id}-look`}><stop offset="0" stopColor="#ef4444" stopOpacity={0.75} /><stop offset="0.55" stopColor="#facc15" stopOpacity={0.35} /><stop offset="1" stopColor="#facc15" stopOpacity={0} /></radialGradient></defs>
    {PE_LUNGS.map((d) => <path key={d} d={d} fill="#161d29" stroke="#475569" strokeWidth={2} />)}
    <path d="M200 176V104M176 104H224" stroke="#e5e7eb" strokeWidth={17} strokeLinecap="round" />
    {VESSELS.map((v) => <path key={v.d} d={v.d} stroke="#e5e7eb" strokeWidth={v.w} strokeLinecap="round" />)}
    <circle cx={246} cy={106} r={7} fill="#b91c1c" /><circle cx={118} cy={90} r={6} fill="#b91c1c" />
    <rect x={14} y={10} width={372} height={186} rx={6} fill={BLUE} fillOpacity={0.12} stroke={BLUE} strokeWidth={3} style={fade(step === 1)} />
    <g style={fade(step === 2)}><circle cx={246} cy={106} r={42} fill={`url(#${id}-look)`} /><circle cx={118} cy={90} r={38} fill={`url(#${id}-look)`} /></g>
    <Box x={228} y={88} w={36} h={36} color={step >= 4 ? GREEN : ORANGE} show={step >= 3} />
    <Box x={102} y={74} w={32} h={32} color={step >= 4 ? GREEN : ORANGE} show={step >= 3} delay={0.2} />
    <Box x={314} y={140} w={32} h={32} color={RED} show={step === 3} delay={0.4} />
    <Result show={step >= 4} value="0.846" label="mAP at 50% overlap" />
  </>
);

/* ---- PD-L1 scoring on lung cancer slides ---- */
const CELLS = (() => {
  const r = random(52);
  return Array.from({ length: 40 }, (_, i) => {
    const x = round(28 + (i % 8) * 49 + (r() - 0.5) * 20);
    const y = round(26 + Math.floor(i / 8) * 42 + (r() - 0.5) * 16);
    const tumor = ((x - 200) / 165) ** 2 + ((y - 105) / 88) ** 2 < 1;
    return { x, y, tumor, positive: tumor && r() > 0.45, d: blob(x, y, tumor ? 19 : 11, tumor ? 17 : 10, i + 60, 0.3, 9) };
  });
})();
const TUMOR_AREA = blob(200, 105, 190, 104, 70, 0.1);
const Pdl1Scene: Scene = ({ step }) => (
  <>
    <rect width={400} height={260} fill="#efe6ea" />
    {CELLS.map((c) => <path key={c.d} d={c.d} fill={c.tumor ? '#dfd0df' : '#cfd6ea'} stroke={c.positive ? '#8a5322' : '#a9b2d2'} strokeWidth={c.positive ? 5 : 1.5} />)}
    {CELLS.map((c) => <circle key={c.d} cx={c.x} cy={c.y} r={6} fill="#4f5b9a" />)}
    <Trace d={TUMOR_AREA} color="#2563eb" show={step >= 1} fill={0.06} />
    {CELLS.filter((c) => c.tumor).map((c, i) => (
      <g key={c.d}>
        <circle cx={c.x} cy={c.y} r={10} fill="none" stroke="#0891b2" strokeWidth={3} style={fade(step === 2, i * 0.03)} />
        <circle cx={c.x} cy={c.y} r={11} fill={c.positive ? '#ea580c' : '#64748b'} style={fade(step >= 3, i * 0.03)} />
      </g>
    ))}
    <Result show={step >= 4} value="0.9635" label="match with expert" />
  </>
);

/* ---- What PD-L1 does (conference abstract) ---- */
const IMMUNE = blob(112, 104, 50, 50, 81, 0.1);
const CANCER = blob(286, 104, 66, 64, 82, 0.3);
const MiniCells = CELLS.slice(8, 32).map((c) => ({ ...c, y: c.y - 20 }));
const SignalScene: Scene = ({ step }) => (
  <>
    <g style={fade(step < 3)}>
      <path d={CANCER} fill="#7c3a5d" stroke="#d58ab2" strokeWidth={3} /><circle cx={292} cy={106} r={24} fill="#4a1f38" />
      <path d={IMMUNE} fill={step === 1 ? '#475569' : '#1d4ed8'} stroke={step === 1 ? '#94a3b8' : CYAN} strokeWidth={3} style={{ transition: 'fill 0.6s, stroke 0.6s' }} />
      <circle cx={108} cy={104} r={20} fill="#0b1220" fillOpacity={0.5} />
      <g style={fade(step >= 1)} stroke={ORANGE} strokeWidth={6} strokeLinecap="round"><path d="M224 104H196M198 92V116M232 74L208 62M230 136L208 150" /></g>
      <path d="M162 104H176M176 92Q188 104 176 116" fill="none" stroke={CYAN} strokeWidth={6} strokeLinecap="round" />
      <path d="M187 76V132" stroke={GREEN} strokeWidth={9} strokeLinecap="round" style={fade(step === 2)} />
      <Label x={112} y={186} middle>immune cell</Label><Label x={290} y={192} middle>cancer cell</Label>
      <g style={fade(step === 1)}><Label x={200} y={40} middle bold color={ORANGE}>PD-L1: stand down</Label></g>
      <g style={fade(step === 2)}><Label x={200} y={40} middle bold color={GREEN}>drug blocks the signal</Label></g>
    </g>
    <g style={fade(step >= 3)}>
      <rect width={400} height={260} fill="#efe6ea" />
      <g transform="translate(0 26)">
        {MiniCells.map((c, i) => (
          <g key={c.d}>
            <circle cx={c.x} cy={c.y} r={17} fill="#dfd0df" stroke={c.positive ? '#8a5322' : '#a9b2d2'} strokeWidth={c.positive ? 5 : 1.5} />
            <circle cx={c.x} cy={c.y} r={6} fill="#4f5b9a" />
            {c.positive && <rect x={c.x - 22} y={c.y - 22} width={44} height={44} rx={4} fill="none" stroke="#ea580c" strokeWidth={3} style={fade(step >= 4, i * 0.06)} />}
          </g>
        ))}
      </g>
    </g>
  </>
);

export const chestScenes = {
  plaque: {
    Draw: PlaqueScene,
    label: 'Illustration: the wall and opening of a neck artery are outlined on an MRI, measured, and used to spot plaque.',
    steps: ['A neck artery, cut across', 'Outline the wall and the opening', 'See where the wall has thickened', 'Turn it into measurements', 'Decide if there is disease'],
  },
  casr: {
    Draw: CasrScene,
    label: 'Illustration: a faint heart X-ray is cleaned up, the arteries are traced, and stray marks are removed.',
    steps: ['A faint, grainy X-ray', 'Clean up the picture', 'Trace the arteries', 'Remove the stray marks', 'A clean artery map'],
  },
  ecg: {
    Draw: EcgScene,
    label: 'Illustration: points on a heartbeat signal become a ring-shaped graph, which reveals an irregular beat.',
    steps: ['A heartbeat recording', 'Pick out its features', 'Link them into a ring', 'An uneven beat stands out', 'Name the rhythm'],
  },
  nodule: {
    Draw: NoduleScene,
    label: 'Illustration: a chest X-ray is enhanced four ways, scored, and a lung nodule is highlighted.',
    steps: ['A chest X-ray', 'Enhance it four ways', 'Score each version', 'Show where the AI looked', 'Tested on unfamiliar X-rays'],
  },
  staging: {
    Draw: StageScene,
    label: 'Illustration: a lung tumor is outlined on a CT scan, measured, and staged with fixed medical rules.',
    steps: ['A CT slice of the chest', 'Outline lungs, tumor and center', 'Measure the tumor', 'Measure what it is close to', 'Apply the staging rules'],
  },
  embolism: {
    Draw: EmbolismScene,
    label: 'Illustration: blood clots are found in the lung arteries, and a false alarm is removed.',
    steps: ['Arteries of the lungs', 'Look at the whole scan', 'Look closer where it matters', 'Mark possible clots', 'Drop the false alarm'],
  },
  pdl1: {
    Draw: Pdl1Scene,
    label: 'Illustration: cancer cells on a slide are found, and those with PD-L1 staining are counted.',
    steps: ['A stained lung cancer slide', 'Find the tumor area', 'Find every cell in it', 'Count the ones with PD-L1', 'Score the slide'],
  },
  checkpoint: {
    Draw: SignalScene,
    label: 'Illustration: PD-L1 on a cancer cell switches off an immune cell, a drug blocks it, and AI finds the cells that carry it.',
    steps: ['An immune cell meets cancer', 'PD-L1 switches it off', 'Immunotherapy can block that', 'So how many cells carry PD-L1?', 'AI finds them'],
  },
} satisfies Record<string, SceneInfo>;
