import { ExperienceTimeline } from "@/components/shared/ExperienceTimeline";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { experience } from "@/data/experience";

export function ExperiencePreview() {
  return (
    <section className="wrap pb-24 md:pb-32" aria-labelledby="experience-preview">
      <div id="experience-preview" className="mb-10">
        <SectionHeader title="Experience" linkHref="/experience" linkLabel="Full timeline" />
      </div>
      <ExperienceTimeline entries={experience.slice(0, 2)} compact />
    </section>
  );
}
