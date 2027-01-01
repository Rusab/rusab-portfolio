import { BLUE, Box, CYAN, Foot, GREEN, Label, ORANGE, RED, Result, Trace, YELLOW, blob, draw, fade, random, round, signal, type Scene, type SceneInfo } from './shared';

// Bones, abdomen, skin, movement, environment and the review papers.

/* ---- Bone tumor ---- */
const BONE_LESION = blob(112, 92, 19, 22, 3, 0.35);
const Knee = () => (
  <>
    <rect width={180} height={260} fill="#0d1117" />
    <path d="M52 0H142C146 80 160 130 148 260H42C30 140 46 80 52 0Z" fill="#2b3340" />
    <path d="M76 0H116C116 60 120 84 138 108C146 124 136 138 118 136C106 134 100 128 96 128C90 128 84 134 72 136C54 138 46 122 54 106C72 82 76 60 76 0Z" fill="#c3cad4" />
    <path d="M52 150C60 142 132 142 140 150C144 168 122 184 116 204V260H78V204C72 184 48 170 52 150Z" fill="#b3bbc7" />
    <path d={BONE_LESION} fill="#5b6471" />
    <path d={blob(114, 94, 9, 10, 5, 0.4)} fill="#8d96a3" />
  </>
);
const BoneScene: Scene = ({ step }) => (
  <>
    <svg x={0} y={0} width={180} height={260} viewBox="0 0 180 260"><Knee /></svg>
    <Box x={82} y={62} w={60} h={60} color={ORANGE} show={step >= 1} />
    <g style={fade(step >= 2)}>
      <svg x={200} y={18} width={80} height={104} viewBox="0 0 180 234"><Knee /></svg>
      <rect x={200} y={18} width={80} height={104} fill="none" stroke={BLUE} strokeWidth={3} />
      <svg x={302} y={18} width={80} height={104} viewBox="82 53 60 78"><Knee /><Trace d={BONE_LESION} color={ORANGE} show={step >= 4} width={2} fill={0.4} /></svg>
      <rect x={302} y={18} width={80} height={104} fill="none" stroke={ORANGE} strokeWidth={3} />
      <Label x={240} y={142} middle size={14}>whole X-ray</Label><Label x={342} y={142} middle size={14}>close-up</Label>
    </g>
    <g fill="none" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" style={fade(step >= 3)}>
      <path d="M244 156Q290 174 334 158M324 152L335 158L328 168" stroke={BLUE} /><path d="M338 174Q292 196 248 178M258 172L247 178L254 188" stroke={ORANGE} />
    </g>
    <Result right show={step >= 4} value="0.928" label="F1, tumor type" />
  </>
);

/* ---- Lumbar spine ---- */
const SPINE = Array.from({ length: 6 }, (_, i) => ({ x: round(186 - 20 * Math.sin((i / 5) * 2.9)), y: 26 + i * 37, tilt: -14 + i * 6 }));
const LumbarScene: Scene = ({ step }) => (
  <>
    <rect x={90} width={220} height={260} fill="#1c232e" />
    <path d="M90 0H130Q110 130 140 260H90ZM270 0H310V260H262Q240 130 270 0Z" fill="#39434f" />
    <path d="M222 0Q196 120 236 260" fill="none" stroke="#a7b0bd" strokeWidth={13} />
    <path d="M222 0Q196 120 236 260" fill="none" stroke="#5b6573" strokeWidth={5} />
    {SPINE.map((v, i) => (
      <g key={v.y} transform={`translate(${v.x} ${v.y}) rotate(${v.tilt})`}>
        <rect x={-27} y={-12} width={50} height={24} rx={5} fill="#8a94a2" />
        {i < 5 && <rect x={-26} y={13.5} width={49} height={9} rx={4} fill="#d6dce4" />}
        <rect x={-27} y={-12} width={50} height={24} rx={5} fill={[BLUE, CYAN][i % 2]} style={fade(step >= 2, i * 0.15)} />
        {i < 5 && <rect x={-26} y={13.5} width={49} height={9} rx={4} fill={ORANGE} style={fade(step >= 3, i * 0.15)} />}
      </g>
    ))}
    <Box x={126} y={6} w={92} h={224} color={GREEN} show={step >= 1} />
    <g style={fade(step === 0)}><Label x={318} y={60}>12 scanners</Label><Label x={318} y={84}>34 people</Label></g>
    <Result right show={step >= 4} value="91.03%" label="Dice" />
  </>
);

