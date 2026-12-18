"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { useRef } from "react";

const quotes = [
  { q: "The first app that makes focus feel calm, not strict.", n: "Mira Solenne" },
  { q: "Brown noise plus quiet mode is my whole morning now.", n: "Theo Varga" },
  { q: "I finished a draft I had avoided for a month.", n: "Ines Halloway" },
  { q: "It shows me where my time really goes.", n: "Ravi Ostrand" },
  { q: "Simple, beautiful, and it gets out of my way.", n: "Oskar Venn" },
];

function wrap(min: number, max: number, v: number) {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
}

// A row that drifts on its own and speeds up with your scroll.
function Row({ base, items }: { base: number; items: typeof quotes }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(vel, [-1500, 0, 1500], [-4, 0, 4], { clamp: false });
  const dir = useRef(1);
  const tx = useTransform(x, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let move = dir.current * base * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    move += dir.current * move * Math.abs(f);
    x.set(x.get() + move);
  });

  const list = [...items, ...items];
  return (
    <div className="overflow-hidden py-[0.12em] text-[11vw] md:text-[6.5vw]">
      <motion.div className="flex w-max gap-14 pr-14" style={{ x: tx }}>
        {list.map((t, i) => (
          <figure key={i} className="flex shrink-0 items-baseline gap-5" aria-hidden={i >= items.length}>
            <blockquote className="serif-i whitespace-nowrap text-[1em] leading-[1.15]">“{t.q}”</blockquote>
            <figcaption className="label whitespace-nowrap text-stone">
              {t.n} <span className="text-ember">(fictional)</span>
            </figcaption>
            <span aria-hidden className="ml-6 inline-block size-3 self-center rounded-full bg-ember" />
          </figure>
        ))}
      </motion.div>
    </div>
  );
}

export default function Voices() {
  return (
    <section aria-label="What people say" className="overflow-hidden py-20 sm:py-28">
      <div className="mb-12 flex items-center justify-between border-t border-ink/15 px-5 pt-3 sm:px-8">
        <span className="label">(05) Kind words</span>
        <span className="label">People and quotes are invented</span>
      </div>
      <div className="space-y-6">
        <Row base={-2.2} items={quotes.slice(0, 3)} />
        <Row base={2.2} items={quotes.slice(2)} />
      </div>
    </section>
  );
}
