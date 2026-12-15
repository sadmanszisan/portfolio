// All copy lives here, same pattern as the Axion site: edit content without touching components.

export interface Project {
  slug: string;
  title: string;
  kind: string;
  tagline: string;
  link?: { href: string; label: string };
  problem: string;
  solution: string;
  stack: string[];
  outcome: string;
}

export interface Capability {
  group: string;
  items: string[];
}

export interface TimelineItem {
  period: string;
  title: string;
  org: string;
  detail: string;
}

export const person = {
  name: 'Sadman Sakib Zisan',
  short: 'Sakib',
  location: 'Dhaka, Bangladesh',
  email: 'sadmansakibzisan@gmail.com',
  linkedin: 'https://linkedin.com/in/sadmanszisan',
  linkedinLabel: 'linkedin.com/in/sadmanszisan',
  domain: 'axion-opal.vercel.app',
};

export const hero = {
  eyebrow: 'Dhaka, Bangladesh',
  headline: 'Builder, Founder & Systems Operator at the Intersection of Healthcare Tech, Execution & Venture',
  summary:
    'I run Axion Healthcare Technologies, building fast, edge-deployed web and workflow systems for clinics, and lead SkillForge Arena and venture communities that turn ambition into accountable execution. I study Civil Engineering at Daffodil International University, with an eye on graduate study in finance and business.',
  focus: ['Healthcare web & workflows', 'Rapid prototyping', 'Talent & operations', 'Venture & finance research'],
};

export const projects: Project[] = [
  {
    slug: 'osmani-dental-aid',
    title: 'Osmani Dental Aid',
    kind: 'Healthcare web platform',
    tagline: 'Official site for a practice with 33+ years of clinical practice.',
    link: { href: 'https://osmanidentalaid.com', label: 'osmanidentalaid.com' },
    problem:
      'A practice led by Prof. Dr. Shibbir Ahmed Osmani, with 33+ years of clinical excellence and 30+ international recognitions, needed an online presence that matched that standing: clear services, credible credentials, and an easy path to an appointment.',
    solution:
      'Built the official platform in Astro, TypeScript and Tailwind CSS, prioritising load speed, clear clinical and service visibility, and straightforward patient inquiry and appointment access.',
    stack: ['Astro', 'TypeScript', 'Tailwind CSS'],
    outcome: 'Live as the practice’s official web platform at osmanidentalaid.com.',
  },
  {
    slug: 'apex-dental',
    title: 'Apex Dental',
    kind: 'Clinic platform prototype',
    tagline: 'A tailored dental clinic prototype, shipped fast on Cloudflare Workers.',
    link: { href: 'https://apexdental.sadmansakibzisan.workers.dev', label: 'apexdental.sadmansakibzisan.workers.dev' },
    problem:
      'Clinics rarely want to buy a concept they cannot click through. A working, branded prototype shortens the distance between an idea and a decision.',
    solution:
      'Built a custom dental clinic platform prototype with patient-facing workflows tailored to the practice, deployed on Cloudflare Workers.',
    stack: ['Cloudflare Workers', 'TypeScript', 'Tailwind CSS'],
    outcome: 'Deployed prototype that demonstrates tailored patient workflows and rapid turnaround from brief to live URL.',
  },
  {
    slug: 'axion-referral-network',
    title: 'Axion Referral & Architecture Network',
    kind: 'E-Health Hackathon & Symposium prototype',
    tagline: 'Digital health coordination across facilities, transport and workforce.',
    problem:
      'Patient referral depends on knowing which facility can take a case, how the patient gets there, and who is available, information that is usually fragmented.',
    solution:
      'Prototyped a coordination layer covering facility matching, transport workflow, workforce visibility and capacity intelligence. It runs on synthetic demonstration data and is framed explicitly as operational support, not clinical decision-making.',
    stack: ['Astro', 'TypeScript', 'Synthetic demo data'],
    outcome: 'A working prototype for the E-Health Hackathon & Symposium showing how referral, transport and capacity could be viewed in one place.',
  },
  {
    slug: 'skillforge-arena',
    title: 'SkillForge Arena',
    kind: 'Talent acceleration initiative',
    tagline: 'Practical skills, individual accountability, real execution.',
    problem:
      'Many learners collect courses but little proof of execution. Teams and events struggle with the same gap: tasks without owners.',
    solution:
      'Pairs practical skill tracks, such as Canva design, copywriting, research and forms, and structured operations, with individual accountability and event and competition execution. I serve as Executive Director.',
    stack: ['Program design', 'Operations', 'Event execution'],
    outcome: 'An execution-focused talent pipeline and competition format where output, not attendance, is what counts.',
  },
  {
    slug: 'venture-community',
    title: 'Global Venture Community & Capital de Venture',
    kind: 'Venture network & research',
    tagline: 'Founder, investor and operator network, plus early-stage finance research.',
    problem:
      'Early-stage founders and operators need credible peers and investors without the noise of open networks.',
    solution:
      'Founded Global Venture Community as an application- and invitation-only network of founders, investors and operators, alongside Capital de Venture for early-stage venture and finance research.',
    stack: ['Community design', 'Venture research', 'Finance'],
    outcome: 'A curated network and research practice that supports my path toward graduate study in finance and business.',
  },
];

export const capabilities: Capability[] = [
  { group: 'Technical stack', items: ['Astro', 'TypeScript', 'Tailwind CSS', 'Turso (libSQL)', 'GitHub', 'Vercel', 'Cloudflare Workers'] },
  { group: 'Product & systems execution', items: ['Rapid prototyping', 'Workflow design', 'Component architecture', 'Edge deployment', 'Performance & accessibility'] },
  { group: 'Healthcare conversion & workflows', items: ['Clinic websites', 'Appointment & inquiry flows', 'Credential showcases', 'Local search visibility', 'Referral & capacity coordination'] },
  { group: 'Leadership & operations', items: ['Founder & CEO', 'Program direction', 'Community building', 'Venture & finance research', 'Accountability systems'] },
];

export const timeline: TimelineItem[] = [
  { period: 'Present', title: 'Founder & CEO', org: 'Axion Healthcare Technologies', detail: 'Edge-native websites and workflow systems for clinics, from Osmani Dental Aid to hackathon-scale health coordination prototypes.' },
  { period: 'Present', title: 'Executive Director', org: 'SkillForge Arena', detail: 'Running skill tracks, accountability structures and competition execution.' },
  { period: 'Present', title: 'Founder / Lead', org: 'Capital de Venture & Global Venture Community', detail: 'Early-stage venture and finance research, and an invitation-only founder, investor and operator network.' },
  { period: 'Expected April 2028', title: 'B.Sc. in Civil Engineering', org: 'Daffodil International University', detail: 'Engineering discipline in structure, systems and constraint, applied to how I build products and teams.' },
  { period: 'Next', title: 'Graduate study & high-impact roles', org: 'Finance / business programs, remote & part-time work', detail: 'Preparing for graduate study in finance and business, including programs such as Stanford GSB, alongside remote and part-time roles.' },
];

export const inquiryTypes = [
  { value: 'healthcare-web', label: 'Healthcare / Clinic Web' },
  { value: 'prototype-mvp', label: 'Prototype / MVP' },
  { value: 'partnership-advisory', label: 'Partnership / Advisory' },
  { value: 'internship-role', label: 'Internship / Role' },
] as const;

export type InquiryType = (typeof inquiryTypes)[number]['value'];