/* ---- Kidneys ---- */
const KIDNEY = 'M-8 -52C-40 -52 -46 -14 -42 8C-38 36 -20 54 0 50C18 46 18 24 8 12C2 4 2 -8 10 -16C22 -32 14 -52 -8 -52Z';
const KidneyScene: Scene = ({ step }) => (
  <>
    <g style={{ filter: step >= 1 ? 'contrast(1.45) brightness(1.15)' : 'none', transition: 'filter 0.8s' }}>
      <path d="M60 0H340C352 80 330 130 346 200H54C70 130 48 80 60 0Z" fill="#3a434f" />
      <path d="M78 0H322C330 70 316 130 326 200H74C84 130 70 70 78 0Z" fill="#525c6a" />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={180} y={6 + i * 39} width={40} height={30} rx={5} fill="#767f8d" />)}
      {[1, -1].map((s) => (
        <g key={s} transform={`translate(${s > 0 ? 126 : 274} 104) scale(${s} 1)`}>
          <path d={KIDNEY} fill="#a3acb8" /><path d="M-18 -30Q-26 0 -12 30Q0 24 -4 2Q-4 -20 -18 -30Z" fill="#7b8592" />
        </g>
      ))}
    </g>
    {[1, -1].map((s) => (
      <g key={s} transform={`translate(${s > 0 ? 126 : 274} 104) scale(${s} 1)`}>
        <Trace d={KIDNEY} color={CYAN} show={step >= 2} delay={s > 0 ? 0 : 0.3} />
        <path d={KIDNEY} fill={CYAN} style={fade(step >= 2, 1, 0.4)} />
      </g>
    ))}
    <g style={fade(step >= 3)}>
      <rect x={222} y={208} width={74} height={34} rx={6} fill={GREEN} /><Label x={259} y={230} middle bold color="#050505">healthy</Label>
      <rect x={304} y={208} width={74} height={34} rx={6} fill="none" stroke={ORANGE} strokeWidth={2} /><Label x={341} y={230} middle bold color={ORANGE}>CKD</Label>
    </g>
    <Result show={step >= 4} value="94.38%" label="accuracy" />
  </>
);

/* ---- Posterior urethral valves ---- */
const TRACT = 'M150 112C146 122 134 130 134 148C134 166 148 172 152 180C156 194 176 206 206 212L210 202C186 196 170 186 168 176C172 166 184 160 184 146C184 130 172 122 168 112Z';
const UrethraScene: Scene = ({ step }) => (
  <>
    <rect width={400} height={260} fill="#151b25" />
    <path d="M30 60C60 20 110 40 112 90C100 140 60 150 40 130ZM288 60C258 20 208 40 206 90C218 140 258 150 278 130Z" fill="#394351" />
    <path d="M56 140C90 190 70 230 50 260H96C110 220 110 180 92 140ZM262 140C240 180 250 220 262 260H306C290 220 276 190 290 140Z" fill="#465160" />
    <path d={blob(159, 72, 52, 46, 5, 0.1)} fill="#dfe4ea" /><path d={TRACT} fill="#dfe4ea" />
    <Trace d={TRACT} color={CYAN} show={step >= 1} fill={0.55} />
    <g stroke={ORANGE} strokeWidth={4} style={fade(step >= 2)}><path d="M134 147H184M134 139V155M184 139V155" /></g>
    <g stroke={YELLOW} strokeWidth={4} style={fade(step >= 3)}><path d="M188 191L183 203M182 189L194 193M177 201L189 205" /></g>
    <g style={fade(step >= 2)}><Label x={298} y={56} color={ORANGE} bold>wide part</Label></g>
    <g style={fade(step >= 3)}><path d="M298 68H378" stroke="#e5e7eb" strokeWidth={2} /><Label x={298} y={88} color={YELLOW} bold>narrow part</Label></g>
    <g style={fade(step >= 4)}><Label x={298} y={122} size={14}>above 2.01:</Label><Label x={298} y={141} size={14}>likely valves</Label></g>
    <Result show={step >= 4} value="81.52%" label="accuracy" />
  </>
);

