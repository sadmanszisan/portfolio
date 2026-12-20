import type { CapabilityGroup, FilterOption, TimelineEntry } from './types';

export const site = {
  name: 'Sadman Sakib Zisan',
  role: 'Full-stack web architect',
  title: 'Sadman Sakib Zisan | Full-stack web architect',
  description:
    'Full-stack web architect building Astro, TypeScript and edge-deployed platforms for dental clinics, hospitals and healthcare providers. Founder & CEO of Axion Healthcare Technologies.',
  email: 'sadmansakibzisan@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sadmanszisan',
  ogImage: '/og-image.png',
  portrait: '/images/portrait.jpg',
} as const;

export const filters: FilterOption[] = [
  { id: 'all', label: 'All' },
  { id: 'client', label: 'Client builds' },
  { id: 'platform', label: 'Platforms and ventures' },
  { id: 'prototype', label: 'Prototypes' },
];

export const capabilities: CapabilityGroup[] = [
  {
    title: 'Full-stack and edge engineering',
    items: ['Astro', 'TypeScript', 'Tailwind CSS', 'Turso (libSQL)', 'Vercel', 'Cloudflare'],
  },
  {
    title: 'AI-assisted delivery',
    items: [
      'AI-assisted development workflows',
      'Prototype to production in short cycles',
      'Typed, reviewed and accessible output',
      'Prompted scaffolding with human architecture decisions',
    ],
  },
  {
    title: 'Product and systems execution',
    items: [
      'Requirements to architecture',
      'UI/UX and frontend design',
      'Healthcare workflow systems',
      'Conversion-focused healthcare UX',
      'Investment research and deal strategy',
      'Programme and team leadership',
    ],
  },
];

export const timeline: TimelineEntry[] = [
  {
    group: 'Roles',
    period: 'Oct 2026 to present',
    location: 'Dhaka, Bangladesh, remote',
    role: 'Founder and CEO',
    organisation: 'Axion Healthcare Technologies',
    detail:
      'Leads full-stack software development, custom web architecture and digital infrastructure for dental clinics, hospitals and growing healthcare providers in local and international markets.',
    highlights: [
      'Edge-deployed web platforms and custom management systems, built for speed and security.',
      'Conversion-focused UX that showcases clinical achievements, doctor credentials and online appointment workflows.',
      'Flagship delivery: the official digital platform for Osmani Dental Aid, a practice with 33+ years of clinical heritage.',
      'Cross-border growth initiatives and technical discovery with healthcare decision-makers.',
    ],
  },
  {
    group: 'Roles',
    period: 'Jul 2026 to present',
    role: 'Founding Partner',
    organisation: 'Capital de Venturé',
    detail:
      'Leads investment research, strategy and venture capital thesis development focused on early-stage innovation and private equity market dynamics.',
    highlights: [
      'Investment theses and structural frameworks for seed and early-stage capital deployment.',
      'Analytical research on private equity mechanics, leveraged buyouts, fund governance and international venture structures, including European and Anglo-Saxon regulatory differences.',
      'Operating model, unit economics and go-to-market assessment for early-stage ventures.',
    ],
  },
  {
    group: 'Roles',
    period: 'Jun 2026 to present',
    role: 'Executive Director',
    organisation: 'SkillForge Arena',
    detail:
      'Directs a commercial talent acceleration platform and skill-to-hire ecosystem that connects ambitious youth with corporate employers.',
    highlights: [
      'End-to-end programme architecture that pairs students with industry mentors for job-ready technical and business skills.',
      'Direct recruitment partnerships with corporate employers to move trained candidates into industry roles.',
      'Organisational structure, mentor onboarding, applied project execution and cohort performance tracking.',
    ],
  },
  {
    group: 'Organizations',
    period: 'Oct 2026',
    role: 'International Press Delegate',
    organisation: 'Bangladesh Youth Model United Nations (BYMUN) 2026',
    detail:
      'Represented Bangladesh Sangbad Sangstha at the National Parliament in Dhaka: covered committee sessions, drafted press releases and analysed policy debates.',
  },
  {
    group: 'Education',
    period: 'Expected Apr 2028',
    role: 'B.Sc. in Civil Engineering (candidate)',
    organisation: 'Daffodil International University',
    detail: 'Engineering coursework alongside active client and venture work.',
  },
];
