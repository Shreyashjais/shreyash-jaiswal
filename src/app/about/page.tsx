import type { Metadata } from "next";
import Link from "next/link";
import { MediaFrame } from "@/components/shared/MediaFrame";
import { PageIntro } from "@/components/shared/PageIntro";
import { Reveal } from "@/components/shared/Reveal";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Shreyash Jaiswal, a full-stack developer with a strong focus on premium UI implementation.",
};

const sections = [
  {
    title: "How I approach software",
    body: "I like building a product end to end: the interface people see, the backend that powers it and the integrations that connect it to everything else. I care about clean structure, readable code and decisions that make a project easier to extend later.",
  },
  {
    title: "Premium UI implementation",
    body: "My strongest interest is the interface. Most of the websites I have built were designed and implemented by me without Figma designs, so I handle layout, typography, spacing, responsive behaviour and interaction directly in code. I am a developer with a good eye for visual detail.",
  },
  {
    title: "Full-stack capabilities",
    body: "On the frontend I work with React, Next.js, Tailwind CSS and Zustand. On the backend I work with Nodejs, Minimajs and Expressjs, with MongoDB and Redis for data. I have also integrated platforms such as Shopify and Sanity CMS, and built admin dashboards.",
  },
  {
    title: "Working philosophy",
    body: "Keep it simple, make it consistent, and finish the details. I would rather ship something restrained and well made than something loud and unfinished.",
  },
] as const;

const strengths = [
  "Responsive, pixel-perfect interface development",
  "Frontend architecture with React and Next.js",
  "Backend development and REST API design",
  "Database design and management with MongoDB",
  "Admin dashboards and management systems",
  "Third-party API and CMS integrations",
  "Performance optimization, debugging, and clean code",
] as const;

export default function AboutPage() {
  return (
    <>
      <PageIntro
        label="About"
        title="Developer first. Obsessed with the interface."
      >
        <p>{siteConfig.intro}</p>
      </PageIntro>

      <section className="wrap grid gap-12 pb-24 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <MediaFrame
            media={{
              src: siteConfig.aboutPhoto,
              alt: `Photograph of ${siteConfig.name}`,
              hint: "/images/profile/about.jpg",
            }}
            aspect="4 / 5"
            sizes="(min-width: 768px) 40vw, 100vw"
          />
        </div>
        <div className="md:col-span-6 md:col-start-7">
          {sections.map((s) => (
            <Reveal
              key={s.title}
              className="border-t border-ink/15 py-8 first:border-t-0 first:pt-0"
            >
              <h2 className="headline mb-4 text-[clamp(1.5rem,2.6vw,2.25rem)]">
                {s.title}
              </h2>
              <p className="text-base text-ink/80">{s.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-ink/15">
        <div className="wrap grid gap-8 py-20 md:grid-cols-12">
          <h2 className="headline text-[clamp(1.75rem,3.2vw,2.75rem)] md:col-span-4">
            Technical strengths
          </h2>
          <ul className="divide-y divide-ink/15 border-y border-ink/15 md:col-span-7 md:col-start-6">
            {strengths.map((s) => (
              <li key={s} className="py-4 text-base">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap pb-28">
        <Link
          href="/projects"
          className="headline text-[clamp(2rem,6vw,5rem)] underline decoration-vermilion decoration-4 underline-offset-8 transition-colors hover:text-vermilion"
        >
          See the work
        </Link>
      </section>
    </>
  );
}
