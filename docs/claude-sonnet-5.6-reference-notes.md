# Claude Sonnet 5.6: reference and rendering notes

This rendition is a standalone page, [`versions/claude-sonnet-5.6.html`](../versions/claude-sonnet-5.6.html). It was written from scratch for this entry: interface, time engine, city list, SVG drawing kit and all 62 faces. It does not copy or adapt any other model's page or the active build. No photograph is embedded; every timepiece is inline SVG built when the page loads.

![All 62 faces in catalog order, posed at 10:09:36 on 21 December 2026](assets/claude-sonnet-5.6-faces.png)

## The page

- **Cities.** Add a city by name or IANA identifier, remove it, give it a new face or shuffle them all. Faces stay unique while unused ones remain. Cards are ordered by current UTC offset, west to east, with an alphabetical tie-breaker, and settings are kept in the browser's local storage.
- **Collection and inspector.** All 62 pieces can be searched and filtered by kind. The inspector poses the hands (live, 10:10, 12:00, 3:15, 6:30, 23:59), runs chronographs, counts down the Yacht-Master II's one-to-ten-minute regatta start and puts a face on any city.
- **Movements.** Mechanical seconds step at the calibre's beat rate, quartz pieces and clocks tick once a second, Spring Drive and the Apple Watch glide, LCDs switch individual segments and the Mondaine laps in 58.5 seconds before its minute jumps. With reduced motion requested, seconds step once a second and pendulums stand still.
- **Night mode.** Cases and dials fade while luminous paint glows, and the G-Shock, F-91W and Timex light their backlights.
- **Test links.** `#t=10:09:36&d=2026-12-21` freezes the displayed time, `#open=<face>` opens the inspector and `#sheet=<face>,<face>&cols=4` draws a contact sheet.

![The page at desktop width](assets/claude-sonnet-5.6-desktop.png)

![The inspector showing the Prague astrolabe](assets/claude-sonnet-5.6-inspection.png)

[See the page at phone width](assets/claude-sonnet-5.6-mobile.png)

## References

A supplied photo archive had images for 35 catalog objects. Those drawings were compared with the photographs side by side and corrected:

`bigbang`, `bigpilot`, `blackbay58`, `carrera`, `datejust`, `daytona`, `explorer`, `f1`, `freak`, `gmt`, `grandcentral`, `howardmiller`, `jorggray`, `marine`, `mickey`, `milgauss`, `nautilus`, `navitimer`, `nomosmetro`, `orloj`, `overseas`, `patek`, `rainbow`, `richardmille`, `royaloak`, `santos`, `seamaster`, `seiko5`, `snoopy`, `snowflake`, `speedmaster`, `submariner`, `twinbell`, `typexx` and `yachtmaster2`.

The archive folders for the other 27 were empty. Those were drawn after looking up photographs on the web, mostly retailer, collector and press images of mixed quality:

`apple`, `bigben`, `bigtic`, `br03`, `braun`, `calatrava`, `casiomq24`, `elprimero`, `f91w`, `fiftyfathoms`, `grandfather`, `gshock`, `khaki`, `kingkhaki`, `lange1`, `monaco`, `mondaine`, `moonphase`, `panerai`, `portugieser`, `prx`, `radiomir`, `railroad`, `reverso`, `swatch`, `tank` and `timexindiglo`.

## Variant choices

Where the supplied photographs show a different reference from the catalog, the drawing follows the catalog, using looked-up photographs.

| Key | Supplied photographs show | Drawn as (catalog) |
| --- | --- | --- |
| `nautilus` | 5711 with a turquoise dial | 5811/1G-001, blue ribbed dial, white gold |
| `patek` | An earlier platinum perpetual chronograph | 5270J-001, yellow gold |
| `marine` | Steel Torpilleur with a white dial | 1182-310/42, rose gold with a black dial |
| `bigbang` | King Gold and titanium Unico | Red Magic 42, red ceramic |
| `howardmiller` | A different floor clock with Arabic numerals | Chateau 610-520 |
| `freak` | An all-black Freak X | Freak X Carb on the blue strap |

## Intentional approximations

- **Loose matches.** The looked-up photographs did not settle every piece. The Apple Watch is drawn with an Activity-style analog face; its rings fill with the local day because there is no activity data. The Big Tic's large segmented seconds follow the model's idea rather than its exact animation. The Comtoise follows the regional type, not the museum's individual clock. Cartier lists WGTA0342 on alligator, and listings disagree on the colour; it is drawn in honey brown.
- **Cases and bracelets.** Lugs, bezels and links are flat shapes with gradients, so polished curves, facets and depth are simpler than on the real objects.
- **Dial printing.** Fine text, guilloché and engraving are simplified to stay legible at card size. Lettering uses fonts already on the viewer's device, so it differs slightly between systems. Logos are redrawn by hand.
- **Calendars and moon.** Date, day, month and leap-year displays read the city's calendar. Moon discs follow the mean synodic month. Power-reserve hands drift through part of their scale each day rather than modelling a mainspring.
- **Chronographs.** Registers rest until started in the inspector.
- **Orloj.** The sun, moon, zodiac ring, equinox star, Old Czech ring and calendar dial are computed from the date rather than geared. Positions are good to about a degree, hour lines and statues are stylised and the apostles do not process.
- **Longcase clocks.** Pendulums swing with the seconds. Weights do not descend.
- **Big Ben** shows the dial and the upper tower around it, not the whole tower.

## Validation

- `npm test`, including [`scripts/test-claude-sonnet-5.6.js`](../scripts/test-claude-sonnet-5.6.js): catalog names, order and cadences; all 62 SVGs self-contained with no colliding ids; complication hands present and driven correctly; daylight-saving and quarter-hour offsets; ordering, search and shuffle; and the Orloj's solar position.
- Headless Chrome at 1440, 390 and 320 pixels wide: add, remove, search, both shuffles, ordering, 12/24-hour, night mode, persistence, inspector poses, chronograph, regatta, assigning a face, filters, all 62 collection tiles drawing, no duplicate ids, no horizontal overflow and no console errors.
- Faces reviewed at 06:30, 10:09, 15:15 and 23:59, with "Wednesday", single-digit dates and the 31st. Safari and Firefox were not tested.

Brand and character names identify the objects being studied. See the [notice](../NOTICE.md).
