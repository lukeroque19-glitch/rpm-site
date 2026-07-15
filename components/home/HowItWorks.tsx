import Container from "@/components/ui/Container";
import FadeIn from "@/components/ui/FadeIn";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  SearchIcon,
  PhoneIcon,
  MessageIcon,
  CalendarIcon,
} from "@/components/ui/Icons";

const steps = [
  {
    icon: SearchIcon,
    step: "Step 1",
    title: "Google Ads generate qualified leads",
    text: "When someone in your area searches “plumber near me” or “ac repair today,” your business shows up at the top — right at the moment they need you.",
    detail: "“emergency plumber near me” → Your Ad, Position 1",
  },
  {
    icon: PhoneIcon,
    step: "Step 2",
    title: "The customer calls you",
    text: "No forms, no waiting. High-intent searchers tap the number and call your business directly. These are people ready to book now.",
    detail: "Incoming call · High-intent lead",
  },
  {
    icon: MessageIcon,
    step: "Step 3",
    title: "Missed the call? They get a text — instantly",
    text: "If you can't pick up, our system automatically sends a personalized text within seconds. The lead stays warm instead of calling the next company on the list.",
    detail: "“Sorry we missed you! How can we help?” · Sent in 8s",
  },
  {
    icon: CalendarIcon,
    step: "Step 4",
    title: "You follow up and book the job",
    text: "The conversation is already open. You reply when you're free, quote the work, and book it. More jobs from the exact same ad spend.",
    detail: "Job booked · $480 revenue recovered",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-24 bg-surface py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="How it works"
          title="One simple system, from search to booked job"
          subtitle="Two moving parts working together: ads that make the phone ring, and automation that makes sure no ring goes to waste."
        />

        <div className="relative mx-auto max-w-3xl">
          {/* Vertical connector */}
          <div
            className="absolute left-[27px] top-8 bottom-8 w-px bg-gradient-to-b from-accent/60 via-accent/30 to-accent/60 sm:left-[31px]"
            aria-hidden
          />

          <div className="space-y-8">
            {steps.map((s, i) => (
              <FadeIn key={s.step} delay={i * 0.1}>
                <div className="relative flex gap-5 sm:gap-7">
                  <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-surface-border bg-white text-accent shadow-soft sm:h-16 sm:w-16">
                    <s.icon className="h-6 w-6" />
                  </span>
                  <div className="flex-1 rounded-2xl border border-surface-border bg-white p-6 shadow-soft sm:p-7">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                      {s.step}
                    </p>
                    <h3 className="mt-1.5 text-lg font-semibold tracking-tight sm:text-xl">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">
                      {s.text}
                    </p>
                    <div className="mt-4 inline-flex max-w-full items-center gap-2 rounded-lg bg-surface px-3.5 py-2 font-mono text-xs text-ink-soft">
                      {s.detail}
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
