import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function ContactCta() {
  return (
    <section className="bg-vermilion text-cream">
      <div className="wrap py-24 md:py-36">
        <h2 className="headline max-w-5xl text-[clamp(2.75rem,8.5vw,8rem)]">Let’s build something together.</h2>
        <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-4 text-base">
          <Link href="/contact" className="group inline-flex items-center gap-2 border-b border-cream pb-1">
            Get in touch
            <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <Link href={`mailto:${siteConfig.email}`} className="underline-offset-4 hover:underline">
            {siteConfig.email}
          </Link>
        </div>
      </div>
    </section>
  );
}
