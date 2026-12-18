"use client";

import { motion, useReducedMotion } from "motion/react";

type Props = {
  text: string;
  className?: string;
  wordClassName?: (word: string, index: number) => string | undefined;
  delay?: number;
  stagger?: number;
  play?: boolean;
  once?: boolean;
};

// Each word rises out of its own mask. Screen readers get the plain sentence.
// The visible wrapper is watched (not the hidden words), so the reveal starts reliably.
export default function SplitReveal({ text, className, wordClassName, delay = 0, stagger = 0.06, play, once = true }: Props) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const controlled = play !== undefined;

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden
        initial={reduce ? false : "hidden"}
        {...(controlled
          ? { animate: play ? "show" : "hidden" }
          : { whileInView: "show", viewport: { once, margin: "-8% 0px" } })}
      >
        {words.map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            <motion.span
              className={`inline-block will-change-transform ${wordClassName?.(w, i) ?? ""}`}
              variants={{
                hidden: { y: "110%", rotate: 4 },
                show: {
                  y: "0%",
                  rotate: 0,
                  transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: delay + i * stagger },
                },
              }}
            >
              {w}
            </motion.span>
            {i < words.length - 1 && "\u00a0"}
          </span>
        ))}
      </motion.span>
    </span>
  );
}
