import type { Project, UpcomingSlot } from './types';

/**
 * Case-study index. Order here is display order.
 * To add a live URL, push to `links` and remove `urlPending`.
 */
export const projects: Project[] = [
  {
    slug: 'osmani-dental-aid',
    title: 'Osmani Dental Aid',
    kind: 'Paid client production build',
    status: 'Live',
    categories: ['client'],
    summary:
      'Production website for Prof. Dr. Shibbir Ahmed Osmani, delivered as a paid engagement from structure to deployment.',
    architecture: [
      'Static-first Astro pages keep client JavaScript to the interactions that need it.',
      'Turso (libSQL) holds structured content so updates do not require a rebuild of the codebase.',
      'Served from Cloudflare\u2019s edge network for fast first loads.',
      'Gallery organised into event sections such as the Australian Awards Short Course and EDAN Shenzhen.',
    ],
    stack: ['Astro', 'TypeScript', 'Tailwind CSS', 'Turso', 'Cloudflare'],
    links: [{ label: 'osmanidentalaid.com', href: 'https://osmanidentalaid.com' }],
  },
  {
    slug: 'axion-healthcare-technologies',
    title: 'Axion Healthcare Technologies',
    kind: 'Company platform',
    status: 'Live',
    categories: ['platform'],
    summary: 'The official platform and healthcare-systems presence for the company I founded.',
    architecture: [
      'Astro site with typed content, a founder page and a founding-story section.',
      'Tailwind design tokens keep the interface consistent as pages are added.',
      'Deployed on Vercel with preview builds for every change.',
    ],
    stack: ['Astro', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    links: [{ label: 'axion-opal.vercel.app', href: 'https://axion-opal.vercel.app' }],
  },
  {
    slug: 'apex-dental',
    title: 'Apex Dental',
    kind: 'Clinic outreach prototype',
    status: 'Prototype',
    categories: ['prototype'],
    summary:
      'A dental clinic website built as a reusable base, then tailored per clinic for outreach conversations.',
    architecture: [
      'One codebase themed per clinic: name, imagery and service copy change, structure stays.',
      'Dual deployment on Vercel and a Cloudflare Worker to compare delivery on both edges.',
      'Appointment and contact sections designed for a clinic receptionist, not a developer.',
    ],
    stack: ['Astro', 'TypeScript', 'Tailwind CSS', 'Vercel', 'Cloudflare Workers'],
    links: [
      { label: 'Vercel deployment', href: 'https://apexdental-nu.vercel.app' },
      { label: 'Cloudflare deployment', href: 'https://apexdental.sadmansakibzisan.workers.dev' },
    ],
  },
  {
    slug: 'capital-de-venture',
    title: 'Capital de Venture',
    kind: 'Venture firm web presence',
    status: 'Live',
    categories: ['platform'],
    summary: 'The public web presence for the venture capital firm I founded.',
    architecture: [
      'Editorial layout that puts the firm\u2019s thesis and structure ahead of marketing language.',
      'Deployed on Vercel, ready for a back-end build-out as the fund grows.',
    ],
    stack: ['TypeScript', 'Vercel'],
    links: [{ label: 'capitaldeventure-three.vercel.app', href: 'https://capitaldeventure-three.vercel.app' }],
  },
  {
    slug: 'gangchil',
    title: 'Gangchil Website',
    kind: 'Client build',
    status: 'Live',
    categories: ['client'],
    summary: 'Website built for the Gangchil client, including a working enquiry flow.',
    architecture: [
      'Contact Us form validates in the browser and posts to a hosted form endpoint, so there is no server to maintain.',
      'Endpoint address lives in an environment variable and swaps per environment without a code change.',
      'Fields have labelled errors and a honeypot for spam, and a failed send keeps the visitor\u2019s message in the form.',
    ],
    stack: ['Astro', 'TypeScript', 'Tailwind CSS'],
    links: [],
    urlPending: true,
  },
  {
    slug: 'axion-referral-network',
    title: 'Axion Referral & Architecture Network',
    kind: 'Digital health platform',
    status: 'Hackathon build',
    categories: ['platform'],
    summary:
      'One platform for patient referrals, emergency transport, equipment and staffing visibility, and healthcare job placement. Built for the E-Health Hackathon & Symposium.',
    architecture: [
      'Four connected modules: referrals, emergency transport, equipment and staffing visibility, and job placement.',
      'Converted a static HTML prototype into a typed Astro application with working login.',
      'Shared data model across modules so a referral, a vehicle and a vacancy can reference the same facility.',
    ],
    stack: ['Astro', 'TypeScript', 'Tailwind CSS'],
    links: [],
  },
];

/** Future Builds Archive: two reserved slots using the same layout grammar. */
export const upcoming: UpcomingSlot[] = [
  {
    slot: 'Slot A',
    title: 'Next build',
    summary: 'Reserved for the next full-stack engagement.',
    notes: [
      'Scope, stack and architecture notes are published here at launch.',
      'Follows the same case-study format as the builds above.',
    ],
  },
  {
    slot: 'Slot B',
    title: 'Following build',
    summary: 'Reserved for the engagement after that.',
    notes: [
      'Scope, stack and architecture notes are published here at launch.',
      'Follows the same case-study format as the builds above.',
    ],
  },
];
