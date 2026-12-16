import type { Project } from "@/types";

/**
 * ✏️ PROJECT DATA — the single place to edit every project and case study.
 *
 * How to fill a project in:
 *  1. Put images in  public/images/projects/<slug>/   and videos in  public/videos/
 *  2. Set `src` on the matching media slot (e.g. hero: { src: "/images/projects/studio/hero.jpg", alt: "…" }).
 *  3. Fill `overview`, `features`, `implementation`, `challenges`, `contributions`, `technologies`, `links`.
 *
 * Anything left empty shows a clearly-marked placeholder on the case-study page.
 * Only facts you supplied are pre-filled (name, category, and the integrations you listed).
 */

type ProjectInput = Pick<Project, "slug" | "title" | "category" | "tags" | "summary" | "role"> &
  Partial<Omit<Project, "slug" | "title" | "category" | "tags" | "summary" | "role">>;

const mediaPath = (slug: string, file: string) => `/images/projects/${slug}/${file}`;

const define = (p: ProjectInput): Project => ({
  technologies: [],
  links: {},
  features: [],
  implementation: [],
  challenges: [],
  contributions: [],
  screenshots: [],
  galleries: [],
  videos: [],
  hero: { alt: `${p.title} preview`, hint: mediaPath(p.slug, "hero.jpg") },
  ...p,
});

export const projects: Project[] = [
  define({
    slug: "bot",
    title: "Bot",
    category: "Frontend",
    tags: ["Frontend"],
    summary: "Frontend development for the Bot project.",
    role: "Frontend development",
  }),
  define({
    slug: "studio",
    title: "Studio",
    category: "Frontend + Backend",
    tags: ["Frontend", "Backend"],
    summary: "A full-stack build covering both the interface and the backend.",
    role: "Frontend and backend development",
    featured: true,
  }),
  define({
    slug: "store",
    title: "Store",
    category: "Frontend",
    tags: ["Frontend"],
    summary: "Frontend development for the Store project.",
    role: "Frontend development",
  }),
  define({
    slug: "skills",
    title: "Skills",
    category: "Frontend",
    tags: ["Frontend"],
    summary: "Frontend development for the Skills project.",
    role: "Frontend development",
  }),
  define({
    slug: "skills-dashboard",
    title: "Skills Dashboard",
    category: "Frontend",
    tags: ["Frontend", "Dashboard"],
    summary: "Frontend development for the Skills dashboard.",
    role: "Frontend development",
  }),
  define({
    slug: "khan-sir-portfolio",
    title: "Khan Sir Portfolio",
    category: "Full website",
    tags: ["Website"],
    summary: "A complete portfolio website.",
    role: "Website development",
  }),
  define({
    slug: "evaluator",
    title: "Evaluator",
    category: "Frontend",
    tags: ["Frontend"],
    summary: "Frontend development for the Evaluator project.",
    role: "Frontend development",
  }),
  define({
    slug: "rekha-dental-clinic",
    title: "Rekha Dental Clinic",
    category: "Frontend + Sanity CMS",
    tags: ["Frontend", "Sanity CMS", "Blog"],
    summary: "Clinic website with a blog powered by a Sanity CMS integration.",
    role: "Frontend development and Sanity CMS blog integration",
    technologies: ["sanity"],
  }),
  define({
    slug: "cosmogenix",
    title: "Cosmogenix",
    category: "Frontend + Shopify",
    tags: ["Frontend", "Shopify"],
    summary: "Frontend development with a Shopify integration.",
    role: "Frontend development and Shopify integration",
    technologies: ["shopify"],
    featured: true,
  }),
  define({
    slug: "only-cars",
    title: "Only Cars",
    category: "Frontend",
    tags: ["Frontend"],
    summary: "Frontend development for the Only Cars project.",
    role: "Frontend development",
  }),
  define({
    slug: "lakework-charters",
    title: "Lakework Charters",
    category: "Frontend + Backend + Dashboard",
    tags: ["Frontend", "Backend", "Dashboard"],
    summary: "A full-stack build with a frontend, backend and dashboard.",
    role: "Frontend, backend and dashboard development",
    featured: true,
  }),
  define({
    slug: "shubhankar-mishra-portfolio",
    title: "Shubhankar Mishra Portfolio",
    category: "Website",
    tags: ["Website"],
    summary: "A personal portfolio website.",
    role: "Website development",
  }),
  define({
    slug: "pirafy",
    title: "Pirafy",
    category: "Frontend",
    tags: ["Frontend", "Website"],
    summary: "Frontend development for the Pirafy website.",
    role: "Frontend development",
  }),
  define({
    slug: "triponation",
    title: "Triponation",
    category: "Frontend + Backend + Admin Dashboard",
    tags: ["Frontend", "Backend", "Admin dashboard"],
    summary: "A full-stack build with a frontend, backend and admin dashboard.",
    role: "Frontend, backend and admin dashboard development",
    featured: true,
  }),
  define({
    slug: "deorai",
    title: "Deorai",
    category: "Frontend",
    tags: ["Frontend"],
    summary: "Frontend development for the Deorai project.",
    role: "Frontend development",
  }),
];
