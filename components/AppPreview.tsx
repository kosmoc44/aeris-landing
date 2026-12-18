"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

const SESSION = 25 * 60;
const sounds = ["Rain", "Forest", "Café", "Brown noise"];

function format(s: number) {
  const m = Math.floor(s / 60)
    .toString()
    .padStart(2, "0");
  const sec = (s % 60).toString().padStart(2, "0");
  return `${m}:${sec}`;
}

/** An interactive mock of the app: the timer really runs, tasks can be ticked, sounds switched. */
export default function AppPreview() {
  const reduced = useReducedMotion();
  const [left, setLeft] = useState(SESSION - 7 * 60 - 12);
  const [running, setRunning] = useState(true);
  const [sound, setSound] = useState(0);
  const [tasks, setTasks] = useState([
    { label: "Draft the Q3 product brief", done: true },
    { label: "Review onboarding flow", done: false },
    { label: "Reply to design feedback", done: false },
  ]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setLeft((s) => (s > 0 ? s - 1 : SESSION)), 1000);
    return () => clearInterval(id);
  }, [running]);

  const progress = 1 - left / SESSION;
  const r = 84;
  const c = 2 * Math.PI * r;

  return (
    <div className="glass ring-glow relative overflow-hidden rounded-[28px] p-2 sm:p-3">
      {/* window bar */}
      <div className="flex items-center gap-1.5 px-3 pb-3 pt-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="ml-3 text-xs text-soft">Aeris — Today</span>
      </div>

      <div className="grid gap-2 rounded-[22px] bg-ink/70 p-2 sm:gap-3 sm:p-3 md:grid-cols-[1fr_1.3fr_1fr]">
        {/* tasks */}
        <div className="order-2 rounded-2xl border border-line bg-white/[0.02] p-4 text-left md:order-1">
          <p className="text-xs uppercase tracking-[0.18em] text-soft">Today</p>
          <ul className="mt-3 space-y-1.5">
            {tasks.map((t, i) => (
              <li key={t.label}>
                <button
                  type="button"
                  onClick={() => setTasks((all) => all.map((x, j) => (j === i ? { ...x, done: !x.done } : x)))}
                  className="flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left text-sm transition-colors hover:bg-white/5"
                  aria-pressed={t.done}
                >
                  <span
                    className={`grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-colors ${
                      t.done ? "border-lime bg-lime text-ink" : "border-white/20"
                    }`}
                  >
                    {t.done ? (
                      <svg viewBox="0 0 16 16" className="h-3 w-3" aria-hidden>
                        <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.2" />
                      </svg>
                    ) : null}
                  </span>
                  <span className={t.done ? "text-soft line-through" : "text-mist"}>{t.label}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-4 rounded-xl bg-white/[0.04] p-3">
            <p className="text-xs text-soft">Focused this week</p>
            <div className="mt-2 flex h-14 items-end gap-1.5" aria-hidden>
              {[40, 65, 52, 80, 70, 30, 12].map((h, i) => (
                <motion.span
                  key={i}
                  className="flex-1 rounded-sm bg-gradient-to-t from-violet/40 to-violet"
                  initial={reduced ? false : { height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 1 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  style={reduced ? { height: `${h}%` } : undefined}
                />
              ))}
            </div>
          </div>
        </div>

        {/* timer */}
        <div className="order-1 flex flex-col items-center justify-center rounded-2xl border border-line bg-gradient-to-b from-white/[0.05] to-transparent p-6 md:order-2">
          <div className="relative h-52 w-52">
            <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90" aria-hidden>
              <defs>
                <linearGradient id="timer-g" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#8b7bff" />
                  <stop offset="1" stopColor="#5ce1e6" />
                </linearGradient>
              </defs>
              <circle cx="100" cy="100" r={r} fill="none" stroke="rgb(255 255 255 / 0.07)" strokeWidth="10" />
              <circle
                cx="100"
                cy="100"
                r={r}
                fill="none"
                stroke="url(#timer-g)"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={c}
                strokeDashoffset={c * (1 - progress)}
                style={{ transition: "stroke-dashoffset 1s linear" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-mono text-4xl tabular-nums tracking-tight text-white" aria-live="off">
                {format(left)}
              </span>
              <span className="mt-1 text-xs text-soft">{running ? "Focus session" : "Paused"}</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setRunning((v) => !v)}
            className="mt-5 rounded-full bg-white px-5 py-2 text-sm font-medium text-ink transition-transform hover:scale-[1.04] active:scale-95"
          >
            {running ? "Pause" : "Resume"}
          </button>
        </div>

        {/* soundscape */}
        <div className="order-3 rounded-2xl border border-line bg-white/[0.02] p-4 text-left">
          <p className="text-xs uppercase tracking-[0.18em] text-soft">Soundscape</p>
          <div className="mt-4 flex h-16 items-center justify-between gap-1" aria-hidden>
            {Array.from({ length: 22 }).map((_, i) => (
              <motion.span
                key={i}
                className="w-1 rounded-full bg-cyan/80"
                animate={
                  running && !reduced
                    ? { height: [8, 18 + ((i * 37) % 40), 10 + ((i * 13) % 20), 8] }
                    : { height: 8 }
                }
                transition={{ duration: 1.6 + (i % 5) * 0.2, repeat: Infinity, ease: "easeInOut", delay: i * 0.05 }}
              />
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-1.5" role="radiogroup" aria-label="Soundscape">
            {sounds.map((s, i) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={sound === i}
                onClick={() => setSound(i)}
                className="relative rounded-xl px-3 py-2 text-sm text-mist"
              >
                {sound === i ? (
                  <motion.span
                    layoutId="sound-pill"
                    className="absolute inset-0 rounded-xl bg-white/10"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                ) : null}
                <span className="relative">{s}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
