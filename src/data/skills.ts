import {
  siBitbucket, siCss, siExpress, siGit, siGithub, siHtml5, siJavascript,
  siMongodb, siNextdotjs, siNodedotjs, siReact, siRedis, siSanity,
  siShopify, siTailwindcss, type SimpleIcon,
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
  html: { name: "HTML", icon: siHtml5 },
  css: { name: "CSS", icon: siCss },
  javascript: { name: "JavaScript", icon: siJavascript },
  react: { name: "React.js", icon: siReact },
  nextjs: { name: "Next.js", icon: siNextdotjs },
  zustand: { name: "Zustand", monogram: "Zu" },
  tailwind: { name: "Tailwind CSS", icon: siTailwindcss },
  nodejs: { name: "Node.js", icon: siNodedotjs },
  express: { name: "Express.js", icon: siExpress },
  minimajs: { name: "MinimaJS", monogram: "Mi" },
  mongodb: { name: "MongoDB", icon: siMongodb },
  redis: { name: "Redis", icon: siRedis },
  git: { name: "Git", icon: siGit },
  github: { name: "GitHub", icon: siGithub },
  bitbucket: { name: "Bitbucket", icon: siBitbucket },
  shopify: { name: "Shopify", icon: siShopify },
  sanity: { name: "Sanity", icon: siSanity },
};

export const skillGroups: SkillGroup[] = [
  { title: "Frontend", items: ["html", "css", "javascript", "react", "nextjs", "zustand", "tailwind"] },
  { title: "Backend", items: ["nodejs", "express", "minimajs"] },
  { title: "Database & tools", items: ["mongodb", "redis", "git", "github", "bitbucket"] },
  { title: "Platforms", items: ["shopify"] },
];

/** Logos shown in the homepage hero. */
export const heroLogos: LogoId[] = ["react", "nextjs", "tailwind", "nodejs", "mongodb", "redis", "shopify"];
