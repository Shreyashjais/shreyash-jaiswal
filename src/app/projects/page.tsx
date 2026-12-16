import type { Metadata } from "next";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { PageIntro } from "@/components/shared/PageIntro";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected frontend, full-stack and website projects by Shreyash Jaiswal.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageIntro label={`${projects.length} projects`} title="Selected work">
        <p>Websites, dashboards and full-stack products. Open any project for its case study.</p>
      </PageIntro>
      <section className="wrap pb-28" aria-label="Projects">
        <ProjectGrid projects={projects} />
      </section>
    </>
  );
}
