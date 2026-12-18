"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import Reveal from "./Reveal";

type Errors = Partial<Record<"name" | "email", string>>;

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  if (name.length < 2) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Please enter a valid email.";
  return errors;
}

export default function Signup() {
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [name, setName] = useState("");

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length) return;
    setName(String(data.get("name")).trim().split(" ")[0]);
    setState("sending");
    // Demo only: nothing is sent anywhere.
    setTimeout(() => setState("done"), 900);
  };

  const field =
    "w-full rounded-2xl border bg-white/[0.04] px-4 py-3.5 text-[15px] text-white placeholder:text-soft/60 outline-none transition-colors focus:border-violet focus:bg-white/[0.06]";

  return (
    <section id="signup" aria-labelledby="signup-title" className="relative scroll-mt-24 px-4 pb-24 sm:px-6 sm:pb-32">
      <Reveal className="relative mx-auto max-w-5xl overflow-hidden rounded-[32px] border border-line bg-ink-2">
        <div aria-hidden className="hero-fallback absolute inset-0 opacity-60" />
        <div className="relative grid gap-10 p-7 sm:p-12 md:grid-cols-2 md:items-center">
          <div>
            <h2 id="signup-title" className="font-display text-4xl leading-[1.05] text-white sm:text-5xl">
              Make tomorrow your <span className="italic text-gradient">quietest day</span>
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-soft">
              Join the early access list. This is a demo form: it checks what you type, but nothing is sent or stored.
            </p>
          </div>

          <div className="relative min-h-[300px]">
            <AnimatePresence mode="wait" initial={false}>
              {state === "done" ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="glass flex h-full min-h-[300px] flex-col items-center justify-center rounded-3xl p-8 text-center"
                  role="status"
                >
                  <motion.svg viewBox="0 0 52 52" className="h-14 w-14 text-lime" aria-hidden>
                    <motion.circle
                      cx="26"
                      cy="26"
                      r="24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.6 }}
                    />
                    <motion.path
                      d="M15 27l7 7 15-15"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.4, delay: 0.5 }}
                    />
                  </motion.svg>
                  <p className="mt-5 text-xl text-white">You&apos;re on the list, {name}!</p>
                  <p className="mt-2 text-sm text-soft">Just kidding, it&apos;s a demo. Nothing was sent.</p>
                  <button
                    type="button"
                    onClick={() => setState("idle")}
                    className="mt-6 rounded-xl px-4 py-2 text-sm text-mist underline-offset-4 hover:underline"
                  >
                    Try again
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  noValidate
                  onSubmit={onSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="glass space-y-4 rounded-3xl p-5 sm:p-6"
                >
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm text-mist">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      autoComplete="name"
                      placeholder="Your name"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      className={`${field} ${errors.name ? "border-rose-400/70" : "border-line"}`}
                    />
                    {errors.name ? (
                      <p id="name-error" className="mt-1.5 text-xs text-rose-300">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm text-mist">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      className={`${field} ${errors.email ? "border-rose-400/70" : "border-line"}`}
                    />
                    {errors.email ? (
                      <p id="email-error" className="mt-1.5 text-xs text-rose-300">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                  <div>
                    <label htmlFor="team" className="mb-1.5 block text-sm text-mist">
                      I&apos;ll use Aeris
                    </label>
                    <select id="team" name="team" defaultValue="solo" className={`${field} border-line appearance-none`}>
                      <option value="solo" className="bg-ink">
                        On my own
                      </option>
                      <option value="small" className="bg-ink">
                        With a small team (2–10)
                      </option>
                      <option value="large" className="bg-ink">
                        With a bigger team (10+)
                      </option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    disabled={state === "sending"}
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3.5 text-[15px] font-medium text-ink transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70"
                  >
                    {state === "sending" ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink" aria-hidden />
                        Joining…
                      </>
                    ) : (
                      "Join early access"
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
