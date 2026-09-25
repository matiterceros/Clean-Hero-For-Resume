export const site = {
  name: 'Matias Terceros Pett',
  persona: 'Lord Hades',
  statement: 'When strategy meets imagination',
  disciplines: ['Marketing', 'Commercial Strategy', 'Creative Direction', 'Art'],
} as const

export type Chapter = {
  id: 'work' | 'about' | 'experience' | 'art' | 'contact'
  label: string
  numeral: string
  title: string
  summary: string
}

export const chapters: Chapter[] = [
  {
    id: 'work',
    label: 'Work',
    numeral: 'I',
    title: 'Selected Work',
    summary: 'Case studies across brand, commercial strategy and art direction.',
  },
  {
    id: 'about',
    label: 'About',
    numeral: 'II',
    title: 'The Strategist',
    summary: 'Professional profile, philosophy and biography.',
  },
  {
    id: 'experience',
    label: 'Experience',
    numeral: 'III',
    title: 'Experience',
    summary: 'Professional trajectory, collaborations and education.',
  },
  {
    id: 'art',
    label: 'Art',
    numeral: 'IV',
    title: 'Lord Hades',
    summary: 'Art, curation, cultural projects and the creative persona.',
  },
  {
    id: 'contact',
    label: 'Contact',
    numeral: 'V',
    title: 'Contact',
    summary: 'Project inquiries and professional contact.',
  },
]

export const disciplineIndex = [
  { numeral: '01', title: 'Commercial Strategy', note: 'Markets, positioning, growth' },
  { numeral: '02', title: 'Brand & Identity', note: 'Systems that carry meaning' },
  { numeral: '03', title: 'Art Direction', note: 'Image, tone, composition' },
  { numeral: '04', title: 'Creative Direction', note: 'Campaigns and narratives' },
  { numeral: '05', title: 'Art & Curation', note: 'Cultural projects' },
] as const
