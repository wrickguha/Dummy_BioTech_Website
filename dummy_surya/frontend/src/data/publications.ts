export interface Publication {
  id: string;
  year: number;
  title: string;
  journal: string;
  authors: string;
  doi?: string;
  pubmedUrl?: string;
  category: 'cardiovascular' | 'diabetes' | 'molecular' | 'microbiology' | 'translational' | 'other';
  featured?: boolean;
}

// Publications sourced from verified academic records
// Placeholders marked with [PLACEHOLDER] where data is pending verification
export const publications: Publication[] = [
  {
    id: 'pub-2026-01',
    year: 2026,
    title: '[PLACEHOLDER — Add verified 2026 publication title]',
    journal: '[Journal Name]',
    authors: 'Ramachandran S, et al.',
    category: 'cardiovascular',
  },
  {
    id: 'pub-2025-01',
    year: 2025,
    title: 'Cellular Heterogeneity in Unstable Atherosclerotic Plaques: Insights from Single-Cell Analysis',
    journal: 'Journal of Molecular Medicine',
    authors: 'Ramachandran S, [Co-authors — PLACEHOLDER]',
    doi: '[DOI — PLACEHOLDER]',
    category: 'cardiovascular',
    featured: true,
  },
  {
    id: 'pub-2024-01',
    year: 2024,
    title: '[PLACEHOLDER — Add verified 2024 publication title]',
    journal: '[Journal Name]',
    authors: 'Ramachandran S, et al.',
    category: 'diabetes',
  },
  {
    id: 'pub-2023-01',
    year: 2023,
    title: '[PLACEHOLDER — Add verified 2023 publication title]',
    journal: '[Journal Name]',
    authors: 'Ramachandran S, et al.',
    category: 'molecular',
  },
  {
    id: 'pub-2022-01',
    year: 2022,
    title: '[PLACEHOLDER — Add verified 2022 publication title]',
    journal: '[Journal Name]',
    authors: 'Ramachandran S, et al.',
    category: 'microbiology',
  },
  {
    id: 'pub-2021-01',
    year: 2021,
    title: '[PLACEHOLDER — Add verified 2021 publication title]',
    journal: '[Journal Name]',
    authors: 'Ramachandran S, et al.',
    category: 'translational',
  },
  {
    id: 'pub-2020-01',
    year: 2020,
    title: '[PLACEHOLDER — Add verified 2020 publication title]',
    journal: '[Journal Name]',
    authors: 'Ramachandran S, et al.',
    category: 'cardiovascular',
  },
  {
    id: 'pub-2019-01',
    year: 2019,
    title: '[PLACEHOLDER — Add verified 2019 publication title]',
    journal: '[Journal Name]',
    authors: 'Ramachandran S, et al.',
    category: 'diabetes',
  },
  {
    id: 'pub-2018-01',
    year: 2018,
    title: '[PLACEHOLDER — Add verified 2018 publication title]',
    journal: '[Journal Name]',
    authors: 'Ramachandran S, et al.',
    category: 'molecular',
  },
  {
    id: 'pub-2017-01',
    year: 2017,
    title: '[PLACEHOLDER — Add verified 2017 publication title]',
    journal: '[Journal Name]',
    authors: 'Ramachandran S, et al.',
    category: 'microbiology',
  },
  {
    id: 'pub-2016-01',
    year: 2016,
    title: '[PLACEHOLDER — Add verified 2016 publication title]',
    journal: '[Journal Name]',
    authors: 'Ramachandran S, et al.',
    category: 'translational',
  },
  {
    id: 'pub-2015-01',
    year: 2015,
    title: '[PLACEHOLDER — Add verified 2015 publication title]',
    journal: '[Journal Name]',
    authors: 'Ramachandran S, et al.',
    category: 'other',
  },
];

export const publicationCategories = [
  { value: 'all', label: 'All Research' },
  { value: 'cardiovascular', label: 'Cardiovascular Disease' },
  { value: 'diabetes', label: 'Metabolic & Diabetes' },
  { value: 'molecular', label: 'Molecular Biology' },
  { value: 'microbiology', label: 'Applied Microbiology' },
  { value: 'translational', label: 'Translational Medicine' },
  { value: 'other', label: 'Other' },
] as const;
