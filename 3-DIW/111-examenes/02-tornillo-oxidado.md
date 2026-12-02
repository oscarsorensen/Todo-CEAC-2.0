# 2 · Tornillo Oxidado
Website of a fictitious instrumental metal band (Alboraia) · `02-TornilloOxidado/` · run `php -S 127.0.0.1:8771 herramientas/servidor.php` → `index.html`
Name in the text: RA1–RA6 · C5 Infrastructure (media) + C3 Verification (accessible widgets) (+C1) · C6 C7
What I built: 10 pages · 5 songs made by my own script · own audio player · tour map → seat picker → printable ticket · shop cart · ES/EN · `prueba.sh` 57 checks

`*` = must write. Behind schedule: write only the `*` lines.

## 1 Introduction · ~50 words · C6 C7
- One person, one moment, one problem. No tech words yet.
- * Fan hears about a local band at work: "what do they sound like? do they play near me? two seats together?"
- Band sites: a music link, an Instagram poster with dates, tickets on a mouse-only seat map
- Blind / keyboard users can't pick a seat · deaf fans have no idea what the music is like
- * Result: they give up → empty seats; the band depends on platforms it doesn't control
- Observed: [band sites I checked + what I saw]

## 2 What it is for · ~80 words · C6
- Benefits, not features: "the fan can… so that…". One real number. Name the limits.
- * Benefit: listen, find the gig and pick your seat in a couple of minutes, from any phone, for anyone
- * Key 1: own player: big buttons, keyboard shortcuts, every song described in text
- * Key 2: tour map → seat picker (arrows, max 6) → printable ticket
- * Key 3: cart that survives a reload · reading settings · Spanish / English · pausable animations
- Use case (same as the video, keyboard only): K plays → tour → Xàtiva → seats with arrows → errors → ticket → print
- * Gain: album Opus 988 KB vs MP3 1498 KB (−34 %) · seats: 1 Tab + arrows instead of 96 Tabs · [Lighthouse]
- Limits: nothing is sold or sent (no backend), fictitious band, synthesised music

## 3 Technical · ~120 words · C5 + C3
- Per decision: what → why → alternative → trade-off. Then the proof.
- * Decision 1 · own music + player (C5, RA3 RA4)
  - Songs: my script writes them note by note → ffmpeg → MP3 (plays everywhere) + Opus (smaller); the browser picks
  - Player: one `<audio>` with my own named buttons, time read out as text, shortcuts, equaliser from the real sound (Web Audio)
  - Text description per song (for people who can't hear it)
  - * Alternative: `<audio controls>` (different in every browser, no identity) · Spotify embed (cookies, heavy) · stock music (licences)
  - Trade-off: synthetic sound; my own code to maintain
- * Decision 2 · custom widgets that stay accessible (C3, RA5 RA6)
  - Seats are real buttons; one Tab stop, then arrows; taken seats say "ocupada"; total announced
  - Map cities are buttons + the same data in a table · cart in a `<dialog>`: Esc closes, focus goes back
  - Print stylesheet prints only the ticket
- * Proof: `prueba.sh` 57 passed · pa11y 10/10 · browser tests (audio plays, seats by keyboard, cart focus) · bug: time showed "Infinity:NaN" → PHP's test server ignored Range requests → small router `servidor.php`
- Code to point at: `herramientas/canciones.cjs` · `js/reproductor.js` · `js/entradas.js`

## 4 Closing · ~50 words · C6 C7
- Mirror the intro. One honest "not yet". Say how AI was used.
- * Back to the fan: heard the band, found Xàtiva, two seats together, ticket printed, all with the keyboard
- Evidence: weights, pa11y, 57 checks, [Lighthouse]
- * Next: payments backend that locks seats on the server (two fans can't buy the same seat)
- * AI use: [what AI did, what I decided, what I checked]
- Who it helps (fans, blind and deaf fans, small bands) + thanks · \m/

## Video (~2:30)
| Time | Show | Section |
|---|---|---|
| 0:00 | Home: band animating, countdown, pause button | 1 |
| 0:12 | Music: play, equaliser, K / N shortcuts, song description | key 1 |
| 0:35 | Tour: click Xàtiva → "Elegir butaca" · seats by keyboard → errors → ticket → print preview | key 2 |
| 1:20 | Shop: T-shirt without size → error · cart, reload keeps it | key 3 |
| 1:40 | Settings: high contrast, less motion, ES → EN | key 3 |
| 1:55 | Style guide: tokens, live contrast | C1 |
| 2:10 | Terminal: `./prueba.sh` → 57 passed | proof |
| 2:20 | Phone view (375 px), player | 4 |
