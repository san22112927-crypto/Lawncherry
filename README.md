# LAWNCHER (React Web Studio)

A calm, customizable launcher experience rewritten from the Android Kotlin/Compose repository into a **React + Vite + TypeScript + Tailwind CSS v4** web application.

## Features
- **Dual Built-in Design Systems**: Switch instantly between **Glass UI (Ember Glass)** translucent dark glass panels and **Alternative UI (Lc Studio)** high-contrast charcoal cards with vivid lime, amber, coral, and mint highlights.
- **Uncluttered Home Stage**: Bundled scenes, 10 animated live canvas wallpapers, custom photo uploads, 4 ambient particle effects, draggable clock, pinned home widgets, ambient music player, edge A–Z rail, and 8-gesture floating `+` shortcut button.
- **100 Clock Styles & 106 Fonts**: Analog dials, split-flap/Nixie hardware, HUD telemetry, orbital rings, console/bento pills, word/prose clocks, and 6 orientations, all paired with bundled TTF typography.
- **App List & Widget Closet**: Full A–Z drawer with search, multi-column grid option, inline notifications & quick replies, S-block Safety & Settings entries, custom labels/lock/Zen flags, plus a vertical deck of built-in widgets and app clusters.
- **Privacy & Wellbeing**: Usage Breaker mindful pauses and daily limits, Zen Mode focus sessions, `$1` unistroke Secret Gesture vault, and PBKDF2/SHA-256 recovery PIN — all persisted in `localStorage`.
- **Theme Studio**: Modular theme blueprints across 12 categories, single-module apply, Remix Vibe randomizer, and full JSON import/export.

## Web Runtime Notes
Because browsers cannot enumerate installed Android APKs, host system `AppWidget`s, or access OS biometric/notification listener services, this web edition uses a curated set of launcher shortcuts, built-in interactive widgets, Web Audio ambient playback/chimes, and simulated notification summaries persisted locally.
