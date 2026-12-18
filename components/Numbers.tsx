"use client";

import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

function Count({ to, decimals = 0, suffix = "" }: { to: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduce = useReducedMotion();
  const [v, setV] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, to, { duration: 2, ease: [0.16, 1, 0.3, 1], onUpdate: setV });
    return () => c.stop();
  }, [inView, reduce, to]);
  return (
    <span ref={ref} className="tabular-nums">
      {v.toFixed(decimals)}
      {suffix}
    </span>
  );
}

const stats = [
  { to: 2.4, decimals: 1, suffix: "h", label: "more focused time each week" },
  { to: 38, suffix: "%", label: "fewer switches between apps" },
  { to: 4.8, decimals: 1, suffix: "", label: "average session rating, out of 5" },
];

export default function Numbers() {
  return (
    <section aria-label="Sample numbers" className="px-5 py-24 sm:px-8 sm:py-36">
      <div className="flex items-center justify-between border-t border-ink/15 pt-3">
        <span className="label">(04) In numbers</span>
        <span className="label">Sample figures*</span>
      </div>
      <div className="mt-10 grid gap-y-12 md:grid-cols-3">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            className="md:border-l md:border-ink/15 md:pl-6 md:first:border-l-0 md:first:pl-0"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
          >
            <p className="display text-[28vw] md:text-[12vw]">
              <Count to={s.to} decimals={s.decimals} suffix={s.suffix} />
            </p>
            <p className="mt-4 max-w-[34ch] text-lg text-ink/70">{s.label}</p>
          </motion.div>
        ))}
      </div>
      <p className="label mt-12 text-stone">*Invented numbers for this demo page.</p>
    </section>
  );
}
