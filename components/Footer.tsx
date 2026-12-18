import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-10 text-sm text-soft sm:flex-row sm:px-6">
        <div className="flex items-center gap-2.5">
          <Logo size={22} />
          <span className="text-white">Aeris</span>
          <span className="text-soft/70">· a fictional product</span>
        </div>
        <p className="text-center text-soft/80">
          Portfolio demo built with Next.js, TypeScript, Tailwind CSS, Motion and WebGL.
        </p>
      </div>
    </footer>
  );
}
