import type { ResearchArea } from './publications';

export const researchAreas: { id: ResearchArea; title: string; summary: string }[] = [
  { id: 'cardio', title: 'Heart & Blood Vessels', summary: 'Finding and measuring disease in coronary and carotid arteries, pulmonary vessels and ECG signals.' },
  { id: 'neuro', title: 'Brain & Spine', summary: 'Segmenting tumours, stroke lesions and spinal structures, and identifying cervical spine fractures.' },
  { id: 'cancer', title: 'Cancer Imaging & Pathology', summary: 'Grading, staging and biomarker scoring for prostate, breast, lung and bone tumours.' },
  { id: 'imaging', title: 'Wounds, Kidneys, Teeth & More', summary: 'Diabetic foot ulcers, chronic kidney disease, urethral valves and 3D dental scans.' },
  { id: 'biosignals', title: 'Biosignals & Movement', summary: 'Results from research challenges on decoding inner speech and upper-limb movement from body signals.' },
  { id: 'beyond', title: 'Beyond Medicine', summary: 'The same computer vision tools applied to farming and the environment.' },
  { id: 'reviews', title: 'Reviews', summary: 'Broad surveys of the architectures behind much of this work.' },
];

export const projects: { title: string; year: string; description: string; link?: string }[] = [
  {
    title: 'PulseGuard',
    year: '2025',
    description: 'Digitizes printed 12-lead ECGs with YOLO and image processing, then detects myocardial infarction with a CNN-LSTM trained on PTB-XL.',
    link: 'https://github.com/Rusab/PulseGuard',
  },
  {
    title: 'Driver Distraction Alerts',
    year: '2025',
    description: 'A Raspberry Pi system that spots distracted driving in real time, grades its severity and sounds a warning.',
  },
  {
    title: '3D Organ Models from CT',
    year: '2024',
    description: 'Segments abdominal organs with a 3D U-Net and turns the result into detailed 3D models for surgical planning.',
  },
  {
    title: 'Neuropathy Biomarkers',
    year: '2024',
    description: 'Segments corneal nerves in confocal microscopy and measures their number, length, tortuosity and branching.',
  },
  {
    title: 'Supermarket Batch Billing',
    year: '2020 - 2022',
    description: 'Undergraduate thesis: a webcam checkout that detects and bills several products at once using YOLOv5.',
    link: 'https://github.com/Rusab/Supermall-Checkout-system-yolov5',
  },
];
