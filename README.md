# Life H.U.D

[![build](https://github.com/saifcs50-cs50/life-hud/actions/workflows/ci.yml/badge.svg)](https://github.com/saifcs50-cs50/life-hud/actions/workflows/ci.yml)

A personal life dashboard styled like a motor-racing pit wall. You log your day (habits, study hours, weight, water,
notes) and the app turns it into XP, streaks, a 3D companion, trophies and weekly targets. It is a single-page web
app that runs entirely in your browser, with no server, no account and no network calls for your data.

Built with React, TypeScript, Vite, Tailwind CSS 4 and three.js. It's a personal project, shared as it is.

Try it live: **https://saifcs50-cs50.github.io/life-hud/** (your data stays in your own browser). The first screen offers
made-up demo data, kept in a separate database so it never mixes with your own.

![Life H.U.D dashboard](screenshot.png)

## The dashboard

The **Today** tab compares today's productive hours with your best day from the last 7 days and a rival. The rival is
plain arithmetic: your average productive hours over those days times a fixed factor (x1.075, or x1.2 after three
missed days). The tab also has four daily must-dos (workout, reading, journaling, eating clean), hours for study,
YouTube, Instagram and web series, a split chart, and the Companion, a 3D shape that evolves at 1,500 and 5,000
total XP.

The **Body & habits** tab has five "morning lights" that switch off as you tick things, weight, a 1-5 skin rating,
notes, skincare checklists, water (8 glasses is the goal), late-night work, an XP chart and sticky notes. Focus energy
is a 3D tyre that wears with study and late-night hours; each break you record restores 25%.

## The other pages

- Trackers: log your own activities, productive or unproductive, with hours. It also has a 30-day weight chart and a
  14-day hours chart.
- Exams: give a subject, a date and the hours needed, then log hours to drain its health bar.
- Trophies: seven unlock by themselves (first combo, 3-day streak, slipstream, 100 XP, companion stages 2 and 3,
  first exam finished).
- Week: set weekly hour targets and tick them off. On Saturday and Sunday it shows next week.
- Reports: export or import everything as a JSON backup, copy a plain-text summary, or wipe all data.

The settings button has a Low power switch that swaps the 3D pieces for flat ones, demo data, and two ambient sounds
(garage hum, rain) synthesised with the Web Audio API, so the repo has no audio files.

## How XP works

Each daily must-do is 10 XP. A complete morning or evening skincare routine is 5 each, "better than yesterday" is 5,
reaching 8 glasses is 5, and every study hour or productive tracker hour is 15 XP. Study hours count double while
"Double study XP" is on.

A streak day is one with all four must-dos done. Each streak day in a row adds 5% to today's XP (up to 10 days), and
three in a row turns on a hot streak (x1.5 XP). Three missed days in a row (days you logged without finishing all
four) raise the rival.

## Run it

You need Node.js 20.19+ or 22.12+.

```bash
npm ci
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173). Other scripts:

```bash
npm run build     # type-check and build into dist/
npm run preview   # serve the built app
npm run lint      # Oxlint
npm test          # Vitest
```

The live demo is the same build with GitHub Pages' sub-path: `npx vite build --base=/life-hud/` plus a copy of `index.html` as `404.html` so page links work.

## Your data

Everything is stored in your browser's IndexedDB (database `life-hud`) and `localStorage` (Low power and two on/off flags for the intro and demo).
Clearing site data deletes it and nothing syncs between browsers or devices, so use Reports > Export Backup now and
then. Importing a backup replaces all current data.

The font is bundled with the app, so the page asks no other site for anything, and it opens offline once loaded.
Your browser can also install it as an app.

## Known gaps

- Only a few automated tests, for the install and offline setup.
- The repo has desktop (Tauri) and Android (Capacitor) wrappers. No downloads are published yet, and they haven't
  been tried on a device since the current design.
- The habit lists (skincare steps, must-dos, the tracked apps) are hard-coded in the source and can't be
  changed in the app. The Trackers page covers extra activities.
- The first load is about 270 kB of gzipped JavaScript. The 3D code (about 230 kB more) and the other pages load
  when needed.
- `npm audit` (December 2026) reports advisories in build tooling and in runtime dependencies (`react-router`, and
  `cross-spawn` through `@react-three/drei`). The lockfile hasn't been updated for them.

## Credits and licence

Fonts, libraries and notes on the racing vocabulary are in [CREDITS.md](CREDITS.md). This project is not affiliated
with Formula 1 or any racing team. Released under the [MIT licence](LICENSE).