/* ---- Prostate grading ---- */
const GLANDS = (() => {
  const r = random(77);
  return Array.from({ length: 24 }, (_, i) => {
    const grade = [0, 0, 1, 1, 2, 2, 0, 1, 1, 2, 2, 3, 0, 1, 2, 2, 3, 3, 0, 0, 1, 2, 2, 3][i];
    const x = 36 + (i % 6) * 40;
    const y = 36 + Math.floor(i / 6) * 40;
    const size = [17, 13, 10, 7][grade];
    const cells = grade < 2 ? [[x, y]] : Array.from({ length: grade * 2 }, () => [round(x + (r() - 0.5) * 22), round(y + (r() - 0.5) * 22)]);
    return { x, y, grade, rings: cells.map(([a, b], k) => blob(a, b, size * (grade < 2 ? 1 : 0.8), size * (grade < 2 ? 0.9 : 0.7), i * 5 + k, 0.35, 9)) };
  });
})();
const GRADES = [{ name: 'benign', color: '#16a34a' }, { name: 'grade 3', color: '#eab308' }, { name: 'grade 4', color: '#ea580c' }, { name: 'grade 5', color: '#dc2626' }];
const ProstateScene: Scene = ({ step }) => (
  <>
    <rect x={16} y={16} width={240} height={160} fill="#efc4d6" />
    {GLANDS.map((g) => g.rings.map((d, k) => <path key={`${g.x}-${g.y}-${k}`} d={d} fill={g.grade > 2 ? '#7e4a8f' : '#fdf4f8'} stroke="#7e4a8f" strokeWidth={4.5} />))}
    {GLANDS.map((g, i) => (
      <g key={`${g.x}-${g.y}`}>
        <rect x={g.x - 20} y={g.y - 20} width={40} height={40} fill="none" stroke="#1e3a8a" strokeOpacity={0.6} style={fade(step >= 1)} />
        <rect x={g.x - 20} y={g.y - 20} width={40} height={40} fill={GRADES[g.grade].color} style={fade(step >= 2, i * 0.04, 0.6)} />
      </g>
    ))}
    {GRADES.map((g, i) => {
      const share = GLANDS.filter((x) => x.grade === i).length / GLANDS.length;
      return (
        <g key={g.name} style={fade(step >= 3, i * 0.15)}>
          <Label x={274} y={32 + i * 40} size={14}>{g.name}</Label>
          <rect x={274} y={38 + i * 40} width={110} height={10} rx={3} fill="#1f2937" /><rect x={274} y={38 + i * 40} width={round(110 * share * 2)} height={10} rx={3} fill={g.color} />
        </g>
      );
    })}
    <Result show={step >= 4} value="0.9215" label="agreement (QWK)" />
  </>
);

