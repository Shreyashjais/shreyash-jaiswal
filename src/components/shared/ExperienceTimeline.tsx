import { TechLogo } from "@/components/shared/TechLogo";
import { Reveal } from "@/components/shared/Reveal";
import type { ExperienceEntry } from "@/types";

interface ExperienceTimelineProps {
  entries: ExperienceEntry[];
  /** Compact mode (homepage) shows only company, title and period. */
  compact?: boolean;
}

function Detail({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="label-mono mb-3">{title}</h4>
      {items.length ? (
        <ul className="list-disc space-y-2 pl-5 marker:text-vermilion">
          {items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      ) : (
        <p className="text-stone">To be added in src/data/experience.ts</p>
      )}
    </div>
  );
}

export function ExperienceTimeline({ entries, compact = false }: ExperienceTimelineProps) {
  return (
    <ol className="border-t border-ink/15">
      {entries.map((entry, i) => (
        <li key={`${entry.company}-${i}`} className="border-b border-ink/15">
          <Reveal className="grid gap-6 py-8 md:grid-cols-12 md:gap-8 md:py-10">
            <p className="label-mono md:col-span-3 md:pt-2">{entry.period}</p>
            <div className="md:col-span-9">
              <h3 className="headline text-[clamp(1.75rem,3.5vw,3rem)]">{entry.title}</h3>
              <p className="mt-2 text-base text-ink/75">{entry.company}</p>
              {!compact ? (
                <div className="mt-8 grid gap-8 text-sm md:grid-cols-2">
                  <Detail title="Responsibilities" items={entry.responsibilities} />
                  <Detail title="Key contributions" items={entry.contributions} />
                  <div className="md:col-span-2">
                    <h4 className="label-mono mb-3">Technologies used</h4>
                    {entry.technologies.length ? (
                      <ul className="flex flex-wrap gap-x-8 gap-y-4">
                        {entry.technologies.map((id) => <li key={id}><TechLogo id={id} size={22} /></li>)}
                      </ul>
                    ) : (
                      <p className="text-stone">To be added in src/data/experience.ts</p>
                    )}
                  </div>
                </div>
              ) : null}
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
