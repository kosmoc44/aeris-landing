// Small looping illustrations for the feature cards. Pure SVG and CSS, no images.

export function TimerVisual() {
  const r = 70;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative grid size-48 place-items-center sm:size-56">
      <svg viewBox="0 0 160 160" className="absolute inset-0 size-full -rotate-90">
        <circle cx="80" cy="80" r={r} fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="2" />
        <circle
          cx="80"
          cy="80"
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * 0.32}
        />
      </svg>
      <div className="motion-loop absolute inset-0 animate-[spin-slow_12s_linear_infinite]">
        <span className="absolute left-1/2 top-[6px] size-2.5 -translate-x-1/2 rounded-full bg-current" />
      </div>
      <div className="text-center">
        <p className="text-5xl font-medium tracking-tight tabular-nums">25:00</p>
        <p className="label mt-1 opacity-60">focus</p>
      </div>
    </div>
  );
}

export function SoundVisual() {
  return (
    <div className="flex h-40 items-center gap-[5px]" aria-hidden>
      {Array.from({ length: 26 }, (_, i) => (
        <span
          key={i}
          className="motion-loop block h-full w-[5px] origin-center rounded-full bg-current"
          style={{
            animation: `bars ${1.1 + ((i * 7) % 5) * 0.18}s ease-in-out ${-(i * 0.13)}s infinite`,
            opacity: 0.35 + ((i * 3) % 7) / 10,
          }}
        />
      ))}
    </div>
  );
}

export function BreatheVisual() {
  return (
    <div className="relative grid size-48 place-items-center sm:size-56" aria-hidden>
      <span className="absolute inset-0 rounded-full border border-current opacity-20" />
      <span className="motion-loop absolute inset-3 animate-[breathe_6s_ease-in-out_infinite] rounded-full bg-current opacity-90" />
      <span className="label relative mix-blend-difference text-white">breathe</span>
    </div>
  );
}

export function QuietVisual() {
  const items = ["Team chat · 4 new", "Mail · 12 new", "Calendar · moved", "News · 3 alerts"];
  return (
    <div className="w-60 space-y-2 sm:w-72" aria-hidden>
      {items.map((t, i) => (
        <div
          key={t}
          className="flex items-center justify-between rounded-full border border-current/25 px-4 py-2.5 text-sm"
          style={{ opacity: 1 - i * 0.2, transform: `scale(${1 - i * 0.04})` }}
        >
          <span>{t}</span>
          <span className="label opacity-60">held</span>
        </div>
      ))}
      <p className="label pt-2 opacity-70">Delivered after your session</p>
    </div>
  );
}

export function ReviewVisual() {
  const days = [
    ["M", 0.55],
    ["T", 0.8],
    ["W", 0.4],
    ["T", 0.95],
    ["F", 0.7],
    ["S", 0.2],
    ["S", 0.1],
  ] as const;
  return (
    <div className="flex h-44 items-end gap-3" aria-hidden>
      {days.map(([d, v], i) => (
        <div key={i} className="flex h-full flex-col items-center justify-end gap-2">
          <span className="block w-6 rounded-t-full bg-current sm:w-8" style={{ height: `${v * 100}%`, opacity: 0.4 + v * 0.6 }} />
          <span className="label opacity-60">{d}</span>
        </div>
      ))}
    </div>
  );
}
