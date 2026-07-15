import Container from "@/components/ui/Container";
import FadeIn from "@/components/ui/FadeIn";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  PhoneIcon,
  RepeatIcon,
  TrendUpIcon,
  SmileIcon,
  FileTextIcon,
  TargetIcon,
} from "@/components/ui/Icons";

const benefits = [
  {
    icon: PhoneIcon,
    title: "More qualified calls",
    text: "Reach people actively searching for your services — not cold audiences who don't need you.",
  },
  {
    icon: RepeatIcon,
    title: "Recover missed leads",
    text: "Every missed call gets an instant text back, so leads stay yours instead of a competitor's.",
  },
  {
    icon: TrendUpIcon,
    title: "Higher ROI",
    text: "More booked jobs from the same ad budget. Every dollar is tracked to a real outcome.",
  },
  {
    icon: SmileIcon,
    title: "Better customer experience",
    text: "Customers get an instant response even when you're busy. That first impression wins jobs.",
  },
  {
    icon: FileTextIcon,
    title: "Simple monthly reporting",
    text: "One clear report: calls generated, cost per lead, and jobs influenced. No vanity metrics.",
  },
  {
    icon: TargetIcon,
    title: "Less wasted ad spend",
    text: "Continuous optimization cuts spend on keywords that don't convert and doubles down on what does.",
  },
];

export default function Benefits() {
  return (
    <section className="bg-surface py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Why it works"
          title="Built to move one number: booked jobs"
          subtitle="Everything we do is measured against the only metric that pays your bills."
        />

        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => (
            <FadeIn key={b.title} delay={i * 0.06}>
              <div className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-accent shadow-soft">
                  <b.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-[16px] font-semibold tracking-tight">
                    {b.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-ink-muted">
                    {b.text}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
