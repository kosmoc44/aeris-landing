"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const faqs = [
  { q: "Is Aeris a real product?", a: "No. Aeris is a fictional product made for a frontend portfolio. The page shows design, animation and layout work; nothing here can be bought." },
  { q: "Which devices does it work on?", a: "In this story: laptop, phone and tablet, with sessions that move between them. This page itself works on any modern browser." },
  { q: "Do I need headphones?", a: "No. The soundscapes are mixed to sound good on speakers too, though headphones help in a busy room." },
  { q: "Can I cancel any time?", a: "Yes. Plans are month to month or yearly, and you can stop whenever you like." },
  { q: "What happens to my data?", a: "In this demo, nothing: the form at the bottom checks what you type but never sends or stores it." },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" aria-labelledby="faq-title" className="grid gap-10 px-5 py-24 sm:px-8 sm:py-32 md:grid-cols-[1fr_1.6fr]">
      <div>
        <span className="label">(07) Questions</span>
        <h2 id="faq-title" className="display mt-6 text-[15vw] md:text-[6vw]">
          Asked, <span className="serif-i font-normal">answered.</span>
        </h2>
      </div>
      <div className="border-t border-ink/15">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q} className="border-b border-ink/15">
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="group flex w-full items-center justify-between gap-6 py-6 text-left text-xl font-medium tracking-tight sm:text-2xl"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="label text-stone">0{i + 1}</span>
                    <span className="transition-transform duration-500 ease-out-expo group-hover:translate-x-2">{f.q}</span>
                  </span>
                  <span
                    aria-hidden
                    className={`relative grid size-10 shrink-0 place-items-center rounded-full border transition-colors duration-300 ${
                      isOpen ? "border-ember bg-ember" : "border-ink/20"
                    }`}
                  >
                    <span className="absolute h-px w-3.5 bg-ink" />
                    <span className={`absolute h-3.5 w-px bg-ink transition-transform duration-300 ${isOpen ? "scale-y-0" : ""}`} />
                  </span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`faq-${i}`}
                    role="region"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-[56ch] pb-7 pl-10 text-lg leading-relaxed text-ink/70">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
