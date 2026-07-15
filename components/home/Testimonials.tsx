import Container from "@/components/ui/Container";
import FadeIn from "@/components/ui/FadeIn";
import SectionHeading from "@/components/ui/SectionHeading";

// Placeholder testimonials — swap in real client quotes as you collect them.
const testimonials = [
  {
    quote:
      "Before this, half our leads went to voicemail and we never heard from them again. Now every missed call gets a text in seconds. We booked three jobs in the first week just from calls we would have lost.",
    name: "Mike R.",
    role: "Owner, HVAC Company",
    initials: "MR",
  },
  {
    quote:
      "I'd wasted money on marketing twice before and swore I was done. The difference here is I can see exactly where every call comes from and what it costs. The reporting alone is worth it.",
    name: "Sarah T.",
    role: "Owner, Plumbing Company",
    initials: "ST",
  },
  {
    quote:
      "We went from depending on referrals to having a steady stream of calls every week. For the first time I can actually plan my crew's schedule a month out.",
    name: "James L.",
    role: "Owner, Roofing Company",
    initials: "JL",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-surface py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title="Business owners, in their own words"
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <FadeIn key={t.name} delay={i * 0.1}>
              <figure className="flex h-full flex-col rounded-3xl border border-surface-border bg-white p-8 shadow-soft">
                <div className="flex gap-1 text-amber-400" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <svg key={j} viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden>
                      <path d="M10 1.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8L10 14.9l-5.3 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="mt-5 flex-1 text-[15px] leading-relaxed text-ink-soft">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-3.5 border-t border-surface-border pt-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-light text-sm font-bold text-accent">
                    {t.initials}
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="text-sm text-ink-muted">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