/* ---- HER2 scoring ---- */
const SLIDE = blob(92, 102, 72, 82, 6, 0.3);
const STAINS = [{ s: '0', w: 1.5, c: '#a9b2d2' }, { s: '1+', w: 2.5, c: '#d0a27c' }, { s: '2+', w: 4.5, c: '#a9683a' }, { s: '3+', w: 7, c: '#6b3a14' }];
const PATCH = (() => {
  const r = random(91);
  return Array.from({ length: 9 }, (_, i) => [round(15 + (i % 3) * 29 + (r() - 0.5) * 6), round(15 + Math.floor(i / 3) * 29 + (r() - 0.5) * 6)]);
})();
const Her2Scene: Scene = ({ step }) => (
  <>
    <g style={fade(step < 3)}>
      <rect x={12} y={12} width={160} height={180} rx={6} fill="#efe6ea" /><path d={SLIDE} fill="#d9a9b9" /><path d={blob(92, 104, 44, 48, 9, 0.4)} fill="#a9744f" opacity={0.7} />
      {[[60, 60], [104, 52], [64, 120], [110, 104]].map(([x, y]) => <Box key={`${x}-${y}`} x={x} y={y} w={24} h={24} color="#2563eb" show={step >= 1} />)}
    </g>
    {STAINS.map((t, i) => (
      <g key={t.s} style={fade(step >= 1, i * 0.2)} transform={`translate(${190 + (i % 2) * 102} ${12 + Math.floor(i / 2) * 94})`}>
        <svg width={88} height={88} viewBox="0 0 88 88"><rect width={88} height={88} fill="#efe6ea" />{PATCH.map(([x, y]) => <g key={`${x}-${y}`}><circle cx={x} cy={y} r={12} fill="#e6d8e4" stroke={t.c} strokeWidth={t.w} /><circle cx={x} cy={y} r={4.5} fill="#4f5b9a" /></g>)}</svg>
        <g style={fade(step >= 2, i * 0.2)}><rect x={50} y={60} width={38} height={28} rx={4} fill="#050505" /><Label x={69} y={80} middle bold size={17} color={GREEN}>{t.s}</Label></g>
      </g>
    ))}
    <g style={fade(step >= 3)}>
      {[14, 28, 52, 116].map((h, i) => <g key={h}><rect x={20 + i * 38} y={166 - h} width={28} height={h} rx={3} fill={STAINS[i].c} /><Label x={34 + i * 38} y={186} middle>{STAINS[i].s}</Label></g>)}
    </g>
    <Result show={step >= 4} value="88%" label="accuracy, full slide" />
  </>
);

/* ---- FootSegONN ---- */
const WOUND = blob(200, 104, 84, 62, 31, 0.3);
const GUESSES = [blob(194, 100, 92, 62, 32, 0.45), blob(208, 110, 84, 72, 33, 0.45), blob(198, 102, 80, 68, 34, 0.5)];
const FootSegScene: Scene = ({ step }) => (
  <>
    <Foot /><path d={blob(245, 110, 22, 17, 31, 0.3)} fill="#7f1d1d" />
    <Box x={215} y={86} w={60} h={48} color={BLUE} show={step === 0} delay={0.8} />
    <g style={fade(step >= 1)}>
      <rect width={400} height={260} fill="#c99a80" />
      <path d={blob(200, 104, 104, 82, 35, 0.25)} fill="#b45353" opacity={0.5} /><path d={WOUND} fill="#7f1d1d" /><path d={blob(188, 98, 48, 34, 36, 0.4)} fill="#dc2626" /><path d={blob(232, 120, 18, 12, 37, 0.4)} fill="#e7c98b" />
      {GUESSES.map((d, i) => <g key={d} style={fade(step === 1 || step === 2)}><Trace d={d} color={['#1d4ed8', '#fde047', '#67e8f9'][i]} show={step === 1 || step === 2} delay={i * 0.35} width={3.5} /></g>)}
      <g style={fade(step === 2)} fill="#fff">{GUESSES.map((d) => <path key={d} d={d} fillOpacity={0.2} />)}</g>
      <Trace d={WOUND} color={GREEN} show={step >= 3} width={5} fill={0.25} />
    </g>
    <Result show={step >= 4} value="91.55%" label="Dice" />
  </>
);

