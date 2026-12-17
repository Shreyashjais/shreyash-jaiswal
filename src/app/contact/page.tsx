import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageIntro } from "@/components/shared/PageIntro";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Shreyash Jaiswal.",
};

const linkClass =
  "block border-b border-ink/15 py-4 underline-offset-4 hover:text-vermilion";

export default function ContactPage() {
  return (
    <>
      <PageIntro label="Contact" title="Let’s work together.">
        <p>
          Have a project, an idea or a role in mind? Send a message and I will
          get back to you.
        </p>
      </PageIntro>
      <section className="wrap grid gap-16 pb-28 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <ul className="border-t border-ink/15 text-base">
            <li>
              <Link href={`mailto:${siteConfig.email}`} className={linkClass}>
                {siteConfig.email}
              </Link>
            </li>
            <li>
              <Link
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                LinkedIn
              </Link>
            </li>
            <li>
              <Link
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                GitHub
              </Link>
            </li>
          </ul>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
