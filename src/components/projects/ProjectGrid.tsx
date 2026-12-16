import { Reveal } from "@/components/shared/Reveal";
import type { Project } from "@/types";
import { ProjectCard } from "./ProjectCard";

/** Repeating editorial rhythm: varied widths, aspect ratios and vertical offsets. */
const layout = [
  { span: "md:col-span-7", aspect: "4 / 3", offset: "" },
  { span: "md:col-span-5", aspect: "4 / 5", offset: "md:mt-32" },
  { span: "md:col-span-5", aspect: "4 / 5", offset: "" },
  { span: "md:col-span-7", aspect: "4 / 3", offset: "md:mt-24" },
  { span: "md:col-span-12", aspect: "21 / 9", offset: "" },
  { span: "md:col-span-6", aspect: "1 / 1", offset: "" },
  { span: "md:col-span-6", aspect: "1 / 1", offset: "md:mt-24" },
] as const;

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-12 md:gap-y-20">
      {projects.map((project, i) => {
        const slot = layout[i % layout.length]!;
        return (
          <Reveal key={project.slug} className={`${slot.span} ${slot.offset}`}>
            <ProjectCard project={project} aspect={slot.aspect} priority={i === 0} />
          </Reveal>
        );
      })}
    </div>
  );
}
