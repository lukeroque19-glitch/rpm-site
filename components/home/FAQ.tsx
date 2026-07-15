"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/ui/FadeIn";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "How long does Google Ads take to work?",
    a: "Campaigns typically start generating calls within the first 1–2 weeks. The first 30 days are a learning period where we gather data and optimize aggressively — most clients see their cost per lead drop meaningfully by month two or three as the campaign matures.",
  },
  {
    q: "Do I need to sign a contract?",
    a: "No long-term contracts. We work month to month, because we'd rather keep your business by delivering results than by locking you in. You can pause or stop anytime.",
  },
  {
    q: "How does Missed Call Text Back work?",
    a: "When a call to your business goes unanswered, our system detects it and automatically sends the caller a personalized text within seconds — something like \"Sorry we missed you! How can we help?\" The caller can reply, and you pick up the conversation whenever you're free. It runs completely in the background.",
  },
  {
    q: "Can you work with my existing phone number?",
    a: "Yes. Missed Call Text Back works with the business number you already have — no need to change numbers, buy hardware, or install anything. Setup usually takes just a few days.",
  },
  {
    q: "What businesses do you work with?",
    a: "We specialize in local service businesses: HVAC, plumbing, roofing, electrical, landscaping, garage door, pest control, tree service, and other home services. If your customers find you by searching Google and calling, our system is built for you.",
  },
  {
    q: "How much should I budget for ads?",
    a: "It depends on your market and services, but most local service businesses see good results starting at $1,000–$3,000/month in ad spend. On your free strategy call we'll look at your area and give you a realistic recommendation — not an inflated one.",
  },
];

function FAQItem({
  q,
  a,
  open,
  onToggle,
}: {
  q: string;
  a: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="rounded-2xl border border-surface-border bg-white shadow-soft">
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="text-[16px] font-semibold tracking-tight">{q}</span>
        <span
          className={cn(
            "flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface text-ink-soft transition-transform duration-300",
            open && "rotate-45 bg-accent-light text-accent"
          )}
          aria-hidden
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 text-[15px] leading-relaxed text-ink-muted">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24 py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="FAQ"
          title="Questions business owners actually ask"
          subtitle="Straight answers, no fine print. Anything else — ask us on your strategy call."
        />

        <FadeIn className="mx-auto max-w-3xl space-y-4">
          {faqs.map((f, i) => (
            <FAQItem
              key={f.q}
              q={f.q}
              a={f.a}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </FadeIn>
      </Container>
    </section>
  );
}
