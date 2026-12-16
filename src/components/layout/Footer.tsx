import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-ink/15">
      <div className="wrap flex flex-col gap-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p className="text-stone">
          © {new Date().getFullYear()} {siteConfig.name}
        </p>
        <ul className="flex gap-6">
          <li><Link href={siteConfig.github} className="underline-offset-4 hover:underline" target="_blank" rel="noopener noreferrer">GitHub</Link></li>
          <li><Link href={siteConfig.linkedin} className="underline-offset-4 hover:underline" target="_blank" rel="noopener noreferrer">LinkedIn</Link></li>
          <li><Link href={`mailto:${siteConfig.email}`} className="underline-offset-4 hover:underline">Email</Link></li>
        </ul>
      </div>
    </footer>
  );
}
