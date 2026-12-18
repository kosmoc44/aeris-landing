"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import type Lenis from "lenis";
import { setReady } from "@/lib/ready";

const lenis = () => (window as unknown as { __lenis?: Lenis }).__lenis;

// A short count-up, then the curtain lifts and the hero plays its entrance.
export default function Preloader() {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (reduce) {
      setDone(true);
      setReady();
      return;
    }
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    lenis()?.stop();
    document.documentElement.style.overflow = "hidden";
    const start = performance.now();
    const total = 1500;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / total);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else
        setTimeout(() => {
          setDone(true);
          document.documentElement.style.overflow = "";
          lenis()?.start();
          setTimeout(setReady, 350);
        }, 250);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.style.overflow = "";
      lenis()?.start();
    };
  }, [reduce]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[80] flex flex-col justify-between bg-ink p-5 text-paper sm:p-8"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden
        >
          <div className="flex justify-between">
            <span className="label text-fog">Aeris — focus, quietly</span>
            <span className="label text-fog">Loading</span>
          </div>
          <div className="flex items-end justify-between">
            <span className="serif-i text-3xl text-fog sm:text-5xl">make room to think</span>
            <span className="display text-[28vw] leading-none tabular-nums sm:text-[18vw]">
              {count}
              <span className="text-ember">.</span>
            </span>
          </div>
          <div className="absolute bottom-0 left-0 h-[3px] bg-ember" style={{ width: `${count}%` }} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
