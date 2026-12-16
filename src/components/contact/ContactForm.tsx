"use client";

import { useState, type FormEvent } from "react";
import { siteConfig } from "@/lib/site";

const fieldClass =
  "w-full border-0 border-b border-ink/30 bg-transparent py-3 text-base outline-none transition-colors placeholder:text-stone focus:border-vermilion";

/**
 * UI-only form: on submit it opens the visitor's email client addressed to siteConfig.email.
 * ✏️ To send through a backend or service (Resend, Formspree, an Express route…), replace `handleSubmit`.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = encodeURIComponent(`Message from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div>
        <label htmlFor="name" className="label-mono">Name</label>
        <input id="name" name="name" type="text" required autoComplete="name" className={fieldClass} placeholder="Your name" />
      </div>
      <div>
        <label htmlFor="email" className="label-mono">Email</label>
        <input id="email" name="email" type="email" required autoComplete="email" className={fieldClass} placeholder="you@example.com" />
      </div>
      <div>
        <label htmlFor="message" className="label-mono">Message</label>
        <textarea id="message" name="message" required rows={5} className={`${fieldClass} resize-none`} placeholder="Tell me about your project" />
      </div>
      <div className="flex items-center gap-6">
        <button type="submit" className="bg-ink px-7 py-3.5 text-sm text-cream transition-colors hover:bg-vermilion">
          Send message
        </button>
        <p role="status" className="text-sm text-stone">{sent ? "Opening your email app…" : ""}</p>
      </div>
    </form>
  );
}
