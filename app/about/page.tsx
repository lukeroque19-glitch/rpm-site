import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import FadeIn from "@/components/ui/FadeIn";
import Button from "@/components/ui/Button";
import FinalCTA from "@/components/home/FinalCTA";
import { site } from "@/lib/site";
import { TargetIcon, FileTextIcon, ZapIcon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why RPM exists: helping local service businesses grow with simple, measurable marketing — Google Ads and Missed Call Text Back.",
};

const values = [
  {
    icon: TargetIcon,
    title: "Focus over breadth",
    text: "We do two things instead of twelve. Depth beats breadth when the goal is making your phone ring.",
  },
  {
    icon: FileTextIcon,
    title: "Numbers over noise",
    text: "Every dollar is tracked to a call, and every call to an outcome. If we can't measure it, we don't sell it.",
  },
  {
    icon: ZapIcon,
    title: "Speed over ceremony",
    text: "No six-week onboarding decks. Campaigns and automations go live in days, and you see activity in week one.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="gradient-hero pt-32 pb-16 sm:pt-40 sm:pb-20">
        <Container>
          <FadeIn className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">
              About {site.shortName}
            </p>
            <h1 className="mt-4 text-balance text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
              The best businesses in town shouldn&apos;t be the best-kept secret.
            </h1>
          </FadeIn>
        </Container>
      </section>

      <section className="pb-20 sm:pb-24">
        <Container>
          <div className="grid gap-16 lg:grid-cols-[1.2fr_0.8fr]">
            <FadeIn className="max-w-2xl space-y-6 text-[17px] leading-relaxed text-ink-soft">
              <p>
                Roque Performance Marketing started with a simple observation:
                the local businesses doing the best work are rarely the ones
                getting the most calls. The company that shows up first on
                Google — and answers every lead — wins the job, even when a
                better contractor is two miles away.
              </p>
              <p>
                That gap felt fixable. Not with a bloated marketing package or a
                twelve-month retainer, but with two focused tools: Google Ads
                campaigns built specifically for local services, and a Missed
                Call Text Back system that makes sure the leads you pay for
                never evaporate into voicemail.
              </p>
              <p>
                So that&apos;s all we do. We don&apos;t manage your social
                media. We don&apos;t redesign your logo. We put your business in
                front of people who need you today, and we make sure every one
                of those calls turns into a conversation. The result is
                something rare in marketing: a system where you can trace every
                dollar in to every job out.
              </p>
              <p>
                We work month to month because we think that&apos;s how it
                should be. If the phone isn&apos;t ringing more, you
                shouldn&apos;t be paying us. It keeps us sharp, and it keeps
                the relationship honest.
              </p>
            </FadeIn>

            <div className="space-y-5">
              {values.map((v, i) => (
                <FadeIn key={v.title} delay={i * 0.1}>
                  <div className="rounded-2xl border border-surface-border bg-white p-6 shadow-soft">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-light text-accent">
                      <v.icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-semibold tracking-tight">{v.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                      {v.text}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          <FadeIn delay={0.15}>
            <div className="mt-16 flex flex-col items-start gap-5 rounded-3xl border border-surface-border bg-surface p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
              <div>
                <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
                  Want to see what this looks like for your business?
                </h2>
                <p className="mt-2 text-ink-muted">
                  A 20-minute call is enough to map out your market&apos;s potential.
                </p>
              </div>
              <Button href={site.calendlyUrl} external size="lg" className="shrink-0">
                Book a Free Strategy Call
              </Button>
            </div>
          </FadeIn>
        </Container>
      </section>

      <FinalCTA />
    </>
  );
}
