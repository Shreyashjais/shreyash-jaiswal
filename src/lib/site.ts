
export const siteConfig = {
  name: "Shreyash Jaiswal",
  wordmark: "SHREYASH JAISWAL",
  role: "Full Stack Developer",
  tagline: "Full Stack Developer | UI-focused Web Engineer",
  description:
    "Full-stack developer building polished, premium user interfaces and the backend systems behind them.",
  url: "https://shreyashjaiswal.com",
  email: "shreyashjais09@gmail.com",
  linkedin: "https://www.linkedin.com/in/shreyash-jaiswal-0873a11a6/",
  github: "https://github.com/Shreyashjais",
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
