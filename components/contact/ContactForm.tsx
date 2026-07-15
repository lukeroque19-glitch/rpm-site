"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { CheckCircleIcon } from "@/components/ui/Icons";

const inputCls =
  "w-full rounded-xl border border-surface-border bg-white px-4 py-3 text-[15px] text-ink placeholder:text-ink-muted/70 shadow-sm transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    // No backend wired up yet — opens the user's email client with the message.
    // TODO: replace with a form service (Formspree, Resend, etc.) or API route.
    const subject = encodeURIComponent(
      `Strategy call request — ${data.get("business") || data.get("name")}`
    );
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nBusiness: ${data.get("business")}\nPhone: ${data.get("phone")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-surface-border bg-white p-10 text-center shadow-card">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircleIcon className="h-7 w-7" />
        </span>
        <h3 className="mt-5 text-xl font-bold tracking-tight">Message ready to send</h3>
        <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-ink-muted">
          Your email app should have opened with your message. Hit send and
          we&apos;ll get back to you within one business day.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-6 text-sm font-semibold text-accent hover:underline"
        >
          ← Back to form
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-surface-border bg-white p-8 shadow-card sm:p-10"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-1">
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
            Name
          </label>
          <input id="name" name="name" required placeholder="John Smith" className={inputCls} />
        </div>
        <div className="sm:col-span-1">
          <label htmlFor="business" className="mb-1.5 block text-sm font-medium">
            Business
          </label>
          <input id="business" name="business" required placeholder="Smith Plumbing Co." className={inputCls} />
        </div>
        <div className="sm:col-span-1">
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium">
            Phone
          </label>
          <input id="phone" name="phone" type="tel" required placeholder="(555) 123-4567" className={inputCls} />
        </div>
        <div className="sm:col-span-1">
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
            Email
          </label>
          <input id="email" name="email" type="email" required placeholder="john@smithplumbing.com" className={inputCls} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            placeholder="Tell us about your business and what you're looking for…"
            className={inputCls + " resize-none"}
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-7 w-full rounded-full bg-accent px-8 py-4 text-base font-semibold text-white shadow-[0_4px_14px_rgba(37,99,235,0.35)] transition-all hover:bg-accent-dark hover:-translate-y-0.5"
      >
        Send Message
      </button>
      <p className="mt-4 text-center text-sm text-ink-muted">
        {site.responseTime}
      </p>
    </form>
  );
}
