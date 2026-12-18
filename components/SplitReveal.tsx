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
export default function SplitReveal({ text, className, wordClassName, delay = 0, stagger = 0.06, play, once = true }: Props) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const controlled = play !== undefined;

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            <motion.span
              className={`inline-block will-change-transform ${wordClassName?.(w, i) ?? ""}`}
              initial={reduce ? false : { y: "110%", rotate: 4 }}
              {...(controlled
                ? { animate: play ? { y: "0%", rotate: 0 } : undefined }
                : { whileInView: { y: "0%", rotate: 0 }, viewport: { once, margin: "-8% 0px" } })}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: delay + i * stagger }}
            >
              {w}
            </motion.span>
            {i < words.length - 1 && "\u00a0"}
          </span>
        ))}
      </span>
    </span>
  );
}