/* ---- Movement challenge ---- */
const EEG = signal(196, 36, 190, 30, 44);
const EMG = signal(196, 88, 190, 44, 45, (t) => (Math.abs(t - 0.3) < 0.13 || Math.abs(t - 0.75) < 0.15 ? 1 : 0.14));
const IMU = `M${Array.from({ length: 40 }, (_, i) => `${round(196 + i * 4.87)},${round(138 - 14 * Math.sin(i / 4) * Math.sin(i / 13))}`).join('L')}`;
const MovementScene: Scene = ({ step }) => (
  <>
    <path d="M18 260C18 190 34 164 74 156V134H104V156C130 160 146 172 150 196V260Z" fill="#334155" />
    <circle cx={88} cy={88} r={44} fill="#c99a80" /><path d="M44 84C44 32 132 32 132 84C116 62 62 62 44 84Z" fill="#1f2937" />
    <g style={{ transform: step % 2 ? 'rotate(-14deg)' : 'none', transformOrigin: '134px 196px', transition: 'transform 1s ease-in-out' }}>
      <path d="M134 196L172 232" stroke="#334155" strokeWidth={30} strokeLinecap="round" /><path d="M172 232L236 200" stroke="#c99a80" strokeWidth={21} strokeLinecap="round" />
      <circle cx={242} cy={196} r={13} fill="#c99a80" />
      <g style={fade(step >= 2)} strokeWidth={9}><path d="M196 207L206 228" stroke={ORANGE} /><path d="M144 220L160 198" stroke={ORANGE} /></g>
    </g>
    <path d="M46 76Q88 24 130 76" fill="none" stroke={BLUE} strokeWidth={7} style={fade(step >= 1)} />
    <g style={fade(step === 1 || step === 2)}><path d={EEG} fill="none" stroke={BLUE} strokeWidth={2} pathLength={1} style={draw(step >= 1, 1.6)} /></g>
    <g style={fade(step === 2)} fill="none" strokeWidth={2}><path d={EMG} stroke={ORANGE} pathLength={1} style={draw(step >= 2, 1.6)} /><path d={IMU} stroke={GREEN} strokeWidth={3} pathLength={1} style={draw(step >= 2, 1.6)} /></g>
    <g style={fade(step >= 3)}><Label x={196} y={34}>Brain signals</Label><rect x={196} y={42} width={190} height={18} rx={4} fill="#1f2937" /><rect x={196} y={42} width={66.5} height={18} rx={4} fill={BLUE} /><Label x={270} y={57} bold color="#fff">0.35</Label></g>
    <g style={fade(step >= 4)}><Label x={196} y={92}>Muscle and motion</Label><rect x={196} y={100} width={190} height={18} rx={4} fill="#1f2937" /><rect x={196} y={100} width={161.5} height={18} rx={4} fill={GREEN} /><Label x={318} y={115} bold color="#050505">0.85</Label><Label x={196} y={144} size={14} color="#9ca3af">best F1, known person</Label></g>
    <g style={fade(step === 0)}><Label x={200} y={60}>rest, flex, grasp, lift,</Label><Label x={200} y={82}>return, release, extend</Label></g>
  </>
);

/* ---- Landfills from above ---- */
const WASTE = blob(282, 92, 42, 32, 13, 0.45);
const RUBBISH = (() => { const r = random(14); return Array.from({ length: 34 }, (_, i) => ({ x: round(252 + r() * 56), y: round(70 + r() * 42), c: ['#e5e7eb', '#94a3b8', '#b45309', '#1f2937'][i % 4] })); })();
const LandfillScene: Scene = ({ step }) => (
  <>
    <rect width={400} height={260} fill="#4d6b3c" />
    <path d="M0 0H150L120 110H0Z" fill="#6f8a45" /><path d="M0 130H112L90 260H0Z" fill="#8a8a4b" /><path d="M172 0H400V40L190 52Z" fill="#3c5a34" /><path d="M140 150L400 138V260H118Z" fill="#5f7d42" />
    <path d="M168 0Q120 130 104 260M132 132Q260 150 400 122" fill="none" stroke="#b9b3a3" strokeWidth={9} />
    {[[30, 30], [62, 44], [36, 70], [330, 176], [358, 190]].map(([x, y]) => <g key={`${x}-${y}`}><rect x={x} y={y} width={22} height={16} fill="#b4533c" /><path d={`M${x} ${y + 8}h22`} stroke="#8a3a28" /></g>)}
    <path d={WASTE} fill="#8b6f4e" />{RUBBISH.map((r) => <rect key={`${r.x}-${r.y}`} x={r.x} y={r.y} width={5} height={4} fill={r.c} />)}
    <path d="M100 0V260M200 0V260M300 0V260M0 65H400M0 130H400M0 195H400" stroke="#fff" strokeOpacity={0.55} style={fade(step === 1)} />
    <Box x={232} y={52} w={100} h={78} color={step >= 3 ? RED : YELLOW} show={step >= 2} />
    {[0, 1, 2].map((i) => (
      <g key={i} style={fade(step >= 3, i * 0.3)} transform={`translate(${236 + i * 34} 18)`}><circle cx={12} cy={12} r={13} fill="#050505" stroke={GREEN} strokeWidth={2} /><path d="M6 12L11 17L19 7" fill="none" stroke={GREEN} strokeWidth={3} /></g>
    ))}
    <Result show={step >= 4} value="92.33%" label="accuracy" />
  </>
);

