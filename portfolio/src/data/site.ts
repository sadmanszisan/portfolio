import type { CapabilityGroup, FilterOption, TimelineEntry } from './types';

export const site = {
  name: 'Sadman Sakib Zisan',
  role: 'Full-stack web architect',
  title: 'Sadman Sakib Zisan | Full-stack web architect',
  description:
    'Full-stack web architect building Astro, TypeScript and edge-deployed systems for healthcare, clinics and venture teams. Founder & CEO of Axion Healthcare Technologies.',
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
    items: ['Astro', 'TypeScript', 'Tailwind CSS', 'Turso (libSQL)', 'PostgreSQL', 'Vercel', 'Cloudflare'],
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
      'Team and programme leadership',
      'Engineering-trained systems thinking',
    ],
  },
];

export const timeline: TimelineEntry[] = [
  {
    period: 'Oct 2026 to present',
    role: 'Founder and CEO',
    organisation: 'Axion Healthcare Technologies',
    detail: 'Builds websites and the surrounding technology stack for healthcare organisations.',
  },
  {
    period: 'Ongoing',
    role: 'Executive Director',
    organisation: 'SkillForge Arena',
    detail: 'Leads the organisation and its volunteer team, including the SkillForge National Debate Championship.',
  },
  {
    period: 'Ongoing',
    role: 'Founder',
    organisation: 'Capital de Venture',
    detail: 'Venture capital firm with its own web presence, fund governance and limited-partner agreements.',
  },
  {
    period: 'Expected Apr 2028',
    role: 'B.Sc. in Civil Engineering (candidate)',
    organisation: 'Daffodil International University',
    detail: 'Engineering coursework alongside active client and venture work.',
  },
];
