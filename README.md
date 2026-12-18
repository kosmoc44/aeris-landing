# Aeris — landing page

A one-page product site for **Aeris**, a fictional focus app. It is a frontend portfolio project: the product, the people in the testimonials and the numbers on the page are invented.

## What's inside

- **WebGL hero** — a hand-written fragment shader (flowing aurora noise) with a soft pointer parallax. It renders at reduced resolution, pauses when off screen or in a background tab, and falls back to a CSS gradient when WebGL is missing.
- **Interactive app preview** — the focus timer really counts down, tasks can be ticked, soundscapes switched.
- **Scroll animations** with [Motion](https://motion.dev): word-by-word headline, reveal on scroll, parallax, animated counters.
- **Sections** — features bento grid with a pointer spotlight, how it works, testimonials marquee, pricing with a monthly / yearly switch, FAQ accordion, early-access form with validation (demo only, nothing is sent).
- **Responsive** from small phones to wide screens, with a mobile menu.
- **Accessible** — semantic landmarks, skip link, keyboard focus styles, ARIA for the accordion, switches and form errors, and `prefers-reduced-motion` support.

## Stack

Next.js (App Router) · React · TypeScript · Tailwind CSS v4 · Motion · WebGL

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```
