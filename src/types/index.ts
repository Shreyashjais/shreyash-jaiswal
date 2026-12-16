
export interface Media {
  src?: string;
  alt: string;
  hint?: string;
  caption?: string;
}

export interface VideoMedia {
  title: string;
  src?: string;
  poster?: string;
  hint?: string;
  caption?: string;
}


export type LogoId =
  // Frontend
  | "html"
  | "css"
  | "javascript"
  | "typescript"
  | "react"
  | "nextjs"
  | "zustand"
  | "tailwind"
  | "react-charts"

  // Backend
  | "nodejs"
  | "express"
  | "minimajs"
  | "rest-api"
  | "jwt"

  // Database & Caching
  | "mongodb"
  | "redis"
  | "mongodb-atlas"

  // Version Control & Tools
  | "git"
  | "github"
  | "bitbucket"
  | "cloudinary"

  // CMS & E-commerce
  | "shopify"
  | "sanity"

  // Other
  | "youtube-api";


export interface Challenge {
  challenge: string;
  solution: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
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


export interface ExperienceProject {
  name: string;
  description: string;
  responsibilities: string[];
  technologies: LogoId[];
}

export interface ExperienceEntry {
  company: string;
  title: string;
  period: string;
  responsibilities: string[];
  technologies: LogoId[];
  contributions: string[];
  projects?: ExperienceProject[];
}
