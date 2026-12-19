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
  /** Renders a "live URL pending" slot. Remove once `links` has the live address. */
  urlPending?: boolean;
}

export interface UpcomingSlot {
  slot: string;
  title: string;
  summary: string;
  notes: string[];
}

export interface CapabilityGroup {
  title: string;
  items: string[];
}

export interface TimelineEntry {
  period: string;
  role: string;
  organisation: string;
  detail: string;
}

export interface FilterOption {
  id: 'all' | ProjectCategory;
  label: string;
}
