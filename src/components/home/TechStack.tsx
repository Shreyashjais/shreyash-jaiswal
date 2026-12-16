import { Reveal } from "@/components/shared/Reveal";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { TechLogo } from "@/components/shared/TechLogo";
import { skillGroups } from "@/data/skills";

/** Editorial technology showcase: ruled rows, group name left, logos right. No cards. */
export function TechStack() {
  return (
    <section className="wrap py-24 md:py-32" aria-labelledby="tech-stack">
      <div id="tech-stack" className="mb-10">
        <SectionHeader title="Technology" />
      </div>
      <div>
        {skillGroups.map((group) => (
          <Reveal key={group.title} className="grid gap-5 border-t border-ink/15 py-8 first:border-t-0 md:grid-cols-12 md:gap-8">
            <h3 className="label-mono md:col-span-3 md:pt-1">{group.title}</h3>
            <ul className="flex flex-wrap gap-x-10 gap-y-6 md:col-span-9">
              {group.items.map((id) => (
                <li key={id}><TechLogo id={id} size={30} /></li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
