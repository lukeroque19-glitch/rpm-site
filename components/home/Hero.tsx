"use client";

import { motion, useReducedMotion } from "framer-motion";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { site } from "@/lib/site";
import {
  PhoneIcon,
  PhoneMissedIcon,
  MessageIcon,
  TrendUpIcon,
} from "@/components/ui/Icons";

export default function Hero() {
  const reduce = useReducedMotion();
  const enter = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] as const },
  });

  return (
    <section className="gradient-hero overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Copy */}
          <div>
            <motion.div {...enter(0)}>
              <span className="inline-flex items-center gap-2 rounded-full border border-surface-border bg-white px-4 py-1.5 text-[13px] font-medium text-ink-soft shadow-soft">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Built for local service businesses
              </span>
            </motion.div>

            <motion.h1
              {...enter(0.08)}
              className="mt-6 text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]"
            >
              More Calls. More Customers.{" "}
              <span className="text-accent">No Missed Opportunities.</span>
            </motion.h1>

            <motion.p
              {...enter(0.16)}
              className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted"
            >
              We run Google Ads that put your business in front of people
              searching for your services right now — and when a call slips
              through, our Missed Call Text Back system recovers the lead
              automatically. You focus on the work. We keep the phone ringing.
            </motion.p>

            <motion.div {...enter(0.24)} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href={site.calendlyUrl} external size="lg">
                Book a Free Strategy Call
              </Button>
              <Button href="/#how-it-works" variant="secondary" size="lg">
                See How It Works
              </Button>
            </motion.div>

            <motion.p {...enter(0.32)} className="mt-6 text-sm text-ink-muted">
              Free 20-minute call · No contracts · No pressure
            </motion.p>
          </div>

          {/* Dashboard visual */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="relative mx-auto w-full max-w-[480px]"
            aria-hidden
          >
            {/* Main dashboard card */}
            <div className="rounded-3xl border border-surface-border bg-white p-6 shadow-lift">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                    This Month
                  </p>
                  <p className="mt-1 text-2xl font-bold tracking-tight">
                    47 Calls Generated
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-600">
                  <TrendUpIcon className="h-3.5 w-3.5" />
                  +38%
                </span>
              </div>

              {/* Bar chart */}
              <div className="mt-6 flex h-28 items-end gap-2">
                {[38, 52, 44, 61, 55, 72, 68, 84, 78, 92, 88, 100].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={reduce ? false : { height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ duration: 0.8, delay: 0.5 + i * 0.05, ease: "easeOut" }}
                    className={
                      i >= 9
                        ? "flex-1 rounded-t-md bg-accent"
                        : "flex-1 rounded-t-md bg-accent/15"
                    }
                  />
                ))}
              </div>
              <div className="mt-3 flex justify-between text-[10px] font-medium text-ink-muted">
                <span>Week 1</span>
                <span>Week 2</span>
                <span>Week 3</span>
                <span>Week 4</span>
              </div>
            </div>

            {/* Floating: missed call recovered */}
            <motion.div
              initial={reduce ? false : { opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.9 }}
              className="absolute -right-3 -top-8 w-[240px] rounded-2xl border border-surface-border bg-white p-4 shadow-card sm:-right-8"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-500">
                  <PhoneMissedIcon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[13px] font-semibold">Missed call · 2:14 PM</p>
                  <p className="text-xs text-ink-muted">(555) 218-4436</p>
                </div>
              </div>
              <div className="mt-3 rounded-xl rounded-tl-sm bg-accent px-3.5 py-2.5 text-[12px] leading-snug text-white">
                Hi! Sorry we missed your call — this is Mike&apos;s HVAC. How can
                we help today?
              </div>
              <p className="mt-2 flex items-center gap-1 text-[11px] font-medium text-emerald-600">
                <MessageIcon className="h-3 w-3" /> Sent automatically in 8 seconds
              </p>
            </motion.div>

            {/* Floating: new call */}
            <motion.div
              initial={reduce ? false : { opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 1.1 }}
              className="absolute -bottom-8 -left-3 flex w-[220px] items-center gap-3 rounded-2xl border border-surface-border bg-white p-4 shadow-card sm:-left-8"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-light text-accent">
                <PhoneIcon className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[13px] font-semibold">Incoming call</p>
                <p className="text-xs text-ink-muted">From Google Ads · “ac repair near me”</p>
              </div>
              <span className="ml-auto h-2 w-2 shrink-0 animate-pulse rounded-full bg-emerald-500" />
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
