export type Lang = 'ru' | 'en' | 'kz';
export type DeckMode = 'defense' | 'automation' | 'offense';

export interface LocalizedText {
  ru: string;
  en: string;
  kz: string;
}

export interface LocalizedList {
  ru: string[];
  en: string[];
  kz: string[];
}

export interface MetricItem {
  value: string;
  label: LocalizedText;
  hint?: LocalizedText;
}

export interface PipelineLayer {
  id: string;
  code: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  tags: string[];
  status: string;
}

export interface DeckModeData {
  id: DeckMode;
  label: LocalizedText;
  shortLabel: string;
  badge: LocalizedText;
  description: LocalizedText;
  metrics: { label: string; value: string }[];
  layers: PipelineLayer[];
  terminalLines: string[];
}

export interface RoleTimelineItem {
  title: LocalizedText;
  period: LocalizedText;
  bullets: LocalizedList;
}

export interface ExperienceItem {
  id: string;
  company: string;
  monogram: string;
  accent: DeckMode;
  current?: boolean;
  meta: LocalizedText;
  summary: LocalizedText;
  roles: RoleTimelineItem[];
  stack: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tag: LocalizedText;
  accent: DeckMode;
  summary: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  architecture: string[];
  metrics: { value: string; label: LocalizedText }[];
  stack: string[];
  link?: string;
  repo?: string;
  featured?: boolean;
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  accent: DeckMode;
  items: { name: string; level: number; note: string }[];
}

export interface CertificateItem {
  id: string;
  issuer: string;
  title: LocalizedText;
  type: LocalizedText;
  date: LocalizedText;
  credentialId: string;
  accent: DeckMode;
  details: LocalizedText;
  verifyUrl?: string;
  image?: string;
}

export interface SplTemplate {
  id: string;
  title: LocalizedText;
  category: 'DETECTION' | 'TUNING' | 'TRIAGE' | 'HUNTING';
  mitre: string;
  description: LocalizedText;
  query: string;
}

export interface SocialLinkItem {
  id: 'telegram' | 'linkedin' | 'github' | 'tryhackme' | 'email';
  label: string;
  handle: string;
  url: string;
}
