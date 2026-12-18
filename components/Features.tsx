"use client";

import { useRef } from "react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const features = [
  {
    title: "Focus sessions that fit you",
    text: "Pick a length, or let Aeris learn the rhythm where you do your best work and suggest it.",
    icon: "M12 6v6l4 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
    wide: true,
  },
  {
    title: "Adaptive soundscapes",
    text: "Rain, forest or brown noise that softens as your session goes deeper.",
    icon: "M9 18V5l12-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zm12-2a3 3 0 11-6 0 3 3 0 016 0z",
  },
  {
    title: "Gentle breaks",
    text: "A soft cue to stand up, stretch and breathe, never a harsh alarm.",
    icon: "M4.5 12.5l3 3 7-7M20 12a8 8 0 11-16 0 8 8 0 0116 0z",
  },
  {
    title: "Quiet mode for everything",
    text: "Notifications from your other apps wait politely until the session ends.",
    icon: "M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M3 3l18 18",
  },
  {
    title: "On every device",
    text: "Start a session on your laptop and finish it on your phone. Everything stays in sync.",
    icon: "M4 5h16v10H4zM2 19h20M9 15v4m6-4v4",
  },
  {
    title: "An honest weekly review",
    text: "See where your focus went, without streaks, guilt or leaderboards.",
    icon: "M4 19V9m6 10V5m6 14v-7m4 7H2",
    full: true,
  },
];

function Card({ f, i }: { f: (typeof features)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);

  // A soft light follows the pointer inside each card
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const b = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - b.left}px`);
    el.style.setProperty("--y", `${e.clientY - b.top}px`);
  };

  return (
    <Reveal delay={i * 0.06} className={"full" in f && f.full ? "md:col-span-3" : "wide" in f && f.wide ? "md:col-span-2" : ""}>
      <div
        ref={ref}
        onPointerMove={onMove}
        className="group relative h-full overflow-hidden rounded-3xl border border-line bg-ink-2 p-7 transition-colors hover:border-white/15 sm:p-8"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(380px circle at var(--x, 50%) var(--y, 50%), rgb(139 123 255 / 0.16), transparent 60%)",
          }}
        />
        <div className="relative">
          <span className="grid h-11 w-11 place-items-center rounded-2xl border border-line bg-white/[0.04] text-cyan">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d={f.icon} />
            </svg>
          </span>
          <h3 className="mt-6 text-xl font-medium tracking-tight text-white">{f.title}</h3>
          <p className="mt-2 max-w-md leading-relaxed text-soft">{f.text}</p>
        </div>
      </div>
    </Reveal>
  );
}

export default function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-6 sm:py-32">
      <SectionHeading
        id="features-title"
        eyebrow="Features"
        title={
          <>
            Everything you need to <span className="italic text-gradient">stay in flow</span>
          </>
        }
        text="Aeris removes the small frictions that pull you out of focus, and keeps the tools you need within reach."
      />
      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {features.map((f, i) => (
          <Card key={f.title} f={f} i={i} />
        ))}
      </div>
    </section>
  );
}
