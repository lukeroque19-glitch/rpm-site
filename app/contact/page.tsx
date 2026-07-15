import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import FadeIn from "@/components/ui/FadeIn";
import ContactForm from "@/components/contact/ContactForm";
import { site } from "@/lib/site";
import {
  CalendarIcon,
  ClockIcon,
  MailIcon,
  PhoneIcon,
  ZapIcon,
} from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with RPM or book a free strategy call. We reply within one business day.",
};

export default function ContactPage() {
  return (
    <section className="gradient-hero pt-32 pb-24 sm:pt-40 sm:pb-28">
      <Container>
        <FadeIn className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">
            Contact
          </p>
          <h1 className="mt-4 text-balance text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
            Let&apos;s talk about your lead flow.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-muted">
            The fastest way to get started is booking a free strategy call.
            Prefer to write first? Use the form — we reply within one business
            day.
          </p>
        </FadeIn>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_0.72fr]">
          <FadeIn delay={0.1}>
            <ContactForm />
          </FadeIn>

          <div className="space-y-5">
            {/* Booking card */}
            <FadeIn delay={0.15}>
              <div className="gradient-cta rounded-3xl p-8 text-white shadow-card">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white">
                  <CalendarIcon className="h-5 w-5" />
                </span>
                <h2 className="mt-5 text-xl font-bold tracking-tight">
                  Schedule a Free Strategy Call
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-white/70">
                  Pick a time that works for you. In 20 minutes we&apos;ll map
                  out how many calls your market could be sending you.
                </p>
                <a
                  href={site.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:bg-white/90"
                >
                  Pick a Time →
                </a>
              </div>
            </FadeIn>

            {/* Info card */}
            <FadeIn delay={0.2}>
              <div className="rounded-3xl border border-surface-border bg-white p-8 shadow-soft">
                <ul className="space-y-5">
                  <li className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-light text-accent">
                      <MailIcon className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold">Email</p>
                      <a href={`mailto:${site.email}`} className="text-sm text-ink-muted hover:text-ink">
                        {site.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-light text-accent">
                      <PhoneIcon className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold">Phone</p>
                      <a
                        href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}
                        className="text-sm text-ink-muted hover:text-ink"
                      >
                        {site.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-light text-accent">
                      <ClockIcon className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold">Business hours</p>
                      <p className="text-sm text-ink-muted">{site.hours}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-light text-accent">
                      <ZapIcon className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold">Response time</p>
                      <p className="text-sm text-ink-muted">{site.responseTime}</p>
                    </div>
                  </li>
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </Container>
    </section>
  );
}
