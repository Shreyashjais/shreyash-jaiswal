import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MediaFrame } from "@/components/shared/MediaFrame";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  aspect: string;
  className?: string;
  priority?: boolean;
}

export function ProjectCard({ project, aspect, className = "", priority }: ProjectCardProps) {
  return (
    <article className={className}>
      <Link href={`/projects/${project.slug}`} className="group block" aria-label={`${project.title} — view case study`}>
        <MediaFrame
          media={project.hero}
          aspect={aspect}
          zoom
          priority={priority}
          sizes="(min-width: 768px) 55vw, 100vw"
        />
        <div className="mt-5 flex items-start justify-between gap-4">
          <h3 className="headline text-[clamp(1.6rem,2.6vw,2.4rem)] transition-colors duration-300 group-hover:text-vermilion">
            {project.title}
          </h3>
          <span className="label-mono mt-2 shrink-0 text-right">{project.category}</span>
        </div>
        <p className="mt-2 max-w-md text-sm text-ink/70">{project.summary}</p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <ul className="flex flex-wrap gap-2" aria-label="Tags">
            {project.tags.map((tag) => (
              <li key={tag} className="border border-ink/20 px-2 py-0.5 font-mono text-[0.68rem] text-ink/70">
                {tag}
              </li>
            ))}
          </ul>
          <span className="inline-flex items-center gap-1 text-sm">
            <span className="underline-offset-4 group-hover:underline">View case study</span>
            <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </Link>
    </article>
  );
}
