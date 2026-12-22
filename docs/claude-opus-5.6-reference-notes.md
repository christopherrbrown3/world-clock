# Claude Opus 5.6 reference notes

[Open Raking Light](../versions/claude-opus-5.6.html) · [Complete catalog](watch-face-catalog.md)

Raking Light is the Claude Opus 5.6 rendition, captured December 21, 2026. The page, drawing kit, time engine and all 62 faces were written from scratch. No other model's page was opened while making it.

![Raking Light city board](assets/claude-opus-5.6-desktop.jpg)

## How the light works

Every facet, shadow and reflection is calculated from one light direction. On the city board that direction comes from the sun's real position over each city: shadows fall away from it and lengthen as it drops. After dusk the watch goes dark and its lume, backlight or lamps take over. The Studio and Dark settings override the sun, and the inspector lets you move the light by hand. Hands are relit as they turn.

## Reference coverage

The supplied photo archive held pictures for 35 of the 62 objects. The other 27 folders were empty, so public photos were used for comparison where they could be found. No photo is committed or embedded.

| Coverage | Faces |
| --- | --- |
| Supplied photos | `bigbang` `bigpilot` `blackbay58` `carrera` `datejust` `daytona` `explorer` `f1` `freak` `gmt` `grandcentral` `howardmiller` `jorggray` `marine` `mickey` `milgauss` `nautilus` `navitimer` `nomosmetro` `orloj` `overseas` `patek` `rainbow` `richardmille` `royaloak` `santos` `seamaster` `seiko5` `snoopy` `snowflake` `speedmaster` `submariner` `twinbell` `typexx` `yachtmaster2` |
| Public photos | `apple` `bigben` `bigtic` `br03` `braun` `calatrava` `elprimero` `f91w` `fiftyfathoms` `grandfather` `gshock` `khaki` `kingkhaki` `lange1` `mondaine` `moonphase` `panerai` `portugieser` `prx` `radiomir` `reverso` `swatch` `tank` `timexindiglo` |
| Weak reference | `monaco`: only a small, angled photo of a different edition was found |
| No photo found | `casiomq24` `railroad`: drawn from written descriptions and general knowledge of the type |

Outlines for most of the wristwatch cases were measured from front-on photos and reused as case profiles. Dials were then checked by eye next to the photos.

## Where the photos and the catalog differ

The catalog name decides the variant. Several photos showed a sibling model, so these details were drawn from the named reference instead:

- `nautilus`: photos show the Tiffany-blue 5711; drawn with the blue gradient dial of the 5811/1G.
- `overseas`: the closest photo is a gold version; drawn in steel.
- `patek`: photos show other perpetual calendars; the 5270J layout is not directly confirmed by a photo.
- `bigbang` and `richardmille`: photos show other colours and sub-versions of the same case.
- `seiko5`: photos show other dial colours; drawn in blue.
- `gshock`: compared with a closely related DW-5600 model.
- `apple`: photos confirm the case; the analog face is an original arrangement, not a copy of a specific Apple face.

## Approximations

- Small dial text is simplified and set in open-licensed typefaces that resemble the originals.
- Logos and emblems are simplified vector redrawings. The Snoopy medallion is a generic astronaut figure.
- Gear trains on `bigbang`, `richardmille` and `freak` suggest the real movements without reproducing them.
- The `grandfather` clock is a composite of typical Comtoise clocks, not the museum's exact piece.
- Power reserve hands are fixed. The Apple Watch rings follow the time of day, not activity data.

## Working complications

- Dates, weekdays, months, leap year, moonphase, GMT and 24-hour hands follow each city's local time.
- The Prague clock uses a stereographic projection for its zodiac ring, horizon and twilight circles, and places the sun and moon by calculated position.
- Chronographs, the two Casio stopwatches and the Yacht-Master II countdown (1 to 10 minutes) run in the inspector.
- Second hands tick, sweep, glide or pause at twelve to suit the movement. Reduced-motion settings switch to one step per second.

## Checks

- `node --test scripts/test-claude-opus-5.6.js` covers the catalog, all 62 SVGs by day and night, time zones, sorting, shuffling, search, hands, sunlight and displays.
- All faces were reviewed as contact sheets at 10:10, 12:00, 3:15, 6:30 and 23:59, with single- and double-digit dates and a month end.
- The page was tested in Chrome at 1440, 820, 390 and 320 pixels wide. It has not been tested in Safari or Firefox.

![All 62 faces](assets/claude-opus-5.6-faces.jpg)
![Inspector](assets/claude-opus-5.6-inspection.jpg)
![Mobile layout](assets/claude-opus-5.6-mobile.jpg)
