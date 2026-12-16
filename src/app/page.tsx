import { AboutPreview } from "@/components/home/AboutPreview";
import { ContactCta } from "@/components/home/ContactCta";
import { ExperiencePreview } from "@/components/home/ExperiencePreview";
import { Hero } from "@/components/home/Hero";
import { SelectedProjects } from "@/components/home/SelectedProjects";
import { TechStack } from "@/components/home/TechStack";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedProjects />
      <AboutPreview />
      <TechStack />
      <ExperiencePreview />
      <ContactCta />
    </>
  );
}
