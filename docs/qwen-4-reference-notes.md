# Qwen 4 reference notes

## About this rendition

`versions/qwen-4.html` is an independent rendition for **Qwen 4** (Qwen/Qwen4-35B-A3B), released December 4, 2026 and snapshotted for this repository on December 7, 2026. It was authored from scratch: no other rendition page was copied, extended, or used as a base.

The page renders **all 62 timepieces from the watch-face catalog** as inline SVG. Every face is hand-plotted vector work — no images, no canvas, no external fonts — and each one runs at its documented cadence (tick, sweep, or a jump-complication movement such as Mondaine's one-second jump or a spinning tourbillon-style disc).

## Implementation

- **Own time engine.** All clock arithmetic (angles, weekday names, date strings, moon phase, digital complications) is computed from `Intl`/timezone data at render time and on a shared animation frame.
- **City board.** The page ships a curated pool of cities with an add form and datalist autocomplete. Each card can be shuffled to a random face or removed; a "shuffle all" control re-rolls the whole board.
- **Duplicate-free shuffling.** Shuffling avoids repeating a face already on the board when other faces are available.
- **Segment-LCD complications.** Digital faces (G-Shock, Swatch, F-91W, Casio MQ-24, Timex Indiglo) use hand-built seven-segment digits rendered as SVG.
- **No external requests.** The page is fully self-contained and works offline from the filesystem.

## Reference disclosure

Reference photography for this task (`watchpics.zip`) was extracted but **not visually consulted**: the authoring model cannot view images. Each face was instead built from the catalog's written specifications plus targeted web research (designer documentation, museum and press sources). Where a detail could not be verified, a documented approximation was used. These are listed below and are the first places to look if any face needs refinement against the photos:

- **patek**: layout approximated from the 5270 chronograph description rather than a photographed reference.
- **freakx / freak**: rendered without dial or traditional hands per the Freak X description.
- **seamaster**: rendered as the blue-dial variant.
- **typexx**: sub-dial placement approximated.
- **snoopy**: Snoopy motif placed on the caseback area per the 1970s Ingersoll description.
- **milgauss**: green secondary hand stylized rather than the exact Mercedes-form.
- **radiomir**: dial text placement approximate.
- **jorggray**: sub-dial arrangement approximate.
- **railroad**: dial branding text approximate.
- **nomosmetro**: power-reserve arc and date placement approximate.
- **kingkhaki**: date window placement approximate.
- **timexindiglo**: day/date window placement approximate (day at 3, date at 9).
- **bigtic**: numeral layout simplified.
- **casiomq24**: minimal dial text only.

## Screenshots

- Desktop board: `docs/assets/qwen-4-desktop.png`
- Face grid: `docs/assets/qwen-4-faces.png`
- Phone view: `docs/assets/qwen-4-mobile.png`

## Validation

`node scripts/validate.js` checks page structure, script syntax, face coverage, and manifest integrity; the shared test suite (`npm test`) must pass before merge.