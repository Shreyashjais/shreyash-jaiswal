/** Media slot used by project data. Leave `src` undefined to show a placeholder. */
export interface Media {
  /** Path inside /public (e.g. "/images/projects/studio/hero.jpg") or an absolute URL. */
  src?: string;
  alt: string;
  /** Suggested file location, shown on the placeholder so you know where to drop the file. */
  hint?: string;
  caption?: string;
}

export interface VideoMedia {
  title: string;
  /** Path inside /public (e.g. "/videos/studio-walkthrough.mp4"). */
  src?: string;
  poster?: string;
  hint?: string;
  caption?: string;
}

export type LogoId =
  | "html" | "css" | "javascript" | "react" | "nextjs" | "zustand" | "tailwind"
  | "nodejs" | "express" | "minimajs"
  | "mongodb" | "redis" | "git" | "github" | "bitbucket"
  | "shopify" | "sanity";

export interface Challenge {
  challenge: string;
  solution: string;
}

export interface Project {
  slug: string;
  title: string;
  /** Category shown on cards and in the case study, e.g. "Frontend + Backend". */
  category: string;
  /** Short outlined tags shown on cards. */
  tags: string[];
  summary: string;
  role: string;
  year?: string;
  technologies: LogoId[];
  links: { live?: string; repo?: string };
  hero: Media;
  overview?: string;
  features: string[];
  implementation: string[];
  challenges: Challenge[];
  contributions: string[];
  /** Full-width screenshots. */
  screenshots: Media[];
  /** Image galleries (grid). */
  galleries: { title?: string; images: Media[] }[];
  videos: VideoMedia[];
  /** Shown in "Selected projects" on the homepage. */
  featured?: boolean;
}

export interface SkillGroup {
  title: string;
  items: LogoId[];
}

export interface ExperienceEntry {
  company: string;
  title: string;
  period: string;
  responsibilities: string[];
  technologies: LogoId[];
  contributions: string[];
}
