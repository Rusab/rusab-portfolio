export type ResearchArea = 'cardio' | 'neuro' | 'cancer' | 'imaging' | 'biosignals' | 'beyond' | 'reviews';

export type BodyRegion =
  | 'brain' | 'teeth' | 'neck' | 'lungs' | 'heart' | 'breast'
  | 'spine' | 'kidneys' | 'arm' | 'pelvis' | 'bone' | 'feet';

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  journal: string;
  year: number;
  citations: number;
  area: ResearchArea;
  /** Places the paper on the home page body map. */
  region?: BodyRegion;
  /** Position in the home page selection. */
  featured?: number;
  link: string;
  quartile?: string;
  sjr?: string;
  image?: string;
}

// When the citation counts below were last read from Google Scholar.
export const scholarUpdated = 'January 2027';
export const scholarProfile = 'https://scholar.google.com/citations?user=qXl9BcAAAAAJ&hl=en';

// Newest first. Scholar also lists two duplicate arXiv entries, which are left out here.
export const publications: Publication[] = [
  {
    id: "1",
    title: "A novel detection-guided approach for multimodal brain tumor segmentation",
    authors: ["F Bushra", "R Sarmun", "MEH Chowdhury", "G Al-Rumaihi", "I Al-Hashimi", "S Pedersen"],
    journal: "Biomedical Signal Processing and Control",
    year: 2027,
    citations: 0,
    area: "neuro",
    quartile: "Q1",
    sjr: "1.229",
    region: "brain",
    link: "https://doi.org/10.1016/j.bspc.2026.111346",
  },
  {
    id: "2",
    title: "Integrating Local Detail and Global Context: A Dual-Input Multi-Task Learning Framework for Bone Tumor Diagnosis",
    authors: ["SM Nasif Uddin", "R Sarmun", "MEH Chowdhury", "A Mushtak", "I Al-Hashimi", "et al."],
    journal: "arXiv preprint arXiv:2609.28732",
    year: 2026,
    citations: 0,
    area: "cancer",
    region: "bone",
    link: "https://arxiv.org/abs/2609.28732",
  },
  {
    id: "3",
    title: "Atherosclerosis diagnosis from magnetic resonance images: an empirical approach to automate carotid vessel wall segmentation and feature-based prediction",
    authors: ["SB Baray", "R Sarmun", "MS Islam", "MSI Sumon", "A Mushtak", "M Murugappan", "et al."],
    journal: "Physical and Engineering Sciences in Medicine",
    year: 2026,
    citations: 0,
    area: "cardio",
    region: "neck",
    link: "https://doi.org/10.1007/s13246-026-01809-0",
  },
  {
    id: "4",
    title: "Point cloud-based three-dimensional segmentation of teeth from Cone Beam Computed Tomography images",
    authors: ["M Newaz", "MEH Chowdhury", "R Sarmun"],
    journal: "Engineering Applications of Artificial Intelligence",
    year: 2026,
    citations: 1,
    area: "imaging",
    quartile: "Q1",
    sjr: "1.652",
    region: "teeth",
    link: "https://doi.org/10.1016/j.engappai.2026.114499",
  },
  {
    id: "5",
    title: "A comprehensive review of U-Net architectures for medical image segmentation: emerging trends and federated learning perspectives",
    authors: ["MF Hossen", "A Sarkar", "T Majumder", "MF Nabi", "MF Ahamed", "FB Shafi", "R Sarmun", "MEH Chowdhury"],
    journal: "Neural Computing and Applications",
    year: 2026,
    citations: 18,
    area: "reviews",
    link: "https://doi.org/10.1007/s00521-026-12198-6",
  },
  {
    id: "6",
    title: "FootSegONN: an ensemble of Self-ONN-based models for diabetic foot ulcer segmentation",
    authors: ["MSI Sumon", "SB Alam", "R Rahman", "R Sarmun", "MMA Mahedi", "ZB Mahbub", "et al."],
    journal: "Neural Computing and Applications",
    year: 2026,
    citations: 2,
    area: "imaging",
    region: "feet",
    link: "https://doi.org/10.1007/s00521-025-11747-9",
  },
  {
    id: "7",
    title: "A comprehensive review of convolutional neural networks: foundations, enhancements and applications",
    authors: ["MH Reza", "MNB Sibly", "SG Rabbani", "SH Sadi", "MF Ahamed", "FB Shafi", "R Sarmun", "MEH Chowdhury"],
    journal: "Neural Computing and Applications",
    year: 2026,
    citations: 79,
    area: "reviews",
    link: "https://doi.org/10.1007/s00521-025-11827-w",
  },
  {
    id: "8",
    title: "Self-DenseMobileNet: A robust framework for lung nodule classification using Self-ONN and stacking-based meta-classifier",
    authors: ["MS Rahman", "MEH Chowdhury", "HR Rahman", "MU Ahmed", "MA Kabir", "R Sarmun"],
    journal: "Biomedical Signal Processing and Control",
    year: 2026,
    citations: 21,
    area: "cancer",
    quartile: "Q1",
    sjr: "1.229",
    region: "lungs",
    link: "https://doi.org/10.1016/j.bspc.2025.108588",
  },
  {
    id: "9",
    title: "Tracing 3D anatomy in 2D strokes: a multi-stage projection driven approach to cervical spine fracture identification",
    authors: ["FN Madhurja", "R Sarmun", "MEH Chowdhury", "A Mushtak", "I Al-Hashimi", "et al."],
    journal: "arXiv preprint arXiv:2601.15235",
    year: 2026,
    citations: 1,
    area: "neuro",
    region: "spine",
    link: "https://arxiv.org/abs/2601.15235",
  },
  {
    id: "10",
    title: "Decoding upper-limb movement intent using multimodal biosignals: Results from the multimodal movement detection challenge",
    authors: ["T Zaim", "MEH Chowdhury", "R Sarmun", "F Miyu", "M Xinyi", "N Nahid", "S Inoue"],
    journal: "International Journal of Activity and Behavior Computing",
    year: 2026,
    citations: 6,
    area: "biosignals",
    region: "arm",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=qXl9BcAAAAAJ&citation_for_view=qXl9BcAAAAAJ:ULOm3_A8WrAC",
  },
  {
    id: "11",
    title: "Summary of the silent speech decoding challenge using EEG data for Arabic inner speech recognition",
    authors: ["MEH Chowdhury", "R Sarmun", "D Bushnaq", "M Chabbouh", "R Aljindi", "et al."],
    journal: "International Journal of Activity and Behavior Computing",
    year: 2025,
    citations: 9,
    area: "biosignals",
    region: "brain",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=qXl9BcAAAAAJ&citation_for_view=qXl9BcAAAAAJ:8k81kl-MbHgC",
  },
  {
    id: "12",
    title: "Automating prostate cancer grading: A novel deep learning framework for automatic prostate cancer grade assessment using classification and segmentation",
    authors: ["S Kabir", "R Sarmun", "RM Al Saady", "S Vranic", "M Murugappan", "MEH Chowdhury"],
    journal: "Journal of Imaging Informatics in Medicine",
    year: 2025,
    citations: 27,
    area: "cancer",
    region: "pelvis",
    link: "https://doi.org/10.1007/s10278-025-01429-2",
  },
  {
    id: "13",
    title: "AnatomicalNets: A Multi-Structure Segmentation and Contour-Based Distance Estimation Pipeline for Clinically Grounded Lung Cancer T-Staging",
    authors: ["SK Chowdhury", "R Sarmun", "MEH Chowdhury", "SB Zoghoul", "I Al-Hashimi", "et al."],
    journal: "arXiv preprint arXiv:2511.19367",
    year: 2025,
    citations: 0,
    area: "cancer",
    region: "lungs",
    link: "https://arxiv.org/abs/2511.19367",
  },
  {
    id: "14",
    title: "Enhanced coronary artery segmentation and stenosis detection: leveraging novel deep learning techniques",
    authors: ["AJM Abedin", "R Sarmun", "A Mushtak", "MSBM Ali", "A Hasan", "PN Suganthan", "et al."],
    journal: "Biomedical Signal Processing and Control",
    year: 2025,
    citations: 12,
    area: "cardio",
    quartile: "Q1",
    sjr: "1.229",
    region: "heart",
    featured: 3,
    link: "https://doi.org/10.1016/j.bspc.2025.108023",
  },
  {
    id: "15",
    title: "CASR-Net: an image processing-focused deep learning-based coronary artery segmentation and refinement network for X-ray coronary angiogram",
    authors: ["A Hassan", "R Sarmun", "MEH Chowdhury", "M Murugappan", "A Alqahtani", "et al."],
    journal: "arXiv preprint arXiv:2510.27315",
    year: 2025,
    citations: 3,
    area: "cardio",
    region: "heart",
    link: "https://arxiv.org/abs/2510.27315",
  },
  {
    id: "16",
    title: "SER inspired deep learning approach to detect cardiac arrhythmias in electrocardiogram signals using Temporal Convolutional Network and graph neural network",
    authors: ["S Yaser", "MEH Chowdhury", "R Sarmun"],
    journal: "Computers in Biology and Medicine",
    year: 2025,
    citations: 10,
    area: "cardio",
    quartile: "Q1",
    sjr: "1.447",
    region: "heart",
    link: "https://doi.org/10.1016/j.compbiomed.2025.110536",
  },
  {
    id: "17",
    title: "Automated Landfill Detection Using Deep Learning: A Comparative Study of Lightweight and Custom Architectures with the AerialWaste Dataset",
    authors: ["N Sharmily", "R Sarmun", "MEH Chowdhury", "MH Hussain", "SBA Kashem", "et al."],
    journal: "arXiv preprint arXiv:2508.18315",
    year: 2025,
    citations: 1,
    area: "beyond",
    link: "https://arxiv.org/abs/2508.18315",
  },
  {
    id: "18",
    title: "Deep learning-driven segmentation of ischemic stroke lesions using multi-channel MRI",
    authors: ["A Rahman", "MEH Chowdhury", "MSI Wadud", "R Sarmun", "A Mushtak", "et al."],
    journal: "Biomedical Signal Processing and Control",
    year: 2025,
    citations: 38,
    area: "neuro",
    quartile: "Q1",
    sjr: "1.229",
    region: "brain",
    link: "https://doi.org/10.1016/j.bspc.2025.107676",
  },
  {
    id: "19",
    title: "Deep learning-based real-time detection and classification of tomato ripeness stages using YOLOv8 on Raspberry Pi",
    authors: ["M Nahiduzzaman", "R Sarmun", "A Khandakar", "MAA Faisal", "MS Islam", "et al."],
    journal: "Engineering Research Express",
    year: 2025,
    citations: 31,
    area: "beyond",
    quartile: "Q2",
    sjr: "0.351",
    link: "https://doi.org/10.1088/2631-8695/ada720",
  },
  {
    id: "20",
    title: "Machine-agnostic automated lumbar MRI segmentation using a cascaded model based on generative neurons",
    authors: ["P Basak", "R Sarmun", "S Kabir", "I Al-Hashimi", "EH Bhuiyan", "A Hasan", "et al."],
    journal: "Expert Systems with Applications",
    year: 2025,
    citations: 14,
    area: "neuro",
    quartile: "Q1",
    sjr: "1.854",
    region: "spine",
    link: "https://doi.org/10.1016/j.eswa.2024.125862",
  },
  {
    id: "21",
    title: "A novel deep learning framework for automatic scoring of PD-L1 expression in non-small cell lung cancer",
    authors: ["S Kabir", "MEH Chowdhury", "R Sarmun", "S Vranić", "RM Al Saady", "I Rose", "Z Gatalica"],
    journal: "Biomolecules and Biomedicine",
    year: 2025,
    citations: 10,
    area: "cancer",
    region: "lungs",
    link: "https://doi.org/10.17305/bb.2025.12056",
  },
  {
    id: "22",
    title: "182P: An innovative deep learning method for automated PD-L1 expression assessment in non-small cell lung cancer",
    authors: ["S Vranic", "S Kabir", "M Chowdhury", "R Sarmun", "R Mohmood", "I Rose", "et al."],
    journal: "Journal of Thoracic Oncology",
    year: 2025,
    citations: 0,
    area: "cancer",
    quartile: "Q1",
    sjr: "7.948",
    region: "lungs",
    link: "https://doi.org/10.1016/s1556-0864(25)00376-4",
  },
  {
    id: "23",
    title: "Automated detection of posterior urethral valves in voiding cystourethrography images: A novel AI-Based pipeline for enhanced diagnosis and classification",
    authors: ["S Kabir", "R Sarmun", "E Ramírez-Velázquez", "A Takvani", "M Ali", "et al."],
    journal: "Computers in Biology and Medicine",
    year: 2025,
    citations: 9,
    area: "imaging",
    quartile: "Q1",
    sjr: "1.447",
    region: "pelvis",
    link: "https://doi.org/10.1016/j.compbiomed.2024.109509",
  },
  {
    id: "24",
    title: "Classification and segmentation of kidney MRI images for chronic kidney disease detection",
    authors: ["MSB Islam", "MSI Sumon", "R Sarmun", "EH Bhuiyan", "MEH Chowdhury"],
    journal: "Computers and Electrical Engineering",
    year: 2024,
    citations: 31,
    area: "imaging",
    quartile: "Q1",
    sjr: "1.053",
    region: "kidneys",
    link: "https://doi.org/10.1016/j.compeleceng.2024.109613",
  },
  {
    id: "25",
    title: "Enhancing intima-media complex segmentation with a multi-stage feature fusion-based novel deep learning framework",
    authors: ["R Sarmun", "S Kabir", "J Prithula", "A Alqahtani", "SB Zoghoul", "I Al-Hashimi", "et al."],
    journal: "Engineering Applications of Artificial Intelligence",
    year: 2024,
    citations: 16,
    area: "cardio",
    quartile: "Q1",
    sjr: "1.652",
    region: "neck",
    featured: 2,
    link: "https://doi.org/10.1016/j.engappai.2024.108050",
  },
  {
    id: "26",
    title: "Deep learning in computed tomography pulmonary angiography imaging: A dual-pronged approach for pulmonary embolism detection",
    authors: ["F Bushra", "MEH Chowdhury", "R Sarmun", "S Kabir", "M Said", "SB Zoghoul", "et al."],
    journal: "Expert Systems with Applications",
    year: 2024,
    citations: 28,
    area: "cardio",
    quartile: "Q1",
    sjr: "1.854",
    region: "lungs",
    link: "https://doi.org/10.1016/j.eswa.2023.123029",
  },
  {
    id: "27",
    title: "Diabetic foot ulcer detection: combining deep learning models for improved localization",
    authors: ["R Sarmun", "MEH Chowdhury", "M Murugappan", "A Aqel", "M Ezzuddin", "et al."],
    journal: "Cognitive Computation",
    year: 2024,
    citations: 93,
    area: "imaging",
    quartile: "Q1",
    sjr: "0.841",
    region: "feet",
    featured: 1,
    link: "https://doi.org/10.1007/s12559-024-10267-3",
  },
  {
    id: "28",
    title: "The utility of a deep learning-based approach in Her-2/neu assessment in breast cancer",
    authors: ["S Kabir", "S Vranic", "RM Al Saady", "MS Khan", "R Sarmun", "A Alqahtani", "et al."],
    journal: "Expert Systems with Applications",
    year: 2024,
    citations: 57,
    area: "cancer",
    quartile: "Q1",
    sjr: "1.854",
    region: "breast",
    link: "https://doi.org/10.1016/j.eswa.2023.122051",
  },
];

export const isPreprint = (p: Publication) => p.journal.startsWith('arXiv');

/** Newest year first, and published work ahead of preprints within a year. */
export const byNewest = (a: Publication, b: Publication) =>
  b.year - a.year || Number(isPreprint(a)) - Number(isPreprint(b));

/** Published work ahead of preprints, then most cited. */
export const byPublished = (a: Publication, b: Publication) =>
  Number(isPreprint(a)) - Number(isPreprint(b)) || b.citations - a.citations;

export const featuredPublications = publications
  .filter((p) => p.featured)
  .sort((a, b) => a.featured! - b.featured!);

export const totalCitations = publications.reduce((sum, p) => sum + p.citations, 0);

export const hIndex = publications
  .map((p) => p.citations)
  .sort((a, b) => b - a)
  .filter((c, i) => c >= i + 1).length;
