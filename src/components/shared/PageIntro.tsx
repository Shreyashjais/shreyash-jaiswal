import type { ReactNode } from "react";

interface PageIntroProps {
  label: string;
  title: ReactNode;
  children?: ReactNode;
}

/** Consistent large headline block used at the top of inner pages. */
export function PageIntro({ label, title, children }: PageIntroProps) {
  return (
    <header className="wrap pt-36 pb-16 md:pt-44 md:pb-24">
      <p className="label-mono mb-6">{label}</p>
      <h1 className="headline max-w-5xl text-[clamp(3rem,9vw,8.5rem)]">{title}</h1>
      {children ? <div className="mt-10 max-w-xl text-base text-ink/75">{children}</div> : null}
    </header>
  );
}
