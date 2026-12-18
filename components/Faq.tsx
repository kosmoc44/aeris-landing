"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const items = [
  {
    q: "Is Aeris a real product?",
    a: "No. Aeris is a fictional product made for a frontend portfolio. The page shows design, animation and layout work; nothing here can be bought.",
  },
  {
    q: "Which devices does it work on?",
    a: "In this story Aeris runs on the web, macOS, Windows, iOS and Android, and sessions sync between them.",
  },
  {
    q: "Do I need headphones for the soundscapes?",
    a: "They sound best with headphones, but every soundscape is mixed to work on laptop speakers too.",
  },
  {
    q: "Can I cancel any time?",
    a: "Yes. Plans can be changed or cancelled from settings, and the free plan stays free.",
  },
  {
    q: "What happens to my data?",
    a: "Sessions and notes stay on your devices by default. Sync is end-to-end encrypted and you can export everything.",
  },
];

function Item({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <div className="border-b border-line">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={id}
          className="flex w-full items-center justify-between gap-6 py-6 text-left text-base text-white sm:text-lg"
        >
          {q}
          <span
            aria-hidden
            className={`relative grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line transition-transform duration-300 ${
              open ? "rotate-45 bg-white/10" : ""
            }`}
          >
            <span className="absolute h-px w-3 bg-white" />
            <span className="absolute h-3 w-px bg-white" />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={id}
            role="region"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pb-6 leading-relaxed text-soft">{a}</p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" aria-labelledby="faq-title" className="mx-auto max-w-3xl scroll-mt-24 px-5 py-24 sm:px-6 sm:py-32">
      <SectionHeading id="faq-title" eyebrow="FAQ" title="Questions, answered" />
      <Reveal className="mt-12 border-t border-line">
        {items.map((it, i) => (
          <Item key={it.q} {...it} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
        ))}
      </Reveal>
    </section>
  );
}
