"use client";

import { useEffect, useRef, useState } from "react";

const SRC = "/audio/aeris-drift.mp3";
const VOLUME = 0.32;

/** Quiet looped music. Nothing loads or plays until the visitor presses the button. */
export default function SoundToggle() {
  const audio = useRef<HTMLAudioElement | null>(null);
  const fade = useRef<number | null>(null);
  const [on, setOn] = useState(false);

  useEffect(() => () => {
    if (fade.current) cancelAnimationFrame(fade.current);
    audio.current?.pause();
  }, []);

  const ramp = (el: HTMLAudioElement, to: number, ms: number, done?: () => void) => {
    if (fade.current) cancelAnimationFrame(fade.current);
    const from = el.volume;
    const start = performance.now();
    const step = (now: number) => {
      const k = Math.min(1, (now - start) / ms);
      el.volume = from + (to - from) * k;
      if (k < 1) fade.current = requestAnimationFrame(step);
      else done?.();
    };
    fade.current = requestAnimationFrame(step);
  };

  const toggle = () => {
    if (!audio.current) {
      const el = new Audio(SRC);
      el.loop = true;
      el.preload = "auto";
      el.volume = 0;
      audio.current = el;
    }
    const el = audio.current;
    if (on) {
      setOn(false);
      ramp(el, 0, 600, () => el.pause());
    } else {
      setOn(true);
      el.play().then(() => ramp(el, VOLUME, 1600)).catch(() => setOn(false));
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? "Turn music off" : "Turn music on"}
      className="label flex items-center gap-2 opacity-90 transition-opacity hover:opacity-100"
    >
      <span aria-hidden className="flex h-3 items-end gap-[2px]">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={`w-[2px] rounded-full bg-current ${on ? "sound-bar" : ""}`}
            style={{ height: on ? undefined : "3px", animationDelay: `${i * 0.18}s` }}
          />
        ))}
      </span>
      Sound {on ? "on" : "off"}
    </button>
  );
}
