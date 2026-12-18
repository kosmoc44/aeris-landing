"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useRef } from "react";
import Orb from "./Orb";
import SplitReveal from "./SplitReveal";
import Magnetic from "./Magnetic";
import Clock from "./Clock";
import { useReady } from "@/lib/ready";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const ready = useReady();
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const leftX = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-18%"]);
  const rightX = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const orbScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.9]);
  const orbY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "25%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const fadeIn = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 14 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 1, ease, delay },
  });

  return (
    <section id="top" ref={ref} className="relative flex min-h-svh flex-col overflow-hidden px-5 pb-6 pt-20 sm:px-8 sm:pt-24">
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{ scale: orbScale, y: orbY }}
        initial={reduce ? false : { opacity: 0, scale: 0.6 }}
        animate={ready ? { opacity: 1, scale: 1 } : undefined}
        transition={{ duration: 1.8, ease, delay: 0.1 }}
      >
        <Orb className="h-full w-full" />
      </motion.div>

      <div className="relative grid grid-cols-2 gap-4 border-t border-ink/15 pt-3 md:grid-cols-4">
        <motion.p className="label" {...fadeIn(0.2)}>
          (Focus OS)
        </motion.p>
        <motion.p className="label hidden md:block" {...fadeIn(0.28)}>
          A quiet workspace
          <br />
          for deep work
        </motion.p>
        <motion.p className="label hidden md:block" {...fadeIn(0.36)}>
          Fictional product
          <br />
          portfolio demo
        </motion.p>
        <motion.p className="label text-right" {...fadeIn(0.44)}>
          Your time <Clock />
        </motion.p>
      </div>

      <h1 className="display relative my-auto py-10 text-[19vw] text-ink sm:text-[17vw] lg:text-[15.5vw]">
        <motion.span className="block" style={{ x: leftX }}>
          <SplitReveal text="Make room" play={ready} stagger={0.08} />
        </motion.span>
        <motion.span className="block text-right" style={{ x: rightX }}>
          <SplitReveal
            text="to think."
            play={ready}
            delay={0.16}
            stagger={0.08}
            wordClassName={(w) => (w === "think." ? "serif-i pr-[0.04em] font-normal" : undefined)}
          />
        </motion.span>
      </h1>

      <motion.div className="relative grid items-end gap-6 md:grid-cols-3" style={{ opacity: fade }}>
        <motion.p className="max-w-[34ch] text-[15px] leading-relaxed text-ink/80 sm:text-base" {...fadeIn(0.7)}>
          Aeris blends focus sessions, adaptive sound and gentle breaks into one calm place, so your best hours go to the work that
          matters.
        </motion.p>
        <motion.a href="#manifesto" className="label hidden items-center justify-center gap-3 md:flex" {...fadeIn(0.8)}>
          <span className="relative block h-10 w-px overflow-hidden bg-ink/15">
            <span className="motion-loop absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_1.8s_ease-in-out_infinite] bg-ink" />
          </span>
          Scroll
        </motion.a>
        <motion.div className="flex flex-wrap items-center gap-3 md:justify-end" {...fadeIn(0.9)}>
          <Magnetic>
            <a
              href="#join"
              data-cursor="Join"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-ink px-6 py-4 text-[15px] font-medium text-paper"
            >
              <span className="absolute inset-0 translate-y-full rounded-full bg-ember transition-transform duration-500 ease-out-expo group-hover:translate-y-0" />
              <span className="relative">Start focusing, free</span>
              <span className="relative inline-block transition-transform duration-500 ease-out-expo group-hover:translate-x-1">→</span>
            </a>
          </Magnetic>
          <a href="#session" className="label underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
            See a session
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
