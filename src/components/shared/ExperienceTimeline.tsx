"use client"
import { TechLogo } from "@/components/shared/TechLogo";
import { Reveal } from "@/components/shared/Reveal";
import type { ExperienceEntry } from "@/types";
import { useState } from "react";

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
    <ul className="flex flex-wrap items-center justify-start gap-x-7 gap-y-5">
      {technologies.map((id) => (
        <li
          key={id}
          className="flex items-center justify-center"
        >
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
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className={`group border border-ink/10 bg-white/40 transition-colors duration-300 hover:border-ink/25 ${
        isOpen ? "bg-white/70" : ""
      }`}
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="flex w-full cursor-pointer items-center gap-4 p-5 text-left sm:p-6"
      >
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
        <span
          className={`flex size-9 shrink-0 items-center justify-center rounded-full border text-xl text-ink/70 transition-all duration-300 ease-in-out ${
            isOpen
              ? "rotate-45 border-vermilion text-vermilion"
              : "rotate-0 border-ink/15"
          }`}
        >
          +
        </span>
      </button>
      <div
        className={`grid transition-[grid-template-rows] duration-500 ease-in-out motion-reduce:transition-none ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div
            className={`border-t border-ink/10 px-5 pb-6 pt-5 transition-all duration-500 ease-in-out motion-reduce:transition-none sm:px-6 ${
              isOpen
                ? "translate-y-0 opacity-100"
                : "-translate-y-2 opacity-0"
            }`}
          >
            <p className="max-w-3xl text-sm leading-7 text-ink/75">
              {project.description}
            </p>
            {project.responsibilities?.length > 0 && (
              <div className="mt-6">
                <Detail
                  title="MY INVOLVEMENT"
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
        </div>
      </div>
    </div>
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
          <span className="absolute -left-1.25 top-3 size-2.25 rounded-full border-2 border-vermilion bg-[#FFF9F2]" />

          <Reveal>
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
