
import { TechLogo } from "@/components/shared/TechLogo";
import { Reveal } from "@/components/shared/Reveal";
import type { ExperienceEntry } from "@/types";

interface ExperienceTimelineProps {
  entries: ExperienceEntry[];
  compact?: boolean;
}

function TechStack({
  technologies,
}: {
  technologies: ExperienceEntry["technologies"];
}) {
  if (!technologies?.length) return null;

  return (
    <ul className="flex flex-wrap items-center gap-x-6 gap-y-4">
      {technologies.map((id) => (
        <li key={id}>
          <TechLogo id={id} size={22} />
        </li>
      ))}
    </ul>
  );
}


function Detail({
  title,
  items,
  numbered = false,
}: {
  title: string;
  items: string[];
  numbered?: boolean;
}) {
  return (
    <div>
      <h4 className="label-mono mb-4 text-stone">{title}</h4>

      <ul className="space-y-3">
        {items.map((item, index) => (
          <li
            key={index}
            className="flex items-start gap-3 text-sm leading-7 text-ink/75"
          >
            <span className="w-6 shrink-0 pt-px text-right font-mono text-xs leading-7 text-vermilion">
              {numbered
                ? String(index + 1).padStart(2, "0")
                : "—"}
            </span>

            <span className="min-w-0 flex-1">
              {item}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: NonNullable<ExperienceEntry["projects"]>[number];
  index: number;
}) {
  return (
    <details className="group border border-ink/10 bg-white/40 transition-colors duration-300 open:bg-white/70 hover:border-ink/25">
      <summary className="flex cursor-pointer list-none items-center gap-4 p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
        <span className="font-mono text-xs text-vermilion">
          {String(index + 1).padStart(2, "0")}
        </span>

        <div className="min-w-0 flex-1">
          <h5 className="text-lg font-medium tracking-tight text-ink sm:text-xl">
            {project.name}
          </h5>
          <p className="mt-1 text-xs text-stone">
            {project.technologies.length} technologies
          </p>
        </div>

        <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-ink/15 text-xl text-ink/70 transition-all duration-300 group-open:rotate-45 group-open:border-vermilion group-open:text-vermilion">
          +
        </span>
      </summary>

      <div className="border-t border-ink/10 px-5 pb-6 pt-5 sm:px-6">
        <p className="max-w-3xl text-sm leading-7 text-ink/75">
          {project.description}
        </p>

        {project.responsibilities?.length > 0 && (
          <div className="mt-6">
            <Detail
              title="My involvement"
              items={project.responsibilities}
              numbered
            />
          </div>
        )}

        {project.technologies?.length > 0 && (
          <div className="mt-7 border-t border-ink/10 pt-5">
            <h6 className="label-mono mb-4 text-stone">
              TECHNOLOGY STACK
            </h6>
            <TechStack technologies={project.technologies} />
          </div>
        )}
      </div>
    </details>
  );
}

export function ExperienceTimeline({
  entries,
  compact = false,
}: ExperienceTimelineProps) {
  return (
    <ol className="relative border-l border-ink/15">
      {entries.map((entry, i) => (
        <li
          key={`${entry.company}-${i}`}
          className="relative pb-14 pl-6 last:pb-0 sm:pl-10"
        >
          {/* Timeline marker */}
          <span className="absolute -left-1.25 top-3 size-2.25 rounded-full border-2 border-vermilion bg-[#FFF9F2]" />

          <Reveal>
            {/* Experience header */}
            <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-start">
              <div>
                <p className="label-mono mb-3 text-vermilion">
                  EXPERIENCE / {String(i + 1).padStart(2, "0")}
                </p>

                <h3 className="headline text-[clamp(1.8rem,3.5vw,3rem)] leading-tight">
                  {entry.title}
                </h3>

                <p className="mt-2 text-base text-ink/65">
                  {entry.company}
                </p>
              </div>

              <div className="w-fit border border-ink/15 px-4 py-2">
                <span className="label-mono text-xs text-stone">
                  {entry.period}
                </span>
              </div>
            </div>

            {!compact && (
              <div className="mt-9 space-y-10">
                {/* Responsibilities and contributions */}
                <div className="grid gap-9 border-t border-ink/10 pt-7 md:grid-cols-2 md:gap-12">
                  <Detail
                    title="RESPONSIBILITIES"
                    items={entry.responsibilities}
                  />

                  <Detail
                    title="KEY CONTRIBUTIONS"
                    items={entry.contributions}
                    numbered
                  />
                </div>

                {/* Projects */}
                {entry.projects && entry.projects.length > 0 && (
                  <section>
                    <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-ink/10 pb-4">
                      <div>
                        <p className="label-mono mb-2 text-vermilion">
                          SELECTED WORK
                        </p>
                        <h4 className="headline text-2xl sm:text-3xl">
                          Projects & Products
                        </h4>
                      </div>

                      <span className="font-mono text-xs text-stone">
                        {String(entry.projects.length).padStart(2, "0")} PROJECTS
                      </span>
                    </div>

                    <div className="grid gap-3">
                      {entry.projects.map((project, projectIndex) => (
                        <ProjectCard
                          key={project.name}
                          project={project}
                          index={projectIndex}
                        />
                      ))}
                    </div>
                  </section>
                )}

                {/* Company-wide technologies */}
                <section className="border-t border-ink/10 pt-6">
                  <p className="label-mono mb-5 text-stone">
                    TECHNOLOGIES & TOOLS
                  </p>

                  <TechStack technologies={entry.technologies} />
                </section>
              </div>
            )}
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
