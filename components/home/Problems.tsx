import Container from "@/components/ui/Container";
import FadeIn from "@/components/ui/FadeIn";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  PhoneMissedIcon,
  TrendDownIcon,
  DollarIcon,
  UsersIcon,
  ClockIcon,
} from "@/components/ui/Icons";

const problems = [
  {
    icon: TrendDownIcon,
    title: "The phone stops ringing",
    text: "One month you're booked solid, the next it's silent. Feast-or-famine lead flow makes it impossible to plan, hire, or grow.",
  },
  {
    icon: PhoneMissedIcon,
    title: "Valuable calls go unanswered",
    text: "You're on a roof or under a sink. The call goes to voicemail — and 80% of callers won't leave one. They just call your competitor.",
  },
  {
    icon: DollarIcon,
    title: "Ad spend disappears",
    text: "You've tried marketing before. Money went out, nothing measurable came back, and nobody could tell you what actually worked.",
  },
  {
    icon: UsersIcon,
    title: "Referrals only go so far",
    text: "Word of mouth is great — until it isn't. Depending on referrals means your growth is completely out of your control.",
  },
  {
    icon: ClockIcon,
    title: "Slow seasons hit hard",
    text: "When demand dips, businesses without a lead engine feel it first. The ones showing up on Google keep booking jobs.",
  },
];

export default function Problems() {
  return (
    <section className="py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Sound familiar?"
          title="Great work isn't enough if the phone isn't ringing"
          subtitle="Most local service businesses don't have a marketing problem — they have a visibility problem and a follow-up problem. Both are fixable."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((p, i) => (
            <FadeIn key={p.title} delay={i * 0.07}>
              <div className="group h-full rounded-2xl border border-surface-border bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-500 transition-colors group-hover:bg-red-100">
                  <p.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold tracking-tight">
                  {p.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">
                  {p.text}
                </p>
              </div>
            </FadeIn>
          ))}

          {/* Bridge card */}
          <FadeIn delay={0.35}>
            <div className="flex h-full flex-col justify-between rounded-2xl bg-ink p-7 text-white shadow-card">
              <div>
                <h3 className="text-lg font-semibold tracking-tight">
                  Every one of these has the same fix
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/70">
                  Show up when people search. Answer every lead — even the ones
                  you miss. That&apos;s exactly what our system does.
                </p>
              </div>
              <a
                href="#how-it-works"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white underline-offset-4 hover:underline"
              >
                See the system →
              </a>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
