import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { getFeaturedProjects } from "@/lib/projects";

export function SelectedProjects() {
  return (
    <section className="wrap py-24 md:py-32" aria-labelledby="selected-projects">
      <div id="selected-projects" className="mb-14">
        <SectionHeader title="Selected projects" linkHref="/projects" linkLabel="All projects" />
      </div>
      <ProjectGrid projects={getFeaturedProjects()} />
    </section>
  );
}
