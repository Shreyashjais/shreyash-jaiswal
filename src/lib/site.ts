/**
 * Central site configuration.
 * ✏️ REPLACE the placeholder values below with your real information.
 */
export const siteConfig = {
  name: "Shreyash Jaiswal",
  wordmark: "SHREYASH JAISWAL",
  role: "Full Stack Developer",
  tagline: "Full Stack Developer | UI-focused Web Engineer",
  description:
    "Full-stack developer building polished, premium user interfaces and the backend systems behind them.",
  // ✏️ Your production URL (used for metadata / Open Graph).
  url: "https://example.com",
  // ✏️ Your real email address.
  email: "hello@example.com",
  // ✏️ Your real profile links.
  linkedin: "https://www.linkedin.com/in/your-handle",
  github: "https://github.com/your-handle",
  // ✏️ Add your portrait to /public/images/profile/ and set the path, e.g. "/images/profile/portrait.jpg".
  portrait: undefined as string | undefined,
  aboutPhoto: undefined as string | undefined,
  intro:
    "I build thoughtful digital experiences, from polished interfaces to scalable backend systems. My focus is on clean engineering, refined UI and turning ideas into functional products.",
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
] as const;
