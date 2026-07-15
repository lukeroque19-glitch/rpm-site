import Container from "@/components/ui/Container";
import FadeIn from "@/components/ui/FadeIn";
import Button from "@/components/ui/Button";
import { site } from "@/lib/site";
import { CheckCircleIcon } from "@/components/ui/Icons";

const points = [
  "20 minutes, no pressure, no obligation",
  "We'll review your current lead flow",
  "Leave with a clear plan — whether you hire us or not",
];

export default function FinalCTA() {
  return (
    <section className="py-24 sm:py-28">
      <Container>
        <FadeIn>
          <div className="gradient-cta relative overflow-hidden rounded-3xl px-6 py-16 text-center text-white shadow-lift sm:px-16 sm:py-20">
            <div
              className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[42rem] -translate-x-1/2 rounded-full bg-accent/20 blur-3xl"
              aria-hidden
            />
            <div className="relative">
              <h2 className="mx-auto max-w-2xl text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
                Your next customer is searching on Google right now.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/70">
                Book a free strategy call and find out exactly how many calls
                your market could be sending you — and how many you&apos;re
                currently missing.
              </p>

              <div className="mt-9">
                <Button href={site.calendlyUrl} external variant="inverse" size="lg">
                  Book Your Free Strategy Call
                </Button>
              </div>

              <ul className="mx-auto mt-9 flex max-w-2xl flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-8">
                {points.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm text-white/80">
                    <CheckCircleIcon className="h-4 w-4 text-emerald-400" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
