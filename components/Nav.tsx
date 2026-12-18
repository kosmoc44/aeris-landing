"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import type Lenis from "lenis";
import SoundToggle from "./SoundToggle";

const links = [
  { href: "#manifesto", label: "Idea" },
  { href: "#features", label: "Features" },
  { href: "#session", label: "Session" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

function lenis() {
  return (window as unknown as { __lenis?: Lenis }).__lenis;
}

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) lenis()?.stop();
    else lenis()?.start();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 text-[#f0ece4] mix-blend-difference">
        <nav aria-label="Main" className="flex items-center justify-between px-5 py-5 sm:px-8">
          <a href="#top" className="flex items-center gap-2 text-[15px] font-semibold tracking-tight" aria-label="Aeris home">
            <span className="inline-block size-3 rounded-full bg-current" />
            Aeris
          </a>
          <ul className="hidden items-center gap-7 md:flex">
            {links.map((l, i) => (
              <li key={l.href}>
                <a href={l.href} className="group label flex gap-1.5 opacity-90 transition-opacity hover:opacity-100">
                  <span className="opacity-50">0{i + 1}</span>
                  <span className="relative">
                    {l.label}
                    <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 ease-out-expo group-hover:origin-left group-hover:scale-x-100" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-6">
            <SoundToggle />
            <a href="#join" className="label hidden rounded-full border border-current px-4 py-2 transition-colors hover:bg-[#f0ece4] hover:text-black md:inline-block">
              Early access
            </a>
            <button
              type="button"
              className="label md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              Menu
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[70] flex flex-col bg-ink px-5 pb-8 pt-5 text-paper md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-[15px] font-semibold tracking-tight">
                <span className="inline-block size-3 rounded-full bg-ember" />
                Aeris
              </span>
              <button type="button" className="label" onClick={() => setOpen(false)}>
                Close
              </button>
            </div>
            <ul className="mt-auto space-y-1">
              {[...links, { href: "#join", label: "Early access" }].map((l, i) => (
                <li key={l.href} className="overflow-hidden">
                  <motion.a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="display flex items-baseline gap-3 pb-[0.12em] pt-1 text-[15vw]"
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.25 + i * 0.06 }}
                  >
                    <span className="label text-stone">0{i + 1}</span>
                    {l.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <p className="label mt-8 text-stone">A fictional product · portfolio demo</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
