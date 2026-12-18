import SectionHeading from "./SectionHeading";

// Fictional people and quotes, written for this demo.
const quotes = [
  { name: "Mira Solenne", role: "Product designer (fictional)", text: "The first app that makes focusing feel calm instead of strict." },
  { name: "Theo Varga", role: "Backend engineer (fictional)", text: "Brown noise plus quiet mode is my whole morning now." },
  { name: "Ines Halloway", role: "Writer (fictional)", text: "I finished a draft I had been avoiding for a month." },
  { name: "Ravi Ostrand", role: "Founder (fictional)", text: "The weekly review shows me where my time really goes." },
  { name: "Lena Brightwater", role: "Student (fictional)", text: "Gentle breaks are the reason I don't burn out during exams." },
  { name: "Oskar Venn", role: "Data analyst (fictional)", text: "Simple, beautiful, and it gets out of my way." },
];

function Quote({ q }: { q: (typeof quotes)[number] }) {
  const initials = q.name
    .split(" ")
    .map((p) => p[0])
    .join("");
  return (
    <figure className="w-[300px] shrink-0 rounded-3xl border border-line bg-ink-2 p-6 sm:w-[360px]">
      <blockquote className="text-[15px] leading-relaxed text-mist">“{q.text}”</blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span
          aria-hidden
          className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-violet to-cyan text-xs font-semibold text-ink"
        >
          {initials}
        </span>
        <span>
          <span className="block text-sm font-medium text-white">{q.name}</span>
          <span className="block text-xs text-soft">{q.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  return (
    <section aria-labelledby="love-title" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          id="love-title"
          eyebrow="Kind words"
          title={
            <>
              Loved by people who <span className="italic text-gradient">make things</span>
            </>
          }
          text="These people and quotes are invented for this demo page."
        />
      </div>
      <div
        className="group relative mt-14 overflow-hidden"
        style={{
          maskImage: "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage: "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)",
        }}
      >
        <div className="marquee flex w-max group-hover:[animation-play-state:paused]">
          {[...quotes, ...quotes].map((q, i) => (
            <div key={i} className="pr-4" aria-hidden={i >= quotes.length}>
              <Quote q={q} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
