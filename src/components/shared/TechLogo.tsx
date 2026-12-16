import Image from "next/image";
import { logos } from "@/data/skills";
import type { LogoId } from "@/types";

interface TechLogoProps {
  id: LogoId;
  size?: number;
  /** Show the technology name beside the logo. */
  showName?: boolean;
}

/**
 * Official brand logo (Simple Icons), drawn in ink and revealing its brand colour on hover.
 * Falls back to a monogram or a custom SVG from /public/logos when no official icon exists.
 */
export function TechLogo({ id, size = 28, showName = true }: TechLogoProps) {
  const logo = logos[id];

  let mark: React.ReactNode;
  if (logo.src) {
    mark = <Image src={logo.src} alt="" width={size} height={size} aria-hidden="true" />;
  } else if (logo.icon) {
    mark = (
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill="currentColor"
        aria-hidden="true"
        className="transition-colors duration-300 group-hover/logo:text-[var(--brand)]"
      >
        <path d={logo.icon.path} />
      </svg>
    );
  } else {
    mark = (
      <span
        aria-hidden="true"
        className="flex items-center justify-center border border-current font-display text-[0.7em] font-bold"
        style={{ width: size, height: size, fontSize: size * 0.5 }}
      >
        {logo.monogram}
      </span>
    );
  }

  return (
    <span
      className="group/logo inline-flex items-center gap-3 text-ink"
      style={{ ["--brand" as string]: logo.icon ? `#${logo.icon.hex}` : undefined }}
      title={logo.name}
    >
      {mark}
      {showName ? <span className="text-sm">{logo.name}</span> : <span className="sr-only">{logo.name}</span>}
    </span>
  );
}
