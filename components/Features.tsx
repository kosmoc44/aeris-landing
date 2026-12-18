"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { BreatheVisual, QuietVisual, ReviewVisual, SoundVisual, TimerVisual } from "./Visuals";
import SplitReveal from "./SplitReveal";

const features = [
  {
    title: "Sessions that fit you",
    text: "Pick a length, or let Aeris learn the rhythm where you do your best work and suggest it.",
    tone: "bg-paper-2 text-ink",
    Visual: TimerVisual,
  },
  {
    title: "Sound that adapts",
    text: "Rain, forest or brown noise that softens as you sink deeper into the work.",
    tone: "bg-ink text-paper",
    Visual: SoundVisual,
  },
  {
    title: "Breaks that are kind",
    text: "A soft cue to stand up and breathe. Never a harsh alarm.",
    tone: "bg-ember text-ink",
    Visual: BreatheVisual,
  },
  {
    title: "Quiet for everything",
    text: "Messages from your other apps wait politely until the session ends.",
    tone: "bg-paper-2 text-ink",
    Visual: QuietVisual,
  },
  {
    title: "An honest week",
    text: "See where your focus went, without streaks, guilt or leaderboards.",
    tone: "bg-ink text-paper",
    Visual: ReviewVisual,
  },
];

function useDesktop() {
  const [desk, setDesk] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const set = () => setDesk(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);
  return desk;
}

function Card({ f, i }: { f: (typeof features)[number]; i: number }) {
  const { Visual } = f;
  return (
    <article
      className={`relative flex min-h-[78svh] w-full shrink-0 flex-col justify-between overflow-hidden rounded-[28px] p-6 sm:p-9 min-[900px]:h-[76svh] min-[900px]:min-h-0 min-[900px]:w-[64vw] ${f.tone}`}
    >
      <div className="flex items-start justify-between gap-6">
        <h3 className="display max-w-[9ch] text-[13vw] min-[900px]:text-[6vw]">{f.title}</h3>
        <span className="label shrink-0 pt-2">
          0{i + 1} / 0{features.length}
        </span>
      </div>
      <div className="flex flex-col-reverse gap-10 min-[900px]:flex-row min-[900px]:items-end min-[900px]:justify-between">
        <p className="max-w-[30ch] text-base leading-relaxed opacity-80 sm:text-lg">{f.text}</p>
        <div className="self-center min-[900px]:self-end">
          <Visual />
        </div>
      </div>
    </article>
  );
}

// On wide screens the cards slide sideways while you scroll down.
// On phones they simply stack.
export default function Features() {
  const desk = useDesktop();
  const reduce = useReducedMotion();
  const pin = desk && !reduce;
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);

  useEffect(() => {
    if (!pin || !track.current) return;
    const measure = () => {
      if (track.current) setDist(track.current.scrollWidth - window.innerWidth);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [pin]);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const intro = (
    <div className="flex shrink-0 flex-col justify-between gap-10 min-[900px]:h-[76svh] min-[900px]:w-[34vw]">
      <span className="label">(02) Features</span>
      <h2 className="display text-[15vw] min-[900px]:text-[6.2vw]">
        <SplitReveal text="Five quiet tools." />
        <br />
        <SplitReveal text="One flow." delay={0.15} wordClassName={(w) => (w === "One" ? "serif-i font-normal text-ember" : undefined)} />
      </h2>
      <p className="max-w-[32ch] leading-relaxed text-ink/70">
        Aeris removes the small frictions that pull you out of focus, and keeps what you need within reach.
      </p>
    </div>
  );

  if (!pin) {
    return (
      <section id="features" ref={section} aria-label="Features" className="px-5 py-24 sm:px-8">
        {intro}
        <div className="mt-12 space-y-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={reduce ? false : { opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <Card f={f} i={i} />
            </motion.div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section id="features" ref={section} aria-label="Features" className="relative h-[460vh]">
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden">
        <motion.div ref={track} style={{ x }} className="flex w-max items-center gap-6 px-8 will-change-transform">
          {intro}
          {features.map((f, i) => (
            <Card key={f.title} f={f} i={i} />
          ))}
        </motion.div>
        <div className="absolute inset-x-8 bottom-6 h-px bg-ink/15">
          <motion.div className="h-px bg-ink" style={{ width: bar }} />
        </div>
      </div>
    </section>
  );
}
