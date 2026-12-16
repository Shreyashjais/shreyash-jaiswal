"use client";

import Image from "next/image";
import { motion } from "motion/react";
import type { Media } from "@/types";

interface MediaFrameProps {
  media: Media;
  /** CSS aspect-ratio value, e.g. "4 / 3". */
  aspect?: string;
  sizes?: string;
  priority?: boolean;
  /** Scale the image slightly when a parent with the `group` class is hovered. */
  zoom?: boolean;
  /** Use on the vermilion hero panel. */
  tone?: "light" | "red";
  className?: string;
}

/**
 * Renders an optimized image, or a clearly-labelled placeholder when `media.src` is not set.
 * Reveals with a soft clip on scroll.
 */
export function MediaFrame({
  media,
  aspect = "4 / 3",
  sizes = "(min-width: 1024px) 60vw, 100vw",
  priority = false,
  zoom = false,
  tone = "light",
  className = "",
}: MediaFrameProps) {
  const zoomClass = zoom ? "transition-transform duration-700 ease-out group-hover:scale-[1.035]" : "";

  return (
    <motion.div
      className={`relative w-full overflow-hidden ${className}`}
      style={{ aspectRatio: aspect }}
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      whileInView={{ clipPath: "inset(0 0 0% 0)" }}
      viewport={{ once: true, margin: "0px 0px -5% 0px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      {media.src ? (
        <Image
          src={media.src}
          alt={media.alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover ${zoomClass}`}
        />
      ) : (
        <div
          role="img"
          aria-label={`${media.alt} (placeholder)`}
          className={`absolute inset-0 flex flex-col items-center justify-center gap-2 border p-4 text-center ${zoomClass} ${
            tone === "red"
              ? "border-cream/40 bg-ink/10 text-cream"
              : "border-ink/15 bg-ink/[0.045] text-stone"
          }`}
        >
          <span className="label-mono" style={{ color: "inherit" }}>
            Image placeholder
          </span>
          {media.hint ? (
            <span className="font-mono text-[0.7rem] opacity-80 break-all">{media.hint}</span>
          ) : null}
        </div>
      )}
    </motion.div>
  );
}
