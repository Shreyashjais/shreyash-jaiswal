import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";

export function AboutPreview() {
  return (
    <section className="border-t border-ink/15 py-24 md:py-32">
      <Reveal className="wrap grid gap-10 md:grid-cols-12">
        <h2 className="headline text-[clamp(2rem,5vw,4.5rem)] md:col-span-7">
          A full-stack developer with a strong eye for the interface.
        </h2>
        <div className="md:col-span-4 md:col-start-9 md:pt-3">
          <p className="text-base text-ink/80">
            I enjoy building complete digital products. Most of the websites I have built were designed and implemented by me
            without Figma designs, covering frontend architecture, layout, responsive behaviour, interactions and backend integration.
          </p>
          <Link href="/about" className="group mt-6 inline-flex items-center gap-1.5 text-sm underline-offset-4 hover:underline">
            More about me
            <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
