export type ProjectCategory = 'client' | 'platform' | 'prototype';
export type ProjectStatus = 'Live' | 'Prototype' | 'Hackathon build';

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  slug: string;
  title: string;
  /** Short descriptor of the engagement type. */
  kind: string;
  status: ProjectStatus;
  categories: ProjectCategory[];
  summary: string;
  /** Architecture notes, one decision per line. */
  architecture: string[];
  stack: string[];
  links: ProjectLink[];
}

export interface CapabilityGroup {
  title: string;
  items: string[];
}

export interface TimelineEntry {
  group: 'Roles' | 'Organizations' | 'Education';
  period: string;
  location?: string;
  role: string;
  organisation: string;
  detail: string;
  highlights?: string[];
}

export interface FilterOption {
  id: 'all' | ProjectCategory;
  label: string;
}
