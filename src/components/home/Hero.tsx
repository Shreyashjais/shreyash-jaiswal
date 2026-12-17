"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowDownRight } from "lucide-react";
import { MediaFrame } from "@/components/shared/MediaFrame";
import { TechLogo } from "@/components/shared/TechLogo";
import { heroLogos } from "@/data/skills";
import { siteConfig } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

function Line({ children, delay }: { children: string; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className="block"
        initial={{ y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const [first, last] = siteConfig.name.split(" ") as [string, string];

  return (
    <section className="relative -mt-20 flex flex-col lg:block lg:min-h-svh">
      <div className="wrap flex flex-col justify-between gap-12 pb-12 pt-32 lg:min-h-svh lg:pb-10 lg:pt-28">
        <div className="lg:max-w-[min(48rem,50vw)]">
          <p className="label-mono mb-6">{siteConfig.role}</p>
          <h1 className="headline text-[clamp(3.4rem,9.4vw,7rem)]">
            <Line delay={0.1}>{first}</Line>
            <Line delay={0.22}>{last}</Line>
          </h1>
          <motion.p
            className="mt-8 max-w-md text-base text-ink/80"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease }}
          >
            {siteConfig.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Link
              href="/projects"
              className="group mt-8 inline-flex items-center gap-2 border-b border-ink pb-1 text-sm transition-colors hover:border-vermilion hover:text-vermilion"
            >
              Explore projects
              <ArrowDownRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </Link>
          </motion.div>
        </div>
        <div className="flex items-end justify-between gap-6 lg:max-w-[min(48rem,50vw)]">
          <ul
            className="flex flex-wrap items-center gap-x-6 gap-y-3 text-ink/80"
            aria-label="Selected technologies"
          >
            {heroLogos.map((id) => (
              <li key={id}>
                <TechLogo id={id} size={22} showName={false} />
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 sm:flex" aria-hidden="true">
            <span className="label-mono">Scroll</span>
            <span className="relative block h-10 w-px overflow-hidden bg-ink/20">
              <span className="scroll-cue absolute inset-0 block bg-ink" />
            </span>
          </div>
        </div>
      </div>
      <div className="relative flex min-h-[65svh] items-end justify-center bg-vermilion px-6 pt-28 lg:absolute lg:inset-y-0 lg:right-0 lg:min-h-0 lg:w-[42.5%] lg:px-14 lg:pb-12">
        <div className="relative w-full max-w-md overflow-hidden lg:max-w-lg lg:-translate-y-10">
          <MediaFrame
            media={{
              src: siteConfig.portrait,
              alt: `Portrait of ${siteConfig.name}`,
              hint: "/images/profile/portrait.jpg",
            }}
            aspect="4 / 5"
            tone="red"
            priority
            sizes="(min-width: 1024px) 35vw, 90vw"
          />
        </div>
      </div>
    </section>
  );
}