/* ---- Tomatoes ---- */
const TOMATOES = [
  { x: 80, y: 84, r: 30, c: '#65a30d', name: 'unripe', k: GREEN }, { x: 200, y: 110, r: 34, c: '#ea8a1e', name: 'partly ripe', k: YELLOW }, { x: 320, y: 86, r: 33, c: '#dc2626', name: 'ripe', k: RED },
];
const TomatoScene: Scene = ({ step }) => (
  <>
    <rect width={400} height={260} fill="#0f2415" />
    {[[30, 30, 20], [140, 40, -30], [262, 44, 24], [372, 36, -20], [140, 150, 30], [262, 156, -24]].map(([x, y, a]) => <path key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${a})`} d="M0 -34Q24 -8 0 36Q-24 -8 0 -34Z" fill="#1f5b2c" />)}
    <path d="M0 22Q100 6 200 26T400 18M80 18V58M200 26V80M320 20V56" fill="none" stroke="#3f8a3a" strokeWidth={6} />
    {TOMATOES.map((t) => <g key={t.name}><circle cx={t.x} cy={t.y} r={t.r} fill={t.c} /><ellipse cx={t.x - 10} cy={t.y - 11} rx={7} ry={5} fill="#fff" opacity={0.35} /><path d={`M${t.x - 14} ${t.y - t.r + 2}L${t.x} ${t.y - t.r + 9}L${t.x + 14} ${t.y - t.r + 2}`} fill="none" stroke="#3f8a3a" strokeWidth={5} strokeLinecap="round" /></g>)}
    {TOMATOES.map((t, i) => (
      <g key={t.name}>
        <Box x={t.x - t.r - 7} y={t.y - t.r - 7} w={t.r * 2 + 14} h={t.r * 2 + 14} color={step >= 2 ? t.k : '#fff'} show={step >= 1} delay={i * 0.25} />
        <g style={fade(step >= 2, i * 0.25)}><rect x={t.x - 42} y={t.y + t.r + 9} width={84} height={22} rx={4} fill="#050505" /><Label x={t.x} y={t.y + t.r + 25} middle bold color={t.k}>{t.name}</Label></g>
      </g>
    ))}
    <g style={fade(step >= 3)} transform="translate(276 182)"><rect width={106} height={66} rx={6} fill="#15803d" stroke="#86efac" /><rect x={36} y={20} width={30} height={28} fill="#111827" /><rect x={84} y={8} width={22} height={20} fill="#cbd5e1" /><rect x={84} y={36} width={22} height={20} fill="#cbd5e1" /><path d="M10 9H74" stroke="#fde68a" strokeWidth={5} strokeDasharray="3 3" /></g>
    <Result show={step >= 4} value="0.808" label="mAP at 50% overlap" />
  </>
);

/* ---- Review: U-Net and federated learning ---- */
const DOWN = [[56, 50, 30], [92, 112, 22], [134, 166, 15]];
const UNetScene: Scene = ({ step }) => {
  const square = (cx: number, cy: number, r: number, color: string, show: boolean, delay: number) => (
    <g key={`${cx}-${cy}`}><rect x={cx - r} y={cy - r} width={r * 2} height={r * 2} rx={4} fill="#111827" stroke="#334155" strokeWidth={2} /><rect x={cx - r} y={cy - r} width={r * 2} height={r * 2} rx={4} fill={color} fillOpacity={0.55} stroke={color} strokeWidth={2.5} style={fade(show, delay)} /></g>
  );
  return (
    <>
      <g style={fade(step < 3)}>
        <path d="M56 50L92 112L134 166L200 212L266 166L308 112L344 50" fill="none" stroke="#334155" strokeWidth={4} />
        {DOWN.map(([x, y, r], i) => square(x, y, r, BLUE, true, i * 0.4))}
        {square(200, 212, 11, CYAN, true, 1.2)}
        {DOWN.map(([x, y, r], i) => square(400 - x, y, r, ORANGE, step >= 1, (2 - i) * 0.4))}
        <path d={blob(56, 50, 15, 12, 4, 0.3)} fill="#dbeafe" /><path d={blob(344, 50, 15, 12, 4, 0.3)} fill={GREEN} style={fade(step >= 1, 1)} />
        {DOWN.map(([x, y, r], i) => <path key={x} d={`M${x + r + 6} ${y}H${400 - x - r - 8}`} stroke={GREEN} strokeWidth={4} pathLength={1} style={{ ...draw(step >= 2, 0.9, i * 0.3), opacity: step >= 2 ? 1 : 0 }} />)}
      </g>
      <g style={fade(step >= 3)}>
        {[70, 200, 330].map((x, i) => (
          <g key={x}>
            <path d={`M${x} 158L200 74`} stroke={GREEN} strokeWidth={3} strokeDasharray="6 5" style={fade(step >= 4)} />
            <rect x={x - 42} y={158} width={84} height={78} rx={5} fill="#1e293b" stroke="#64748b" strokeWidth={2} /><path d={`M${x} 166v18M${x - 9} 175h18`} stroke={RED} strokeWidth={6} />
            {[0, 1, 2].map((k) => <rect key={k} x={x - 32 + k * 23} y={200} width={18} height={24} rx={2} fill={[BLUE, CYAN, ORANGE][(k + i) % 3]} fillOpacity={0.7} />)}
            <circle r={9} fill={GREEN} style={{ opacity: step >= 4 ? 1 : 0, transform: step >= 4 ? `translate(${(x + 200) / 2}px, 116px)` : `translate(${x}px, 158px)`, transition: 'transform 1.2s ease-in-out, opacity 0.5s' }} />
          </g>
        ))}
        <g style={fade(step >= 4)}><rect x={140} y={28} width={120} height={46} rx={8} fill="#052e16" stroke={GREEN} strokeWidth={2.5} /><Label x={200} y={56} middle bold color={GREEN}>shared model</Label></g>
      </g>
    </>
  );
};

/* ---- Review: convolutional networks ---- */
const CAT = ['10000001', '11000011', '11111111', '10111101', '11111111', '11100111', '01111110', '00111100'];
const MAPS = [CYAN, ORANGE, GREEN].map((color, k) => { const r = random(k + 101); return { color, cells: Array.from({ length: 36 }, () => round(0.1 + r() * 0.9)) }; });
const CnnScene: Scene = ({ step }) => (
  <>
    {CAT.flatMap((row, y) => [...row].map((v, x) => <rect key={`${x}-${y}`} x={14 + x * 15} y={66 + y * 15} width={14} height={14} fill={v === '1' ? '#e2e8f0' : '#1f2937'} />))}
    <rect width={45} height={45} fill={CYAN} fillOpacity={0.3} stroke={CYAN} strokeWidth={3} style={{ opacity: step >= 1 && step < 4 ? 1 : 0, transform: step === 2 ? 'translate(88px, 65px)' : step >= 3 ? 'translate(88px, 140px)' : 'translate(13px, 65px)', transition: 'transform 2s linear, opacity 0.4s' }} />
    {MAPS.map((m, k) => (
      <g key={m.color}>
        <g style={fade(step >= 2, k * 0.35)} transform={`translate(${164 + k * 8} ${22 + k * 72})`}>{m.cells.map((o, i) => <rect key={i} x={(i % 6) * 11} y={Math.floor(i / 6) * 11} width={10} height={10} fill={m.color} fillOpacity={o} />)}</g>
        <g style={fade(step >= 3, k * 0.25)} transform={`translate(${262 + k * 4} ${38 + k * 72})`}>{m.cells.slice(0, 9).map((o, i) => <rect key={i} x={(i % 3) * 12} y={Math.floor(i / 3) * 12} width={11} height={11} fill={m.color} fillOpacity={round(Math.min(1, o + 0.25))} />)}</g>
      </g>
    ))}
    {[['cat', 60], ['dog', 20], ['bird', 9]].map(([name, w], i) => (
      <g key={name} style={fade(step >= 4, i * 0.2)}><Label x={322} y={76 + i * 46} bold={i === 0} color={i === 0 ? GREEN : '#9ca3af'}>{name}</Label><rect x={322} y={82 + i * 46} width={w} height={11} rx={3} fill={i === 0 ? GREEN : '#475569'} /></g>
    ))}
  </>
);

export const otherScenes = {
  bone: { Draw: BoneScene, label: 'Illustration: a bone tumor is examined in the whole X-ray and in a close-up, and the two views share what they see.', steps: ['An X-ray of a knee', 'Find the suspicious spot', 'Keep both views', 'Let the two views compare notes', 'Outline it and name the type'] },
  lumbar: { Draw: LumbarScene, label: 'Illustration: the lower spine is found on an MRI, then its vertebrae and discs are colored.', steps: ['Lower back MRIs, 12 scanners', 'Find the spine', 'Color the vertebrae', 'Color the discs between them', 'Every part labeled'] },
  kidney: { Draw: KidneyScene, label: 'Illustration: kidneys are made clearer on an MRI, outlined, and sorted into healthy or diseased.', steps: ['An MRI of the kidneys', 'Boost the contrast', 'Outline both kidneys', 'Healthy, or kidney disease?', 'Sorted automatically'] },
  urethra: { Draw: UrethraScene, label: 'Illustration: the urethra is traced on an X-ray and two widths are compared to detect a blockage.', steps: ['An X-ray taken with dye', 'Trace the urethra', 'Measure the wide part', 'Compare it with the narrow part', 'A high ratio is the warning'] },
  prostate: { Draw: ProstateScene, label: 'Illustration: a prostate tissue slide is cut into patches, each is graded, and the shares give the overall grade.', steps: ['A prostate tissue slide', 'Cut it into patches', 'Grade every patch', 'Add up the shares', 'Give the overall grade'] },
  her2: { Draw: Her2Scene, label: 'Illustration: patches from a breast cancer slide are scored from 0 to 3+ by how strongly they are stained.', steps: ['A breast cancer slide', 'Cut out small patches', 'Score each one, 0 to 3+', 'Count the scores', 'Score the whole slide'] },
  footseg: { Draw: FootSegScene, label: 'Illustration: several models trace a foot ulcer, and their outlines are combined into one.', steps: ['A photo of a foot ulcer', 'Several models trace it', 'See where they agree', 'Keep one clean outline', 'Ready to measure'] },
  movement: { Draw: MovementScene, label: 'Illustration: seven arm movements are recorded with brain, muscle and motion sensors, and the two approaches are compared.', steps: ['Seven movements, 20 volunteers', 'Listen to the brain', 'Listen to muscles and motion', 'Brain signals alone struggle', 'Muscle and motion do far better'] },
  landfill: { Draw: LandfillScene, label: 'Illustration: an aerial photo is searched and a landfill is marked after several models agree.', steps: ['The land from above', 'Split it into tiles', 'One looks suspicious', 'Several small models agree', 'Flagged as a landfill'] },
  tomato: { Draw: TomatoScene, label: 'Illustration: tomatoes are found and labeled unripe, partly ripe or ripe by a small computer.', steps: ['Tomatoes on the vine', 'Find each one', 'Judge how ripe it is', 'Run it on a Raspberry Pi', 'Small enough for a picking robot'] },
  unet: { Draw: UNetScene, label: 'Illustration: how a U-Net shrinks and regrows an image, and how hospitals can train one model without sharing data.', steps: ['Shrink it to get the big picture', 'Grow it back to full size', 'Shortcuts bring back fine detail', 'Hospitals keep their own scans', 'They share only what was learned'] },
  cnn: { Draw: CnnScene, label: 'Illustration: a small filter slides over a picture of a cat, builds maps of patterns, and the network recognizes the cat.', steps: ['A picture is a grid of numbers', 'A small filter slides over it', 'Each filter maps a pattern', 'Shrink, keeping what matters', 'The patterns add up to a cat'] },
} satisfies Record<string, SceneInfo>;
