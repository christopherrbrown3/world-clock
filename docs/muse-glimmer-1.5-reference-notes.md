# Muse Glimmer 1.5 reference notes

[Open Prism](../versions/muse-glimmer-1.5.html) · [Complete catalog](watch-face-catalog.md)

Prism is a standalone December 20, 2026 rendition for Muse Glimmer 1.5. The page, interface, time engine, and all 62 faces were authored from scratch. It does not copy, extend, or import any other model’s page, code, or artwork — including the earlier Muse Glimmer entry. It uses the public [62-object catalog](watch-face-catalog.md) for keys, names, and movement cadences.

## Reference basis and its limits

A reference-photo archive was supplied for this rendition. Many of its folders were empty, and the authoring model could not visually inspect image files, so no photo was directly compared pixel-for-pixel while drawing. The faces are therefore grounded in the catalog specifications and the well-known published layouts of the named watches and clocks, drawn as original SVG approximations. Photos were not committed or embedded in the page. Where a distinctive variant is documented below, the catalog name governs the drawing, not a guessed photograph.

## Drawing and approximation choices

- Dive and regatta bezels use pip-and-minute layouts (Submariner, Seiko 5, Yacht-Master II); tachymeter bezels carry speed numerals; the GMT-Master II uses a two-tone “Pepsi” bezel with a fourth hand; the Datejust uses a fluted gold bezel.
- The Daytona-style chronographs use three registers; the Speedmaster uses its 9–3–6 register arrangement; the Royal Oak uses an octagonal case over a blue dial; the Nautilus uses a rounded porthole case over a dark blue dial; the Snowflake uses a silver sunburst dial with applied indices and a textured, speckle-style field.
- The Lange 1 uses its off-centre dial with paired subdials; the Orloj shows a zodiac ring with sun and moon discs; Big Ben and the Howard Miller longcase use architectural silhouettes; Grand Central uses a Roman-dial terminal clock; the Westclox twin-bell alarm uses twin bells and a fourth alarm hand; the Freak uses a rotating 12-segment carousel instead of fixed hour markers.
- Digital faces (G-Shock, F-91W, Timex Indiglo) update live text in the LCD window; the Apple Watch uses Activity-style rings around analog hands. The moonphase complication advances on a 29.53-day synodic cycle anchored to the January 2000 new moon.
- Brand and character marks are descriptive references; see the [notice](../NOTICE.md). Gear trains, astrolabe mechanisms, and lume plots are visual approximations rather than simulations of physical calibers.

## Controls and verification

- West-to-east city board sorted by live UTC offset with alphabetical tie-break, add/remove cities via an IANA zone search, duplicate-free per-face and whole-board shuffles, 12/24-hour toggle, and a lume study mode.
- The inspector poses any face at live time, 10:10, 12:00, 03:15, 06:30, or 23:59; chronograph faces run a working start/stop/reset timer, and the Yacht-Master II offers an adjustable 1–30 minute regatta countdown.
- Verified with `npm test` (including `scripts/test-muse-glimmer-1.5.js`, which checks catalog exactness, self-contained uniquely-scoped SVGs for all 62 faces, DST and quarter-hour offsets, shuffle behaviour, and cadence angles) and a headless Chrome render at desktop and mobile widths with no console errors and no horizontal overflow.
