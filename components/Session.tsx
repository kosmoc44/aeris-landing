"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";

const steps = [
  { k: "Intention", title: "Set an intention", text: "Write one line about what this session is for. It keeps you honest when distractions knock." },
  { k: "Focus", title: "Press start", text: "Your sound fades in, other apps go quiet, and the timer takes care of the rest." },
  { k: "Break", title: "Rest, for real", text: "When the bell is soft, you actually take the break. Stand up, breathe, look far away." },
  { k: "Review", title: "See what moved", text: "At the end of the day, a short and honest look at where your focus went." },
];

function pad(n: number) {
  return String(Math.max(0, Math.floor(n))).padStart(2, "0");
}

function Device({ step, local }: { step: number; local: number }) {
  const r = 92;
  const c = 2 * Math.PI * r;
  const ring = step === 0 ? 0 : step === 1 ? local : step === 2 ? 1 - local : 1;
  const secs = step === 1 ? 25 * 60 * (1 - local) : step === 2 ? 5 * 60 * (1 - local) : step === 0 ? 25 * 60 : 0;
  const intention = "Draft the launch post";
  const typed = step === 0 ? intention.slice(0, Math.ceil(intention.length * Math.min(1, local * 1.6))) : intention;

  return (
    <div className="relative flex aspect-[4/5] w-[min(62vw,360px)] flex-col justify-between overflow-hidden rounded-[32px] bg-ink p-6 text-paper shadow-[0_40px_80px_-40px_rgb(15_16_13/0.6)] min-[900px]:w-[min(34vw,440px)]">
      <div className="flex items-center justify-between">
        <span className="label text-fog">Aeris · today</span>
        <AnimatePresence mode="wait">
          <motion.span
            key={step}
            className={`label rounded-full px-2.5 py-1 ${step === 2 ? "bg-ember text-ink" : "bg-paper/10 text-paper"}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
          >
            {steps[step].k}
          </motion.span>
        </AnimatePresence>
      </div>

      <div className="relative mx-auto grid size-[62%] place-items-center">
        <svg viewBox="0 0 200 200" className="absolute inset-0 size-full -rotate-90" aria-hidden>
          <circle cx="100" cy="100" r={r} fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="3" />
          <circle
            cx="100"
            cy="100"
            r={r}
            fill="none"
            stroke={step === 2 ? "#ff4f1a" : "#ece8df"}
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={c * (1 - ring)}
          />
        </svg>
        {step === 3 ? (
          <div className="text-center">
            <p className="text-4xl font-medium tracking-tight sm:text-5xl">3h 40m</p>
            <p className="label mt-1 text-fog">focused today*</p>
          </div>
        ) : (
          <div className="text-center">
            <p className="text-4xl font-medium tracking-tight tabular-nums sm:text-5xl min-[900px]:text-6xl">
              {pad(secs / 60)}:{pad(secs % 60)}
            </p>
            <p className="label mt-1 text-fog">{step === 2 ? "break" : "focus"}</p>
          </div>
        )}
      </div>

      <div>
        <p className="label text-fog">This session is for</p>
        <p className="mt-1 min-h-[1.5em] text-lg">
          {typed}
          {step === 0 && <span className="motion-loop ml-0.5 inline-block h-5 w-[2px] translate-y-1 animate-pulse bg-ember" />}
        </p>
      </div>
    </div>
  );
}

// The device stays in place while the four steps scroll past it.
export default function Session() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [state, setState] = useState({ step: 0, local: 0 });
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const p = Math.min(3.999, Math.max(0, v * 4));
    setState({ step: Math.floor(p), local: p - Math.floor(p) });
  });

  return (
    <section id="session" ref={ref} aria-label="How a session works" className="relative px-5 sm:px-8">
      <div className="flex items-center justify-between border-t border-ink/15 pt-3">
        <span className="label">(03) A session</span>
        <span className="label">Start to finish</span>
      </div>

      <div className="grid min-[900px]:grid-cols-2 min-[900px]:gap-10">
        <div className="sticky top-0 z-10 flex h-svh flex-col items-center justify-center gap-14 bg-paper pt-14 min-[900px]:gap-0 min-[900px]:pt-0">
          <div className="relative">
            <Device step={state.step} local={state.local} />
            <div className="absolute -bottom-6 left-0 right-0 h-px bg-ink/15">
              <motion.div className="h-px bg-ink" style={{ width: bar }} />
            </div>
          </div>
          {/* On phones the step text sits under the pinned device. */}
          <div className="relative h-[9.5rem] w-[min(78vw,400px)] min-[900px]:hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={state.step}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="label text-ember">Step 0{state.step + 1}</span>
                <p className="display mt-2 text-[9vw]">{steps[state.step].title}</p>
                <p className="mt-2 text-base leading-relaxed text-ink/70">{steps[state.step].text}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <ol className="relative">
          {steps.map((s, i) => (
            <li key={s.k} className="flex min-h-[60svh] flex-col justify-center py-10 max-[899px]:invisible min-[900px]:min-h-svh">
              <motion.div
                animate={{ opacity: state.step === i ? 1 : 0.2 }}
                transition={{ duration: 0.4 }}
              >
                <span className="label text-ember">Step 0{i + 1}</span>
                <h3 className="display mt-4 text-[14vw] min-[900px]:text-[5.6vw]">{s.title}</h3>
                <p className="mt-6 max-w-[34ch] text-lg leading-relaxed text-ink/70">{s.text}</p>
              </motion.div>
            </li>
          ))}
        </ol>
      </div>
      <p className="label pb-10 text-stone">*Sample figure for this demo page.</p>
    </section>
  );
}
