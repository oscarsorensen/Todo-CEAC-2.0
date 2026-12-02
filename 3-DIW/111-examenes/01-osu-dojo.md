# 1 · OSU! Dojo
Karate dojo website (fictitious, València) · `01-OsuDojo/` · run `php -S 127.0.0.1:8770` → `index.html`
Name in the text: RA1–RA6 · C1 Architecture + C5 Infrastructure (+C3) · C6 C7
What I built: 11 pages · Sass design system · 9 animated SVG drawings · sign-up form + quiz · round timer · reading settings · ES/EN · `prueba.sh` 46 checks

`*` = must write. Behind schedule: write only the `*` lines.

## 1 Introduction · ~50 words · C6 C7
- One person, one moment, one problem. No tech words yet.
- * Parent on the phone at 22:00: "a class for my 8-year-old on Thursday? for beginners?"
- Gym sites: blurry PDF timetable, heavy photos on 4G, menu broken on mobile · keyboard / low vision users locked out
- * Result: they give up → the dojo loses members and answers the same WhatsApps
- Observed: [gym sites I checked + what I saw]

## 2 What it is for · ~80 words · C6
- Benefits, not features: "the parent can… so that…". One real number. Name the limits.
- * Benefit: find your class and book a free first class in a minute, from any phone, for anyone
- * Key 1: timetable filter (age, level, day) + "today" mark
- * Key 2: "¿Eres un flan?" quiz → timetable already filtered → sign-up form with clear errors
- * Key 3: for everyone: reading settings, pausable animations, keyboard, Spanish / English
- Use case (same as the video): quiz → "Nivel flan" → filtered timetable → book → confirmation
- * Gain: 8 animated drawings = 5 KB (one photo ≈ 53 KB) · [my time: PDF vs filter] · [Lighthouse]
- Limits: the form sends nothing (no backend), demo content, drawings ≠ the real dojo

## 3 Technical · ~120 words · C1 + C5
- Per decision: what → why → alternative → trade-off. Then the proof.
- * Decision 1 · Sass design system (C1, RA1 RA2)
  - What: tokens (colours, type scale, spacing) → mixins → components → pages; tokens become CSS variables
  - Why: one change → whole site; own look; the style guide reads the variables live
  - * Alternative: Bootstrap / Tailwind (fast but generic, unused CSS) · plain CSS (repetition)
  - Trade-off: a build step (`npm run css`)
- * Decision 2 · own animated SVG drawings instead of photos (C5, RA3 RA4)
  - First version had stock photos + video → replaced: generic, licences, heavy
  - What: SVG figures, CSS animation (limbs turn around the joint), colours from CSS variables → high contrast recolours them
  - Accessible: every drawing described, pause button on each, "less motion" stops all
  - * Alternative: photos (real but heavy + licences) · GIF / video (heavy, no recolour)
  - Trade-off: stylised, not the real dojo
- * Proof (C3, RA5 RA6): `prueba.sh` 46 passed · pa11y 11/11 · browser tests · bug: the EN button pushed the header off a phone → icon-only settings + a test
- Code to point at: `scss/_tokens.scss` · `scss/_arte.scss` · `js/horario.js`

## 4 Closing · ~50 words · C6 C7
- Mirror the intro. One honest "not yet". Say how AI was used.
- * Back to the parent at 22:00: class found and booked in a minute
- Evidence: weights, pa11y, tests, [Lighthouse]
- * Next: booking backend with email confirmation (today nothing is sent)
- * AI use: [what AI did, what I decided, what I checked]
- Who it helps (parents, beginners, people with disabilities) + thanks · Osu

## Video (~2:20)
| Time | Show | Section |
|---|---|---|
| 0:00 | Home: animated kick, slogan, pause button | 1 |
| 0:12 | Timetable: filter Infantil + Jueves, "Hoy" | key 1 |
| 0:30 | Quiz → result → filtered timetable · form: empty → errors → confirmation | key 2 |
| 1:05 | ES → EN · settings: high contrast + bigger text | key 3 |
| 1:20 | Style guide: tokens, live contrast | decision 1 |
| 1:35 | Gallery: high contrast recolours drawings · DevTools: 5 KB | decision 2 |
| 1:55 | Terminal: `./prueba.sh` → 46 passed | proof |
| 2:10 | Phone view (375 px), timer running | 4 |
