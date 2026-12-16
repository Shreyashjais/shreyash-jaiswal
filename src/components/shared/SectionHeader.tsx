import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface SectionHeaderProps {
  title: string;
  linkHref?: string;
  linkLabel?: string;
}

export function SectionHeader({ title, linkHref, linkLabel }: SectionHeaderProps) {
  return (
    <div className="flex items-end justify-between gap-6 border-t border-ink/15 pt-6">
      <h2 className="headline text-[clamp(2rem,4.5vw,4rem)]">{title}</h2>
      {linkHref && linkLabel ? (
        <Link href={linkHref} className="group inline-flex shrink-0 items-center gap-1.5 text-sm underline-offset-4 hover:underline">
          {linkLabel}
          <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      ) : null}
    </div>
  );
}
