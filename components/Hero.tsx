"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import ShaderBackground from "./ShaderBackground";
import AppPreview from "./AppPreview";

const ease = [0.22, 1, 0.36, 1] as const;
const words = ["Deep", "work,", "without", "the", "noise."];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const previewY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -80]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, reduced ? 1 : 0.2]);

  return (
    <section ref={ref} id="top" className="relative isolate overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40">
      <ShaderBackground />

      <motion.div style={{ opacity: fade }} className="relative mx-auto max-w-6xl px-5 text-center sm:px-6">
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="glass mx-auto inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-mist"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
          </span>
          Early access is open
        </motion.p>

        <h1 className="mx-auto mt-7 max-w-4xl font-display text-[clamp(3rem,10vw,7.25rem)] leading-[0.95] tracking-tight text-white">
          {words.map((w, i) => (
            <motion.span
              key={w + i}
              className={`inline-block pr-[0.22em] ${i >= 3 ? "text-gradient italic" : ""}`}
              initial={reduced ? false : { opacity: 0, y: "0.4em", filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.9, delay: 0.1 + i * 0.08, ease }}
            >
              {w}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease }}
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-soft sm:text-lg"
        >
          Aeris is a calm workspace that blends focus sessions, adaptive soundscapes and gentle breaks, so your best
          hours go to the work that matters.
        </motion.p>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a
            href="#signup"
            className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-white px-6 py-3.5 text-[15px] font-medium text-ink transition-transform hover:scale-[1.02] active:scale-[0.98] sm:w-auto"
          >
            Start focusing free
            <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </a>
          <a
            href="#how"
            className="glass inline-flex w-full items-center justify-center rounded-2xl px-6 py-3.5 text-[15px] text-white transition-colors hover:bg-white/10 sm:w-auto"
          >
            See how it works
          </a>
        </motion.div>
      </motion.div>

      <motion.div style={{ y: previewY }} className="relative mx-auto mt-16 max-w-5xl px-4 sm:mt-20 sm:px-6">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.75, ease }}
        >
          <AppPreview />
        </motion.div>
      </motion.div>
    </section>
  );
}
