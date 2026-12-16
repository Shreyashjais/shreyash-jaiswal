import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { MediaFrame } from "@/components/shared/MediaFrame";
import { Reveal } from "@/components/shared/Reveal";
import { TechLogo } from "@/components/shared/TechLogo";
import { VideoBlock } from "@/components/shared/VideoBlock";
import { getAdjacentProjects } from "@/lib/projects";
import type { Media, Project } from "@/types";
import { BulletList, CaseStudySection, EmptyNote } from "./CaseStudySection";

const slot = (project: Project, file: string, label: string): Media => ({
  alt: `${project.title} ${label}`,
  hint: `/images/projects/${project.slug}/${file}`,
});

export function CaseStudy({ project }: { project: Project }) {
  const { prev, next } = getAdjacentProjects(project.slug);

  // Placeholders appear only until you add real media in src/data/projects.ts.
  const screenshots = project.screenshots.length
    ? project.screenshots
    : [slot(project, "screenshot-1.jpg", "full-width screenshot"), slot(project, "screenshot-2.jpg", "full-width screenshot")];
  const galleries = project.galleries.length
    ? project.galleries
    : [{ title: "Gallery", images: [slot(project, "gallery-1.jpg", "gallery image"), slot(project, "gallery-2.jpg", "gallery image"), slot(project, "gallery-3.jpg", "gallery image")] }];
  const videos = project.videos.length
    ? project.videos
    : [{ title: `${project.title} walkthrough`, hint: `/videos/${project.slug}.mp4` }];

  return (
    <article>
      {/* 1. Hero */}
      <header className="wrap pt-36 md:pt-44">
        <p className="label-mono mb-6">{project.category}</p>
        <h1 className="headline max-w-6xl text-[clamp(3rem,9.5vw,9rem)]">{project.title}</h1>
        <p className="mt-8 max-w-xl text-base text-ink/75">{project.summary}</p>
      </header>
      <div className="wrap mt-14">
        <MediaFrame media={project.hero} aspect="16 / 9" priority sizes="100vw" />
      </div>

      {/* 3. Project information and role */}
      <section className="wrap mt-14 md:mt-20">
        <dl className="grid grid-cols-2 gap-x-8 gap-y-8 border-t border-ink/15 pt-6 md:grid-cols-4">
          <div>
            <dt className="label-mono mb-2">Category</dt>
            <dd>{project.category}</dd>
          </div>
          <div>
            <dt className="label-mono mb-2">My role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt className="label-mono mb-2">Year</dt>
            <dd className={project.year ? "" : "text-stone"}>{project.year ?? "To be added"}</dd>
          </div>
          <div>
            <dt className="label-mono mb-2">Links</dt>
            <dd className="flex flex-col gap-1">
              {project.links.live ? (
                <Link href={project.links.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline-offset-4 hover:underline">
                  Live site <ArrowUpRight size={14} />
                </Link>
              ) : null}
              {project.links.repo ? (
                <Link href={project.links.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline-offset-4 hover:underline">
                  Source code <ArrowUpRight size={14} />
                </Link>
              ) : null}
              {!project.links.live && !project.links.repo ? <span className="text-stone">To be added</span> : null}
            </dd>
          </div>
        </dl>
      </section>

      {/* 2. Overview */}
      <div className="mt-14 md:mt-20">
        <CaseStudySection title="Overview">
          {project.overview ? (
            <p className="text-lg leading-relaxed">{project.overview}</p>
          ) : (
            <EmptyNote>Add a project description in <code className="font-mono">overview</code> in src/data/projects.ts.</EmptyNote>
          )}
        </CaseStudySection>
      </div>

      {/* 4. Technology stack */}
      <CaseStudySection title="Technology stack">
        {project.technologies.length ? (
          <ul className="flex flex-wrap gap-x-10 gap-y-6">
            {project.technologies.map((id) => (
              <li key={id}><TechLogo id={id} size={30} /></li>
            ))}
          </ul>
        ) : (
          <EmptyNote>Add logo ids to <code className="font-mono">technologies</code> in src/data/projects.ts.</EmptyNote>
        )}
      </CaseStudySection>

      {/* 5. Full-width screenshots */}
      <section className="wrap space-y-10 border-t border-ink/15 py-14 md:space-y-16 md:py-20" aria-label="Screenshots">
        {screenshots.map((shot, i) => (
          <figure key={shot.src ?? shot.hint ?? i}>
            <MediaFrame media={shot} aspect="16 / 9" sizes="100vw" />
            {shot.caption ? <figcaption className="mt-3 text-sm text-stone">{shot.caption}</figcaption> : null}
          </figure>
        ))}
      </section>

      {/* 6. Galleries */}
      {galleries.map((gallery, g) => (
        <section key={gallery.title ?? g} className="wrap border-t border-ink/15 py-14 md:py-20" aria-label={gallery.title ?? "Gallery"}>
          {gallery.title ? <h2 className="headline mb-8 text-[clamp(1.75rem,3.2vw,2.75rem)]">{gallery.title}</h2> : null}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-6">
            {gallery.images.map((img, i) => (
              <Reveal key={img.src ?? img.hint ?? i} delay={(i % 3) * 0.08}>
                <MediaFrame media={img} aspect="4 / 3" sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" />
              </Reveal>
            ))}
          </div>
        </section>
      ))}

      {/* 7. Video */}
      <section className="wrap space-y-10 border-t border-ink/15 py-14 md:py-20" aria-label="Videos">
        {videos.map((video) => (
          <Reveal key={video.src ?? video.hint ?? video.title}>
            <VideoBlock video={video} />
          </Reveal>
        ))}
      </section>

      {/* 8. Key features */}
      <CaseStudySection title="Key features">
        {project.features.length ? <BulletList items={project.features} /> : <EmptyNote>Add items to <code className="font-mono">features</code>.</EmptyNote>}
      </CaseStudySection>

      {/* 9. Technical implementation */}
      <CaseStudySection title="Technical implementation">
        {project.implementation.length ? <BulletList items={project.implementation} /> : <EmptyNote>Add items to <code className="font-mono">implementation</code>.</EmptyNote>}
      </CaseStudySection>

      {/* 10. Challenges and solutions */}
      <CaseStudySection title="Challenges and solutions">
        {project.challenges.length ? (
          <ul className="divide-y divide-ink/15 border-y border-ink/15">
            {project.challenges.map((c) => (
              <li key={c.challenge} className="grid gap-2 py-5 sm:grid-cols-2 sm:gap-8">
                <div>
                  <p className="label-mono mb-1">Challenge</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="label-mono mb-1">Solution</p>
                  <p>{c.solution}</p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyNote>Add entries to <code className="font-mono">challenges</code>.</EmptyNote>
        )}
      </CaseStudySection>

      {/* 11. My contributions */}
      <CaseStudySection title="My contributions">
        {project.contributions.length ? <BulletList items={project.contributions} /> : <EmptyNote>Add items to <code className="font-mono">contributions</code>.</EmptyNote>}
      </CaseStudySection>

      {/* 12. Previous / next */}
      <nav aria-label="Project navigation" className="border-t border-ink/15">
        <div className="wrap grid md:grid-cols-2">
          <Link href={`/projects/${prev.slug}`} className="group border-b border-ink/15 py-10 md:border-b-0 md:border-r md:pr-8">
            <p className="label-mono mb-3 inline-flex items-center gap-2"><ArrowLeft size={14} /> Previous</p>
            <p className="headline text-[clamp(1.75rem,4vw,3.5rem)] transition-colors group-hover:text-vermilion">{prev.title}</p>
          </Link>
          <Link href={`/projects/${next.slug}`} className="group py-10 md:pl-8 md:text-right">
            <p className="label-mono mb-3 inline-flex items-center gap-2">Next <ArrowRight size={14} /></p>
            <p className="headline text-[clamp(1.75rem,4vw,3.5rem)] transition-colors group-hover:text-vermilion">{next.title}</p>
          </Link>
        </div>
      </nav>
    </article>
  );
}
