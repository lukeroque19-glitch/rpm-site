import Container from "@/components/ui/Container";
import FadeIn from "@/components/ui/FadeIn";
import {
  FileTextIcon,
  ShieldIcon,
  MapPinIcon,
  ZapIcon,
} from "@/components/ui/Icons";

const indicators = [
  {
    icon: FileTextIcon,
    title: "Transparent Reporting",
    text: "You see exactly what your ad spend produces, every month.",
  },
  {
    icon: ShieldIcon,
    title: "No Long-Term Contracts",
    text: "Month to month. We earn your business with results.",
  },
  {
    icon: MapPinIcon,
    title: "Local Business Focus",
    text: "We only work with local service businesses like yours.",
  },
  {
    icon: ZapIcon,
    title: "Fast Setup",
    text: "Campaigns and text back live within days, not months.",
  },
];

const industries = [
  "HVAC",
  "Plumbing",
  "Roofing",
  "Electrical",
  "Landscaping",
  "Garage Door",
  "Pest Control",
  "Tree Service",
];

export default function TrustBar() {
  return (
    <section className="border-y border-surface-border bg-surface py-16">
      <Container>
        <FadeIn>
          <p className="text-center text-sm font-medium uppercase tracking-[0.14em] text-ink-muted">
            Trusted by the trades
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {industries.map((name) => (
              <span
                key={name}
                className="text-base font-semibold tracking-tight text-ink/35"
              >
                {name}
              </span>
            ))}
          </div>
        </FadeIn>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {indicators.map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.08}>
              <div className="flex h-full flex-col rounded-2xl border border-surface-border bg-white p-6 shadow-soft">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-light text-accent">
                  <item.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-[15px] font-semibold">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {item.text}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
