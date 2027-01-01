'use client';

import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { byPublished, isPreprint, publications, type BodyRegion } from '@/data/publications';

interface Region {
  id: BodyRegion;
  label: string;
  summary: string;
  /** Marker position in the 200 x 480 drawing. */
  x: number;
  y: number;
}

const regions: Region[] = [
  { id: 'brain', label: 'Brain', summary: 'Outlining tumours and stroke lesions on MRI, and decoding inner speech from EEG.', x: 100, y: 24 },
  { id: 'teeth', label: 'Teeth', summary: 'Separating individual teeth in 3D dental scans.', x: 100, y: 52 },
  { id: 'neck', label: 'Carotid arteries', summary: 'Measuring artery walls to catch atherosclerosis early.', x: 108, y: 76 },
  { id: 'lungs', label: 'Lungs', summary: 'Nodules, tumour staging, PD-L1 scoring and pulmonary embolism.', x: 78, y: 112 },
  { id: 'heart', label: 'Heart', summary: 'Tracing coronary arteries and detecting arrhythmias in ECGs.', x: 104, y: 130 },
  { id: 'breast', label: 'Breast', summary: 'Scoring HER2 status in breast cancer.', x: 126, y: 114 },
  { id: 'spine', label: 'Spine', summary: 'Finding neck fractures and segmenting the lower back on MRI.', x: 100, y: 196 },
  { id: 'kidneys', label: 'Kidneys', summary: 'Detecting chronic kidney disease from MRI.', x: 82, y: 172 },
  { id: 'arm', label: 'Arm movement', summary: 'Reading movement intent from brain, muscle and motion signals.', x: 160, y: 200 },
  { id: 'pelvis', label: 'Prostate & urinary tract', summary: 'Grading prostate cancer and spotting posterior urethral valves.', x: 100, y: 242 },
  { id: 'bone', label: 'Bone', summary: 'Diagnosing bone tumours.', x: 80, y: 318 },
  { id: 'feet', label: 'Feet', summary: 'Locating and outlining diabetic foot ulcers.', x: 119, y: 456 },
];

// Right half of the outline; the left half is mirrored.
const HALF_BODY =
  'M100 8 C114 8 121 19 120 34 C119 47 113 58 109 62 L109 74 C112 81 124 83 134 87 C144 91 148 100 150 114 ' +
  'C153 138 158 152 161 176 C164 200 168 220 171 238 C174 250 173 262 168 268 C163 270 160 262 159 250 C156 226 150 206 147 182 ' +
  'C144 160 139 142 134 126 C133 148 130 164 127 182 C126 198 132 214 134 234 C136 264 133 296 127 326 C124 342 126 356 126 374 ' +
  'C125 400 119 424 115 444 C117 452 124 458 126 465 C124 471 110 471 105 466 C103 452 106 436 106 420 C106 398 104 380 105 362 ' +
  'C106 340 104 300 100 266';

export default function BodyMap() {
  const [selected, setSelected] = useState<BodyRegion>('brain');
  const region = regions.find((r) => r.id === selected)!;
  const papers = publications.filter((p) => p.region === selected).sort(byPublished);

  return (
    <section className="pt-20 relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">
            FROM HEAD <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400">TO TOE</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg text-balance">
            I teach computers to read medical scans and signals. Pick a body part to see my work on it.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-8 lg:gap-16 items-center">
          <div className="relative h-[440px] md:h-[600px] aspect-[200/480] mx-auto">
            <svg viewBox="0 0 200 480" aria-hidden="true" className="absolute inset-0 w-full h-full overflow-visible">
              <defs>
                <pattern id="body-grid" width="6" height="6" patternUnits="userSpaceOnUse">
                  <circle cx="1.5" cy="1.5" r="0.7" fill="#60a5fa" opacity="0.55" />
                </pattern>
                <linearGradient id="body-scan" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#22d3ee" stopOpacity="0" />
                  <stop offset="1" stopColor="#22d3ee" stopOpacity="0.45" />
                </linearGradient>
                <clipPath id="body-clip">
                  <path d={HALF_BODY} />
                  <path d={HALF_BODY} transform="translate(200 0) scale(-1 1)" />
                </clipPath>
              </defs>
              <g clipPath="url(#body-clip)">
                <rect width="200" height="480" fill="#1e3a8a" opacity="0.28" />
                <rect width="200" height="480" fill="url(#body-grid)" />
                <rect width="200" height="60" fill="url(#body-scan)" className="body-scan" />
              </g>
              <g fill="none" stroke="#3b82f6" strokeWidth="1.2" strokeLinecap="round">
                <path d={HALF_BODY} />
                <path d={HALF_BODY} transform="translate(200 0) scale(-1 1)" />
              </g>
            </svg>

            {regions.map((r) => {
              const active = r.id === selected;
              return (
                <button
                  key={r.id}
                  type="button"
                  aria-label={r.label}
                  aria-pressed={active}
                  onClick={() => setSelected(r.id)}
                  onMouseEnter={() => setSelected(r.id)}
                  style={{ left: `${r.x / 2}%`, top: `${r.y / 4.8}%` }}
                  className="absolute w-6 h-6 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center cursor-pointer"
                >
                  {active && <span className="absolute inset-0 rounded-full bg-orange-500/40 motion-safe:animate-ping" />}
                  <span className={`relative rounded-full transition-all ${active ? 'w-4 h-4 bg-orange-500 ring-2 ring-orange-300' : 'w-2.5 h-2.5 bg-cyan-300 ring-2 ring-[#050505]'}`} />
                </button>
              );
            })}
          </div>

          <div>
            <div className="flex flex-wrap gap-2 mb-6">
              {regions.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  aria-pressed={r.id === selected}
                  onClick={() => setSelected(r.id)}
                  className={`px-3 py-1.5 text-sm border transition-colors cursor-pointer ${r.id === selected
                    ? 'bg-orange-500/15 border-orange-500 text-orange-300'
                    : 'border-white/10 text-gray-400 hover:border-white/30 hover:text-white'
                    }`}
                >
                  {r.label}
                </button>
              ))}
            </div>

            <div aria-live="polite" className="holographic-card rounded-xl p-6 md:min-h-[400px]">
              <h3 className="text-2xl font-bold text-white mb-2">{region.label}</h3>
              <p className="text-gray-300 mb-5">{region.summary}</p>
              <ul className="divide-y divide-white/10 border-t border-white/10">
                {papers.map((p) => (
                  <li key={p.id}>
                    <a href={p.link} target="_blank" rel="noopener noreferrer" className="group flex gap-4 py-3">
                      <span className="flex-1">
                        <span className="block text-sm text-gray-100 group-hover:text-blue-400 transition-colors line-clamp-2">{p.title}</span>
                        <span className="block text-xs text-gray-500 mt-1">
                          {isPreprint(p) ? 'Preprint' : p.journal}, {p.year}
                        </span>
                      </span>
                      <ExternalLink className="w-4 h-4 mt-0.5 shrink-0 text-gray-500 group-hover:text-blue-400" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
