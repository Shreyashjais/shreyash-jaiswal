import { projects } from "@/data/projects";
import type { Project } from "@/types";

export const getProject = (slug: string): Project | undefined =>
  projects.find((p) => p.slug === slug);

export const getFeaturedProjects = (): Project[] => projects.filter((p) => p.featured);

/** Wraps around, so the last project links to the first. */
export function getAdjacentProjects(slug: string): { prev: Project; next: Project } {
  const index = projects.findIndex((p) => p.slug === slug);
  const total = projects.length;
  // Non-null: callers only pass slugs that exist (validated in the page).
  return {
    prev: projects[(index - 1 + total) % total]!,
    next: projects[(index + 1) % total]!,
  };
}
