import type { Metadata } from "next";
import { ExperienceTimeline } from "@/components/shared/ExperienceTimeline";
import { PageIntro } from "@/components/shared/PageIntro";
import { experience } from "@/data/experience";

export const metadata: Metadata = {
  title: "Experience",
  description: "Professional experience of Shreyash Jaiswal.",
};

export default function ExperiencePage() {
  return (
    <>
      <PageIntro label="Experience" title="Where I’ve worked" />
      <section className="wrap pb-28">
        {/* ✏️ Edit entries in src/data/experience.ts */}
        <ExperienceTimeline entries={experience} />
      </section>
    </>
  );
}
