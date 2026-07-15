"use client";

import { motion, useReducedMotion } from "framer-motion";
import Container from "@/components/ui/Container";
import FadeIn from "@/components/ui/FadeIn";
import SectionHeading from "@/components/ui/SectionHeading";

// Placeholder case studies — replace with real client data as you get results.
const cases = [
  {
    industry: "HVAC Company",
    location: "Placeholder, USA",
    period: "First 90 days",
    metrics: [
      { label: "Monthly Calls", before: "12", after: "41", up: true },
      { label: "Cost Per Lead", before: "$96", after: "$34", up: false },
      { label: "Booked Jobs", before: "7", after: "23", up: true },
    ],
    bars: [30, 45, 55, 70, 85, 100],
  },
  {
    industry: "Plumbing Company",
    location: "Placeholder, USA",
    period: "First 60 days",
    metrics: [
      { label: "Monthly Calls", before: "18", after: "52", up: true },
      { label: "Conversion Rate", before: "22%", after: "48%", up: true },
      { label: "Missed Calls Recovered", before: "0", after: "14/mo", up: true },
    ],
    bars: [25, 40, 60, 65, 88, 100],
  },
  {
    industry: "Roofing Company",
    location: "Placeholder, USA",
    period: "First 90 days",
    metrics: [
      { label: "Monthly Calls", before: "9", after: "27", up: true },
      { label: "Cost Per Lead", before: "$142", after: "$58", up: false },
      { label: "Booked Jobs", before: "4", after: "13", up: true },
    ],
    bars: [20, 35, 50, 72, 80, 100],
  },
];

export default function Results() {
  const reduce = useReducedMotion();

  return (
    <section id="results" className="scroll-mt-24 py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Results"
          title="What the system looks like in practice"
          subtitle="Example outcomes from the kind of campaigns we build. Your numbers will depend on your market, budget, and services — we'll walk through realistic projections on your strategy call."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {cases.map((c, i) => (
            <FadeIn key={c.industry} delay={i * 0.1}>
              <div className="flex h-full flex-col rounded-3xl border border-surface-border bg-white p-7 shadow-card">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-bold tracking-tight">
                      {c.industry}
                    </h3>
                    <p className="mt-0.5 text-sm text-ink-muted">{c.location}</p>
                  </div>
                  <span className="rounded-full bg-accent-light px-3 py-1 text-xs font-semibold text-accent">
                    {c.period}
                  </span>
                </div>

                {/* Mini chart */}
                <div className="mt-6 flex h-16 items-end gap-1.5" aria-hidden>
                  {c.bars.map((h, j) => (
                    <motion.div
                      key={j}
                      initial={reduce ? false : { height: 0 }}
                      whileInView={{ height: `${h}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: 0.2 + j * 0.06, ease: "easeOut" }}
                      className={
                        j === c.bars.length - 1
                          ? "flex-1 rounded-t bg-accent"
                          : "flex-1 rounded-t bg-accent/20"
                      }
                    />
                  ))}
                </div>

                <div className="mt-6 divide-y divide-surface-border border-t border-surface-border">
                  {c.metrics.map((m) => (
                    <div key={m.label} className="flex items-center justify-between py-3.5">
                      <span className="text-sm text-ink-muted">{m.label}</span>
                      <span className="flex items-center gap-2 text-sm">
                        <span className="text-ink-muted line-through decoration-ink-muted/50">
                          {m.before}
                        </span>
                        <span aria-hidden>→</span>
                        <span
                          className={
                            "font-bold " + (m.up ? "text-emerald-600" : "text-accent")
                          }
                        >
                          {m.after}
                        </span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.2}>
          <p className="mt-8 text-center text-sm text-ink-muted">
            Illustrative examples based on typical local-service campaign benchmarks.
          </p>
        </FadeIn>
      </Container>
    </section>
  );
}
