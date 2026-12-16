import type { ReactNode } from "react";
import { Reveal } from "@/components/shared/Reveal";

interface CaseStudySectionProps {
  title: string;
  children: ReactNode;
}

/** Label-left / content-right row used for text-based case-study sections. */
export function CaseStudySection({ title, children }: CaseStudySectionProps) {
  return (
    <section className="wrap border-t border-ink/15 py-14 md:py-20">
      <Reveal className="grid gap-8 md:grid-cols-12">
        <h2 className="headline text-[clamp(1.75rem,3.2vw,2.75rem)] md:col-span-4">{title}</h2>
        <div className="md:col-span-7 md:col-start-6">{children}</div>
      </Reveal>
    </section>
  );
}

export function EmptyNote({ children }: { children: ReactNode }) {
  return <p className="border border-dashed border-ink/25 p-4 text-sm text-stone">{children}</p>;
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="divide-y divide-ink/15 border-y border-ink/15">
      {items.map((item) => (
        <li key={item} className="py-4 text-base">{item}</li>
      ))}
    </ul>
  );
}
