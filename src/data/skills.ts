import {
  siBitbucket, siCloudinary, siCss, siExpress, siGit, siGithub, siHtml5, siJavascript,
  siMongodb, siNextdotjs, siNodedotjs, siReact, siRedis, siSanity,
  siShopify, siTailwindcss, siTypescript, type SimpleIcon,
} from "simple-icons";
import type { LogoId, SkillGroup } from "@/types";

export interface LogoDefinition {
  name: string;
  /** Official brand icon from Simple Icons. */
  icon?: SimpleIcon;
  /**
   * Used when Simple Icons has no logo (Zustand, MinimaJS).
   * ✏️ Drop an SVG into /public/logos/ and set `src` (e.g. "/logos/zustand.svg") to replace the monogram.
   */
  src?: string;
  monogram?: string;
}


export const logos: Record<LogoId, LogoDefinition> = {
  // Frontend
  html: { name: "HTML", icon: siHtml5 },
  css: { name: "CSS", icon: siCss },
  javascript: { name: "JavaScript", icon: siJavascript },
  typescript: { name: "TypeScript", icon: siTypescript },
  react: { name: "React.js", icon: siReact },
  nextjs: { name: "Next.js", icon: siNextdotjs },
  zustand: { name: "Zustand", monogram: "Zu" },
  tailwind: { name: "Tailwind CSS", icon: siTailwindcss },
  "react-charts": { name: "React Charts", monogram: "RC" },

  // Backend
  nodejs: { name: "Node.js", icon: siNodedotjs },
  express: { name: "Express.js", icon: siExpress },
  minimajs: { name: "MinimaJS", monogram: "Mi" },
  "rest-api": { name: "REST APIs", monogram: "API" },
  jwt: { name: "JWT", monogram: "JWT" },

  // Database & Caching
  mongodb: { name: "MongoDB", icon: siMongodb },
  redis: { name: "Redis", icon: siRedis },
  "mongodb-atlas": { name: "MongoDB Atlas", icon: siMongodb },

  // Version Control & Tools
  git: { name: "Git", icon: siGit },
  github: { name: "GitHub", icon: siGithub },
  bitbucket: { name: "Bitbucket", icon: siBitbucket },
  cloudinary: { name: "Cloudinary", icon: siCloudinary },

  // CMS & E-commerce
  shopify: { name: "Shopify", icon: siShopify },
  sanity: { name: "Sanity", icon: siSanity },

  // Other
  "youtube-api": { name: "YouTube API", monogram: "YT" },
};

export const skillGroups: SkillGroup[] = [
  { title: "Frontend", items: ["html", "css", "javascript", "react", "nextjs", "zustand", "tailwind"] },
  { title: "Backend", items: ["nodejs", "express", "minimajs"] },
  { title: "Database & tools", items: ["mongodb", "redis", "git", "github", "bitbucket"] },
  { title: "Platforms", items: ["shopify"] },
];

/** Logos shown in the homepage hero. */
export const heroLogos: LogoId[] = ["react", "nextjs", "tailwind", "nodejs", "mongodb", "redis", "shopify"];
