export const MEDIA_CATEGORIES = [
  "Senior Leaders",
  "Rallies",
  "Community Work",
  "Media",
  "Events",
] as const;

export type MediaCategory = (typeof MEDIA_CATEGORIES)[number];

export type MediaKind = "gallery" | "highlight" | "both";

export interface MediaItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  storagePath?: string;
  category: MediaCategory;
  kind: MediaKind;
  date: string;
  location: string;
  featured: boolean;
  createdAt: number;
  updatedAt?: number;
}

export interface EventItem {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  category: string;
  status: "upcoming" | "completed";
  imageUrl?: string;
  createdAt: number;
}

export interface PressItem {
  id: string;
  title: string;
  outlet: string;
  summary: string;
  date: string;
  type: "News" | "Interview" | "Speech" | "Press Release";
  url?: string;
  imageUrl?: string;
  createdAt: number;
}

export interface InitiativeItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  impactMetric: string;
  status: "Ongoing" | "Completed" | "Planned";
  imageUrl?: string;
  createdAt: number;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: number;
}

export interface TimelineEntry {
  year: string;
  role: string;
  description: string;
}

export interface ImpactStat {
  label: string;
  value: number;
  suffix: string;
}

export interface SiteProfile {
  name: string;
  title: string;
  party: string;
  constituency: string;
  tagline: string;
  shortBio: string;
  fullBio: string;
  quote: string;
  heroImageUrl: string;
  email: string;
  phone: string;
  whatsapp: string;
  officeAddress: string;
  officeHours: string;
  mapEmbedUrl: string;
  social: {
    twitter: string;
    facebook: string;
    instagram: string;
    youtube: string;
  };
  stats: ImpactStat[];
  timeline: TimelineEntry[];
}
