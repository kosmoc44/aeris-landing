"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import SplitReveal from "./SplitReveal";
import Magnetic from "./Magnetic";

type Errors = Partial<Record<"name" | "email", string>>;

function validate(data: FormData): Errors {
  const e: Errors = {};
  if (String(data.get("name") ?? "").trim().length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.get("email") ?? "").trim())) e.email = "Please enter a valid email.";
  return e;
}

function Field({ id, label, type = "text", placeholder, error, autoComplete }: { id: string; label: string; type?: string; placeholder: string; error?: string; autoComplete: string }) {
  return (
    <div>
      <label htmlFor={id} className="label text-fog">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className={`mt-2 w-full border-b bg-transparent pb-3 text-2xl tracking-tight text-paper outline-none transition-colors placeholder:text-paper/25 focus:border-ember sm:text-3xl ${
          error ? "border-ember" : "border-paper/25"
        }`}
      />
      <AnimatePresence>
        {error && (
          <motion.p id={`${id}-err`} className="mt-2 text-sm text-ember" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Closing() {
  const reduce = useReducedMotion();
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

  return (
    <footer id="join" className="relative overflow-hidden rounded-t-[36px] bg-ink text-paper">
      <div className="grid gap-14 px-5 pb-16 pt-20 sm:px-8 sm:pt-28 md:grid-cols-2">
        <div>
          <span className="label text-fog">(08) Early access</span>
          <h2 className="display mt-6 text-[15vw] md:text-[6.6vw]">
            <SplitReveal text="Make tomorrow" />
            <br />
            <SplitReveal text="your quietest day." delay={0.12} wordClassName={(w) => (w === "quietest" ? "serif-i font-normal text-ember" : undefined)} />
          </h2>
          <p className="mt-8 max-w-[38ch] leading-relaxed text-fog">
            Join the early access list. This is a demo form: it checks what you type, but nothing is sent or stored.
          </p>
        </div>

        <div className="relative min-h-[340px] md:pt-12">
          <AnimatePresence mode="wait" initial={false}>
            {state === "done" ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                role="status"
              >
                <span className="inline-grid size-14 place-items-center rounded-full bg-ember text-2xl text-ink">✓</span>
                <p className="display mt-8 text-6xl">You&apos;re in, {name}.</p>
                <p className="mt-4 max-w-[36ch] text-fog">In a real product you would get an email now. This is a demo, so nothing was sent.</p>
                <button type="button" className="label mt-8 underline underline-offset-4" onClick={() => setState("idle")}>
                  Try again
                </button>
              </motion.div>
            ) : (
              <motion.form key="form" noValidate onSubmit={onSubmit} className="space-y-9" exit={{ opacity: 0, y: -10 }}>
                <Field id="name" label="Your name" placeholder="Ada Lovelace" error={errors.name} autoComplete="name" />
                <Field id="email" label="Email" type="email" placeholder="you@example.com" error={errors.email} autoComplete="email" />
                <div>
                  <label htmlFor="use" className="label text-fog">
                    I&apos;ll use Aeris
                  </label>
                  <select
                    id="use"
                    name="use"
                    className="mt-2 w-full appearance-none border-b border-paper/25 bg-transparent pb-3 text-2xl tracking-tight text-paper outline-none focus:border-ember sm:text-3xl"
                    defaultValue="solo"
                  >
                    <option className="bg-ink" value="solo">On my own</option>
                    <option className="bg-ink" value="small">With a small team</option>
                    <option className="bg-ink" value="big">With a bigger team</option>
                  </select>
                </div>
                <Magnetic>
                  <button
                    type="submit"
                    disabled={state === "sending"}
                    data-cursor="Send"
                    className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-ember px-7 py-4 text-[15px] font-medium text-ink disabled:opacity-70"
                  >
                    <span className="absolute inset-0 translate-y-full rounded-full bg-paper transition-transform duration-500 ease-out-expo group-hover:translate-y-0" />
                    <span className="relative">{state === "sending" ? "Joining…" : "Join early access"}</span>
                    <span className="relative transition-transform duration-500 ease-out-expo group-hover:translate-x-1">→</span>
                  </button>
                </Magnetic>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-paper/15 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <span className="label text-fog">© 2026 Aeris · a fictional product</span>
        <span className="label text-fog">Portfolio demo · Next.js, TypeScript, Tailwind CSS, Motion, Lenis, WebGL</span>
        <a href="#top" className="label hover:text-ember">
          Back to top ↑
        </a>
      </div>

      <motion.p
        aria-hidden
        className="display flex select-none justify-between overflow-hidden px-3 pb-2 text-[31vw] leading-[0.78] text-paper"
        initial={reduce ? false : "hidden"}
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {"AERIS".split("").map((l, i) => (
          <motion.span
            key={i}
            className="inline-block"
            variants={{
              hidden: { y: "100%" },
              show: { y: "0%", transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: i * 0.07 } },
            }}
          >
            {l}
          </motion.span>
        ))}
      </motion.p>
    </footer>
  );
}
