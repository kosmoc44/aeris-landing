# Aeris — landing page

A one-page product site for **Aeris**, a fictional focus app. It is a frontend portfolio project: the product, the people in the quotes and the numbers on the page are invented.

## What's inside

- **Intro loader** — a count-up curtain that hands off to the hero entrance.
- **WebGL orb** — a hand-written fragment shader draws a soft, breathing sphere. Its edge wobbles with noise, leans toward the pointer, and the light follows the pointer. It renders at a capped pixel ratio, pauses off screen, and falls back to a CSS gradient without WebGL.
- **Smooth scrolling** with [Lenis](https://lenis.dev) and scroll-linked animation with [Motion](https://motion.dev):
  - hero headline that splits apart while the orb grows,
  - a manifesto paragraph that lights up word by word,
  - a pinned section where feature cards slide sideways as you scroll down (stacked cards on phones),
  - a sticky product mock that walks through a focus session step by step,
  - quote rows that drift on their own and speed up with scroll velocity,
  - counters, masked word reveals and a footer wordmark that rises letter by letter.
- **Sound** — an optional, quiet looped soundtrack behind a small Sound on / off button. Nothing loads or plays until the visitor presses it; the volume fades in and out.
- **Type** — [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque) (condensed, high optical size) for headlines and text, [Newsreader](https://fonts.google.com/specimen/Newsreader) italic for accents and [DM Mono](https://fonts.google.com/specimen/DM+Mono) for labels. All three are free under the SIL Open Font License, served with `next/font`.
- **Small details** — custom cursor and magnetic buttons on mouse devices, rolling price digits on the monthly / yearly switch, film grain, full-screen mobile menu.
- **Accessible** — semantic landmarks, skip link, focus styles, ARIA for the menu, switch, accordion and form errors, screen-reader text for split headings, and `prefers-reduced-motion` support (no loader, no smooth scroll, no pinning).

## Stack

Next.js (App Router) · React · TypeScript · Tailwind CSS v4 · Motion · Lenis · WebGL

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

## Music

`public/audio/aeris-drift.mp3` is original music written for this project, not a sample or a stock track. It is generated from code by [`scripts/compose-music.py`](scripts/compose-music.py) (Python + NumPy, encoded with ffmpeg) and released under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/), so anyone may use it freely.

Rebuild it:

```bash
python3 scripts/compose-music.py drift.wav
ffmpeg -i drift.wav -codec:a libmp3lame -b:a 96k public/audio/aeris-drift.mp3
```
