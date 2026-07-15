import Container from "@/components/ui/Container";
import FadeIn from "@/components/ui/FadeIn";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { site } from "@/lib/site";
import {
  SearchIcon,
  MessageIcon,
  CheckIcon,
} from "@/components/ui/Icons";

const services = [
  {
    icon: SearchIcon,
    name: "Google Ads Management",
    headline: "Show up first when it matters most",
    description:
      "We build and manage campaigns designed for one outcome: qualified phone calls from people in your service area who need you right now.",
    features: [
      "Full campaign setup, built for your services and area",
      "Keyword research targeting high-intent local searches",
      "Ad copy written to make your phone ring",
      "Call and conversion tracking on every lead",
      "Ongoing optimization to lower your cost per call",
      "Clear monthly reporting — calls, cost, results",
    ],
  },
  {
    icon: MessageIcon,
    name: "Missed Call Text Back",
    headline: "Never lose another lead to voicemail",
    description:
      "When you can't answer, our automation texts the caller back within seconds — keeping the lead warm until you're free to follow up.",
    features: [
      "Instant automated response to every missed call",
      "Two-way texting from your business number",
      "Recovers leads that would've called a competitor",
      "Works with your existing phone number",
      "Set up in days — no new hardware or apps",
      "Simple follow-up flow that books more jobs",
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="scroll-mt-24 py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="What we do"
          title="Two services. One job: keep your calendar full."
          subtitle="We don't do SEO, social media, or ten other things halfway. We do the two things that directly produce booked jobs — extremely well."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {services.map((s, i) => (
            <FadeIn key={s.name} delay={i * 0.12}>
              <div className="flex h-full flex-col rounded-3xl border border-surface-border bg-white p-8 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-10">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent text-white shadow-[0_4px_14px_rgba(37,99,235,0.35)]">
                    <s.icon className="h-6 w-6" />
                  </span>
                  <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
                    {s.name}
                  </h3>
                </div>

                <p className="mt-6 text-lg font-semibold tracking-tight text-ink">
                  {s.headline}
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">
                  {s.description}
                </p>

                <ul className="mt-7 space-y-3.5">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-light text-accent">
                        <CheckIcon className="h-3 w-3" />
                      </span>
                      <span className="text-[15px] leading-relaxed text-ink-soft">
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 border-t border-surface-border pt-7">
                  <Button href={site.calendlyUrl} external className="w-full sm:w-auto">
                    Book a Free Strategy Call
                  </Button>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
