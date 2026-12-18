"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const steps = [
  {
    n: "01",
    title: "Set an intention",
    text: "Write one line about what this session is for. It keeps you honest when distractions knock.",
  },
  {
    n: "02",
    title: "Press start",
    text: "Your sound fades in, other apps go quiet, and the timer takes care of the rest.",
  },
  {
    n: "03",
    title: "Rest and review",
    text: "Take the break you earned. At the end of the day, see what moved forward.",
  },
];

const stats = [
  { value: 2.4, suffix: "h", label: "more focused time a week*", decimals: 1 },
  { value: 38, suffix: "%", label: "fewer context switches*", decimals: 0 },
  { value: 4.8, suffix: "/5", label: "average session rating*", decimals: 1 },
];

function Counter({ to, decimals, suffix }: { to: number; decimals: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduced = useReducedMotion();
  const [val, setVal] = useState(reduced ? to : 0);

  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setVal(v),
    });
    return () => controls.stop();
  }, [inView, reduced, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {val.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title" className="relative scroll-mt-24 border-y border-line bg-ink-2/60 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          id="how-title"
          eyebrow="How it works"
          title={
            <>
              Three steps. <span className="italic text-gradient">Zero setup.</span>
            </>
          }
        />

        <ol className="relative mt-16 grid gap-10 md:grid-cols-3 md:gap-6">
          <div
            aria-hidden
            className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent md:block"
          />
          {steps.map((s, i) => (
            <li key={s.n}>
              <Reveal delay={i * 0.12} className="relative">
                <span className="relative z-10 grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-ink font-mono text-sm text-cyan">
                  {s.n}
                </span>
                <h3 className="mt-6 text-xl font-medium text-white">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-soft">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-20 grid gap-4 sm:grid-cols-3">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="rounded-3xl border border-line bg-white/[0.02] p-7 text-center">
                <p className="font-display text-5xl text-white sm:text-6xl">
                  <Counter to={s.value} decimals={s.decimals} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-sm text-soft">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-4 text-center text-xs text-soft/70">*Sample figures for this demo page.</p>
      </div>
    </section>
  );
}
