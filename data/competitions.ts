export interface Competition {
  /** Photos are picked up automatically from public/competitions/<slug>/ */
  slug: string;
  name: string;
  result: string;
  organization: string;
  date: string;
  year: number;
  description?: string;
  /** Shown on the home page. */
  featured?: boolean;
}

export type CompetitionWithPhotos = Competition & { photos: string[] };

// Newest first.
export const competitions: Competition[] = [
  {
    slug: 'ai-artathon-2025',
    name: 'National AI Art-a-thon 2025',
    result: 'Champion',
    organization: 'UNDP Bangladesh, University of Cambridge and Microsoft',
    date: 'Apr 2025',
    year: 2025,
    description: 'Won with an AI-generated art piece that creatively represents medical imaging concepts.',
    featured: true,
  },
  {
    slug: 'ai-hackathon-2025',
    name: 'AI Hackathon 2025',
    result: 'Champion',
    organization: 'Creative IT, Keeron and The Daily Star',
    date: 'Feb 2025',
    year: 2025,
    description: 'Won with PulseGuard, an application that digitizes and analyzes paper ECGs.',
    featured: true,
  },
  {
    slug: 'robi-datathon-3',
    name: 'Robi Datathon 3.0',
    result: 'Top 7 Finalist',
    organization: 'Robi Axiata',
    date: 'Jun 2024',
    year: 2024,
  },
  {
    slug: 'qu-health-symposium-2024',
    name: '8th QU Health Research Symposium',
    result: '2nd Place, Poster Presentation',
    organization: 'Qatar University Health Sector',
    date: 'Apr 2024',
    year: 2024,
    description: 'Research poster on a novel detection-guided approach for multimodal brain tumour segmentation.',
    featured: true,
  },
  {
    slug: 'esho-robot-banai-2019',
    name: 'GPH Esho Robot Banai',
    result: '2nd Runner-Up',
    organization: 'Maze solver segment, Channel i Studio',
    date: 'Jan 2019',
    year: 2019,
  },
  {
    slug: 'buet-robofiesta-2018',
    name: 'BUET Robofiesta',
    result: '2nd Runner-Up',
    organization: 'Line follower segment, Bangladesh University of Engineering and Technology',
    date: 'Jul 2018',
    year: 2018,
  },
  {
    slug: 'nsu-technovation-2018',
    name: 'NSU Technovation',
    result: 'Champion',
    organization: 'Line follower segment, North South University',
    date: 'Feb 2018',
    year: 2018,
  },
  {
    slug: 'drmc-science-festival-2018',
    name: 'DRMC Science Festival',
    result: 'Champion',
    organization: 'Line follower segment, Dhaka Residential Model College',
    date: 'Feb 2018',
    year: 2018,
  },
  {
    slug: 'duss-science-festival-2017',
    name: 'DUSS Science Festival',
    result: 'Champion',
    organization: 'Line follower segment, University of Dhaka',
    date: 'Aug 2017',
    year: 2017,
  },
];
