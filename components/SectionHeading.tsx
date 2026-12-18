import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  text?: string;
  id?: string;
};

export default function SectionHeading({ eyebrow, title, text, id }: Props) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-medium uppercase tracking-[0.22em] text-cyan">{eyebrow}</p>
      <h2 id={id} className="mt-4 font-display text-4xl leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {text ? <p className="mt-5 text-base leading-relaxed text-soft sm:text-lg">{text}</p> : null}
    </Reveal>
  );
}
