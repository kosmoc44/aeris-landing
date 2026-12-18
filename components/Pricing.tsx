"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import SplitReveal from "./SplitReveal";

const plans = [
  { name: "Free", note: "For trying a calmer way to work.", m: 0, y: 0, items: ["Unlimited sessions", "3 soundscapes", "Daily summary"], cta: "Start free" },
  {
    name: "Pro",
    note: "For people who focus for a living.",
    m: 8,
    y: 6,
    items: ["Everything in Free", "All soundscapes", "Quiet mode for other apps", "Weekly review", "Sync on every device"],
    cta: "Choose Pro",
    hot: true,
  },
  { name: "Team", note: "For teams that protect deep work together.", m: 14, y: 11, items: ["Everything in Pro", "Shared focus hours", "Team insights", "Priority support"], cta: "Choose Team" },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(true);

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="px-5 py-24 sm:px-8 sm:py-36">
      <div className="flex items-center justify-between border-t border-ink/15 pt-3">
        <span className="label">(06) Pricing</span>
        <span className="label">Demo prices, nothing to buy</span>
      </div>

      <div className="mt-10 flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <h2 id="pricing-title" className="display text-[15vw] md:text-[8vw]">
          <SplitReveal text="Simple plans." />
          <br />
          <SplitReveal text="No surprises." delay={0.12} wordClassName={(w) => (w === "surprises." ? "serif-i font-normal" : undefined)} />
        </h2>

        <div role="radiogroup" aria-label="Billing period" className="relative flex w-fit rounded-full border border-ink/20 p-1">
          {[
            { v: false, l: "Monthly" },
            { v: true, l: "Yearly −25%" },
          ].map((o) => (
            <button
              key={o.l}
              type="button"
              role="radio"
              aria-checked={yearly === o.v}
              onClick={() => setYearly(o.v)}
              className={`label relative z-10 rounded-full px-5 py-3 transition-colors ${yearly === o.v ? "text-paper" : "text-ink"}`}
            >
              {yearly === o.v && (
                <motion.span layoutId="billing-pill" className="absolute inset-0 -z-10 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
              )}
              {o.l}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-14 grid gap-4 md:grid-cols-3 md:gap-0">
        {plans.map((p, i) => {
          const price = yearly ? p.y : p.m;
          return (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
              className={`flex flex-col rounded-[28px] p-6 sm:p-8 md:rounded-none md:first:rounded-l-[28px] md:last:rounded-r-[28px] ${
                p.hot ? "bg-ember text-ink" : "border border-ink/15 md:border-r-0 md:last:border-r"
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-medium tracking-tight">{p.name}</h3>
                {p.hot && <span className="label rounded-full bg-ink px-2.5 py-1 text-paper">Most chosen</span>}
              </div>
              <p className={`mt-2 ${p.hot ? "text-ink/75" : "text-ink/60"}`}>{p.note}</p>

              <div className="mt-10 flex items-end gap-2">
                <span className="display text-[22vw] md:text-[7vw]">$</span>
                <span className="relative inline-block h-[0.86em] overflow-hidden pr-[0.06em] display text-[22vw] md:text-[7vw]">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={price}
                      className="block"
                      initial={{ y: "100%" }}
                      animate={{ y: "0%" }}
                      exit={{ y: "-100%" }}
                      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {price}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <span className="label mb-2">/ month</span>
              </div>
              <p className="label mt-2 opacity-70">{price === 0 ? "Free forever" : yearly ? `Billed yearly, $${price * 12}` : "Billed monthly"}</p>

              <ul className={`mt-8 flex-1 divide-y ${p.hot ? "divide-ink/20" : "divide-ink/10"}`}>
                {p.items.map((it) => (
                  <li key={it} className="flex items-center gap-3 py-3">
                    <span aria-hidden className={`size-1.5 rounded-full ${p.hot ? "bg-ink" : "bg-ember"}`} />
                    {it}
                  </li>
                ))}
              </ul>

              <a
                href="#join"
                className={`group mt-8 flex items-center justify-between rounded-full px-6 py-4 font-medium transition-colors ${
                  p.hot ? "bg-ink text-paper hover:bg-paper hover:text-ink" : "border border-ink/20 hover:bg-ink hover:text-paper"
                }`}
              >
                {p.cta}
                <span className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1">→</span>
              </a>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
