"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

type Plan = {
  name: string;
  monthly: number;
  yearly: number;
  text: string;
  features: string[];
  featured?: boolean;
};

const plans: Plan[] = [
  {
    name: "Free",
    monthly: 0,
    yearly: 0,
    text: "For trying a calmer way to work.",
    features: ["Unlimited focus sessions", "3 soundscapes", "Daily summary"],
  },
  {
    name: "Pro",
    monthly: 8,
    yearly: 6,
    text: "For people who focus for a living.",
    features: ["Everything in Free", "All soundscapes", "Quiet mode for other apps", "Weekly review", "Sync on all devices"],
    featured: true,
  },
  {
    name: "Team",
    monthly: 14,
    yearly: 11,
    text: "For teams that protect deep work together.",
    features: ["Everything in Pro", "Shared focus hours", "Team insights", "Priority support"],
  },
];

function Price({ value }: { value: number }) {
  return (
    <span className="relative inline-flex h-[1.1em] overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block tabular-nums"
        >
          ${value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Pricing() {
  const [yearly, setYearly] = useState(true);

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-6 sm:py-32">
      <SectionHeading
        id="pricing-title"
        eyebrow="Pricing"
        title={
          <>
            Simple plans, <span className="italic text-gradient">no surprises</span>
          </>
        }
        text="Start free. Upgrade when Aeris becomes part of your day."
      />

      <Reveal className="mt-10 flex justify-center">
        <div role="radiogroup" aria-label="Billing period" className="glass relative flex rounded-full p-1">
          {[
            { label: "Monthly", value: false },
            { label: "Yearly", value: true },
          ].map((o) => (
            <button
              key={o.label}
              type="button"
              role="radio"
              aria-checked={yearly === o.value}
              onClick={() => setYearly(o.value)}
              className={`relative rounded-full px-5 py-2 text-sm transition-colors ${yearly === o.value ? "text-ink" : "text-mist"}`}
            >
              {yearly === o.value ? (
                <motion.span
                  layoutId="billing-pill"
                  className="absolute inset-0 rounded-full bg-white"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              ) : null}
              <span className="relative">
                {o.label}
                {o.value ? <span className={yearly ? "text-violet" : "text-lime"}> −25%</span> : null}
              </span>
            </button>
          ))}
        </div>
      </Reveal>

      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        {plans.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08}>
            <div
              className={`relative flex h-full flex-col rounded-3xl p-7 sm:p-8 ${
                p.featured ? "ring-glow bg-gradient-to-b from-violet/20 via-ink-2 to-ink-2 border border-violet/40" : "border border-line bg-ink-2"
              }`}
            >
              {p.featured ? (
                <span className="absolute right-6 top-6 rounded-full bg-lime px-2.5 py-1 text-xs font-medium text-ink">
                  Most popular
                </span>
              ) : null}
              <h3 className="text-lg font-medium text-white">{p.name}</h3>
              <p className="mt-1 text-sm text-soft">{p.text}</p>
              <p className="mt-6 flex items-end gap-1.5">
                <span className="font-display text-6xl leading-none text-white">
                  <Price value={yearly ? p.yearly : p.monthly} />
                </span>
                <span className="pb-1 text-sm text-soft">/ month</span>
              </p>
              <p className="mt-1 h-5 text-xs text-soft">
                {p.monthly === 0 ? "Free forever" : yearly ? `Billed yearly, $${p.yearly * 12}` : "Billed monthly"}
              </p>
              <ul className="mt-7 flex-1 space-y-3 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-mist">
                    <svg viewBox="0 0 16 16" className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden>
                      <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#signup"
                className={`mt-8 block rounded-2xl px-5 py-3 text-center text-sm font-medium transition-transform hover:scale-[1.02] active:scale-[0.98] ${
                  p.featured ? "bg-white text-ink" : "glass text-white"
                }`}
              >
                {p.monthly === 0 ? "Start free" : `Choose ${p.name}`}
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
