"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

const TEXT =
  "Your attention is the most valuable thing you own. Most software is built to *take* it. Aeris is built to give it *back:* one quiet place to start, stay, and *finish* the work that matters.";

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const accent = word.startsWith("*");
  const clean = word.replaceAll("*", "");
  return (
    <motion.span style={{ opacity }} className={accent ? "serif-i text-ember" : undefined}>
      {clean}{" "}
    </motion.span>
  );
}

// The paragraph lights up word by word as you scroll through it.
export default function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = TEXT.split(" ");

  return (
    <section id="manifesto" aria-label="Why Aeris" className="relative bg-ink px-5 py-28 text-paper sm:px-8 sm:py-44">
      <div className="mb-14 flex items-center justify-between border-t border-paper/15 pt-3">
        <span className="label text-fog">(01) The idea</span>
        <span className="label text-fog">Less noise, more work</span>
      </div>
      <p ref={ref} className="max-w-[22ch] text-[9.5vw] font-medium leading-[1.02] tracking-[-0.04em] sm:text-[6.4vw] lg:text-[5.4vw]">
        <span className="sr-only">{TEXT.replaceAll("*", "")}</span>
        <span aria-hidden>
          {words.map((w, i) => {
            const start = i / words.length;
            return <Word key={i} word={w} progress={scrollYProgress} range={[start, start + 1 / words.length]} />;
          })}
        </span>
      </p>
    </section>
  );
}
