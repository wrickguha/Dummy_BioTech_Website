export interface TimelineEvent {
  id: string;
  year: string;
  period?: string;
  title: string;
  subtitle?: string;
  description: string;
  type: 'education' | 'position' | 'research' | 'award' | 'funding';
  highlight?: boolean;
}

// Timeline data sourced from verifiable academic records
// Unverified entries marked with [PLACEHOLDER]
export const timelineEvents: TimelineEvent[] = [
  {
    id: 'phd-2009',
    year: '2009',
    title: 'Doctor of Philosophy',
    subtitle: 'PhD in Biotechnology / Life Sciences',
    description: '[PLACEHOLDER — Add verified institution and PhD thesis details]',
    type: 'education',
  },
  {
    id: 'gbu-2015',
    year: '2015',
    title: 'Joined Gujarat Biotechnology University',
    subtitle: 'Associate Professor, Medical Biotechnology',
    description: 'Appointed as Associate Professor in the Department of Medical Biotechnology at the newly established Gujarat Biotechnology University, Gandhinagar, Gujarat.',
    type: 'position',
    highlight: true,
  },
  {
    id: 'research-dev-2018',
    year: '2018',
    title: 'Research Programme Development',
    subtitle: 'Establishing Research Focus Areas',
    description: 'Developed and consolidated research focus on inflammatory macrovascular disease and type 2 diabetes-related pathogenesis, building an independent research programme.',
    type: 'research',
  },
  {
    id: 'academic-leadership-2020',
    year: '2020',
    title: 'Academic Leadership',
    subtitle: '[PLACEHOLDER — Add verified leadership role]',
    description: '[PLACEHOLDER — Add verified details of academic or administrative leadership responsibilities]',
    type: 'position',
  },
  {
    id: 'award-2025',
    year: '2025',
    title: 'Prof. Indira Parikh 50 Women in Education Leaders Citation Award',
    subtitle: 'World Education Congress 2025, Mumbai',
    description: 'Honoured with the prestigious Prof. Indira Parikh 50 Women in Education Leaders Citation Award at the World Education Congress 2025, Mumbai — recognising outstanding contribution to education and academic leadership.',
    type: 'award',
    highlight: true,
  },
  {
    id: 'icmr-2025',
    year: '2025–2028',
    period: '3 Years',
    title: 'ICMR-Funded Research Project',
    subtitle: 'Indian Council of Medical Research',
    description: 'Principal Investigator for an ICMR-funded research project investigating deciphering cellular heterogeneity in unstable atherosclerotic plaques — a significant recognition of research excellence.',
    type: 'funding',
    highlight: true,
  },
];
