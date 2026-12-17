
import type { ReactNode } from "react";

interface PageIntroProps {
  label: string;
  title: ReactNode;
  children?: ReactNode;
}

export function PageIntro({ label, title, children }: PageIntroProps) {
  return (
    <header className="wrap pt-28 pb-12 md:pt-32 md:pb-16 lg:pt-32 lg:pb-20">
      <p className="label-mono mb-5">{label}</p>

      <h1 className="headline max-w-5xl text-[clamp(3rem,9vw,8.5rem)]">
        {title}
      </h1>

      {children ? (
        <div className="mt-8 max-w-xl text-base text-ink/75">
          {children}
        </div>
      ) : null}
    </header>
  );
}
