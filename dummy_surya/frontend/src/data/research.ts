export interface ResearchArea {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  keywords: string[];
}

export interface NetworkNode {
  id: string;
  label: string;
  description: string;
  x: number; // 0-100 percentage
  y: number; // 0-100 percentage
  size: 'large' | 'medium' | 'small';
  color: 'teal' | 'blue' | 'white';
}

export interface NetworkEdge {
  from: string;
  to: string;
}

export const researchAreas: ResearchArea[] = [
  {
    id: 'inflammatory-macrovascular',
    number: '01',
    title: 'Inflammatory Macrovascular Disease',
    subtitle: 'Vascular Pathogenesis',
    description: 'Investigating the molecular and cellular mechanisms underlying inflammatory processes in macrovascular disease, with a focus on atherosclerosis and vascular dysfunction.',
    keywords: ['Atherosclerosis', 'Vascular Inflammation', 'Endothelial Biology', 'Plaque Instability'],
  },
  {
    id: 'type2-diabetes',
    number: '02',
    title: 'Type 2 Diabetes-related Pathogenesis',
    subtitle: 'Metabolic Disease Research',
    description: 'Examining the biological mechanisms associated with type 2 diabetes and its systemic complications, with emphasis on metabolic dysfunction and disease progression.',
    keywords: ['Insulin Resistance', 'Metabolic Syndrome', 'Glycemic Regulation', 'Diabetic Complications'],
  },
  {
    id: 'cardiovascular',
    number: '03',
    title: 'Cardiovascular Disease Research',
    subtitle: 'Cardiac Pathophysiology',
    description: 'Exploring the intersection of metabolic disorders and cardiovascular pathology, studying disease mechanisms that contribute to cardiovascular events.',
    keywords: ['Cardiometabolic Risk', 'Vascular Biology', 'Coronary Disease', 'Risk Stratification'],
  },
  {
    id: 'molecular-biology',
    number: '04',
    title: 'Molecular Biology & Omics',
    subtitle: 'Advanced Molecular Research',
    description: 'Applying genomic, transcriptomic and proteomic approaches to decipher disease mechanisms at the molecular level.',
    keywords: ['Genomics', 'Transcriptomics', 'Proteomics', 'Biomarker Discovery'],
  },
  {
    id: 'translational',
    number: '05',
    title: 'Translational Medical Research',
    subtitle: 'Bench to Bedside',
    description: 'Bridging fundamental biological discoveries with clinical applications, working to translate laboratory insights into meaningful improvements in patient care.',
    keywords: ['Clinical Translation', 'Disease Biomarkers', 'Therapeutic Targets', 'Evidence-Based Medicine'],
  },
  {
    id: 'applied-microbiology',
    number: '06',
    title: 'Biotechnology & Applied Microbiology',
    subtitle: 'Medical Biotechnology',
    description: 'Research in medical biotechnology and applied microbiology, spanning microbial systems relevant to human health and biotechnological applications.',
    keywords: ['Medical Microbiology', 'Biotechnology Applications', 'Microbial Systems', 'Health Biotechnology'],
  },
];

export const networkNodes: NetworkNode[] = [
  { id: 'translational', label: 'Translational Science', description: 'Bridging laboratory discoveries with clinical application', x: 50, y: 10, size: 'large', color: 'teal' },
  { id: 'cardiovascular', label: 'Cardiovascular Disease', description: 'Mechanisms of cardiac and vascular pathology', x: 15, y: 30, size: 'medium', color: 'blue' },
  { id: 'inflammation', label: 'Vascular Inflammation', description: 'Inflammatory pathways in macrovascular disease', x: 85, y: 30, size: 'medium', color: 'blue' },
  { id: 'diabetes', label: 'Type 2 Diabetes', description: 'Metabolic disease pathogenesis', x: 25, y: 60, size: 'medium', color: 'white' },
  { id: 'molecular', label: 'Molecular Mechanisms', description: 'Omics and molecular biology approaches', x: 75, y: 60, size: 'medium', color: 'white' },
  { id: 'atherosclerosis', label: 'Atherosclerosis', description: 'Cellular heterogeneity in plaque instability', x: 50, y: 48, size: 'large', color: 'teal' },
  { id: 'omics', label: 'Omics Research', description: 'Genomic, transcriptomic & proteomic profiling', x: 50, y: 82, size: 'small', color: 'blue' },
  { id: 'biomarkers', label: 'Biomarker Discovery', description: 'Identifying disease markers for clinical use', x: 20, y: 88, size: 'small', color: 'white' },
  { id: 'microbiology', label: 'Applied Microbiology', description: 'Medical biotechnology & microbial systems', x: 80, y: 88, size: 'small', color: 'white' },
];

export const networkEdges: NetworkEdge[] = [
  { from: 'translational', to: 'cardiovascular' },
  { from: 'translational', to: 'inflammation' },
  { from: 'cardiovascular', to: 'atherosclerosis' },
  { from: 'inflammation', to: 'atherosclerosis' },
  { from: 'diabetes', to: 'atherosclerosis' },
  { from: 'molecular', to: 'atherosclerosis' },
  { from: 'atherosclerosis', to: 'translational' },
  { from: 'diabetes', to: 'omics' },
  { from: 'molecular', to: 'omics' },
  { from: 'omics', to: 'biomarkers' },
  { from: 'omics', to: 'microbiology' },
  { from: 'cardiovascular', to: 'diabetes' },
];
