export interface Award {
  id: string;
  title: string;
  organization: string;
  year: string;
  location?: string;
  description: string;
  category: 'recognition' | 'fellowship' | 'grant' | 'teaching';
}

export interface AcademicProfile {
  platform: string;
  label: string;
  url: string;
  identifier?: string;
  icon: string;
}

export const awards: Award[] = [
  {
    id: 'indira-parikh-2025',
    title: 'Prof. Indira Parikh 50 Women in Education Leaders Citation Award',
    organization: 'World Education Congress',
    year: '2025',
    location: 'Mumbai, India',
    description: 'Recognised among the 50 most impactful women leaders in education across India, celebrating exceptional contributions to academic excellence, scientific research, and institutional development.',
    category: 'recognition',
  },
  // [PLACEHOLDER] — Add additional verified awards below
];

export const academicProfiles: AcademicProfile[] = [
  {
    platform: 'ORCID',
    label: '0000-0003-0019-6624',
    url: 'https://orcid.org/0000-0003-0019-6624',
    identifier: 'ORCID iD',
    icon: 'orcid',
  },
  {
    platform: 'Google Scholar',
    label: 'Research Profile',
    url: 'https://scholar.google.com/citations?user=PLACEHOLDER',
    identifier: 'Google Scholar',
    icon: 'scholar',
  },
  {
    platform: 'Vidwan',
    label: 'Academic Profile',
    url: 'https://vidwan.inflibnet.ac.in/profile/PLACEHOLDER',
    identifier: 'Vidwan',
    icon: 'vidwan',
  },
  {
    platform: 'GBU Profile',
    label: 'Institutional Profile',
    url: 'https://gbu.edu.in/faculty/PLACEHOLDER',
    identifier: 'Gujarat Biotechnology University',
    icon: 'university',
  },
];
