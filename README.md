# Shreyash Jaiswal — Portfolio

Next.js (App Router) · strict TypeScript · Tailwind CSS v4 · Motion · next/font (Bricolage Grotesque, Instrument Sans, IBM Plex Mono) · Simple Icons.

## Requirements
Node.js 20.9+ and an internet connection on first dev/build run (fonts are downloaded from Google Fonts by `next/font/google` and then self-hosted).

## Install & run
```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # TypeScript only
npm run build      # production build
npm start          # serve the production build
```

## Where to edit things
| What | File |
|---|---|
| Name, email, LinkedIn, GitHub, portrait path, intro text | `src/lib/site.ts` |
| Projects and case-study content | `src/data/projects.ts` |
| Skills / technology logos | `src/data/skills.ts` |
| Experience timeline | `src/data/experience.ts` |
| About page copy | `src/app/about/page.tsx` |
| Colours and font tokens | `src/app/globals.css` |
| Contact form behaviour | `src/components/contact/ContactForm.tsx` |

Look for `✏️` comments in the source: they mark every place with placeholder content.

## Adding screenshots and videos to a project
1. Copy images to `public/images/projects/<slug>/` (the slug is shown in `src/data/projects.ts`, e.g. `studio`).
2. Videos go in `public/videos/`.
3. In `src/data/projects.ts`, add the paths to that project:

```ts
define({
  slug: "studio",
  // …existing fields…
  hero: { src: "/images/projects/studio/hero.jpg", alt: "Studio homepage" },
  overview: "What the project is and who it is for.",
  technologies: ["react", "nextjs", "nodejs", "mongodb"],
  links: { live: "https://…", repo: "https://…" },
  features: ["Feature one", "Feature two"],
  implementation: ["How something was built"],
  challenges: [{ challenge: "…", solution: "…" }],
  contributions: ["What you did"],
  screenshots: [{ src: "/images/projects/studio/home.jpg", alt: "Home page", caption: "Optional" }],
  galleries: [{ title: "Dashboard", images: [{ src: "/images/projects/studio/d1.jpg", alt: "…" }] }],
  videos: [{ title: "Walkthrough", src: "/videos/studio.mp4", poster: "/images/projects/studio/poster.jpg" }],
}),
```
Any section left empty shows a labelled placeholder (with the suggested file path), so nothing is invented.

## Notes
- **Project names:** the "F", "F+B" suffixes from your list became the category (e.g. "Frontend + Backend"). "Bot Front" is titled "Bot"; rename any title in the data file (keep the `slug` stable for URLs).
- **Featured projects** on the homepage: set `featured: true` on any project.
- **Logos:** official Simple Icons are used. Simple Icons has no Zustand or MinimaJS logo, so they show a monogram until you add an SVG to `public/logos/` and set `src` in `src/data/skills.ts`.
- **Contact form** is UI-only: it opens the visitor's email app addressed to your email. Swap `handleSubmit` for a real backend/service if you want.
- **Colour contrast:** the muted grey `#77736E` on cream is ~4:1; it is used for labels and secondary text only.
- Set `siteConfig.url` before deploying so SEO/Open Graph metadata is correct.
