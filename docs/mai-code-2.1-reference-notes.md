# Microsoft MAI Code 2.1 reference notes

[Open Meridian](../versions/mai-code-2.1.html) · [Desktop](assets/mai-code-2.1-desktop.png) · [Phone](assets/mai-code-2.1-mobile.png) · [Complete collection](assets/mai-code-2.1-faces.png) · [Yacht-Master II inspection](assets/mai-code-2.1-inspection.png)

Meridian is a standalone December 16, 2026 rendition for Microsoft MAI Code 2.1. The page, interface, SVG drawing system, and 62 faces were authored from scratch. It does not copy or import another model’s page, code or artwork. It uses the public [62-object catalog](watch-face-catalog.md). The project snapshot is separate from Microsoft’s [December 10 announcement](https://x.com/MicrosoftAI/status/2131059553689280603).

## Photographic references

The supplied reference archive contained 322 photos in 35 populated folders. Representative images were assembled into private contact sheets and visually compared while drawing. Photos are not committed or embedded in the page. The supplied folders covered:

| Family | References compared |
| --- | --- |
| Rolex | Submariner; GMT-Master II; Daytona; Datejust; Explorer; Milgauss; Yacht-Master II; rainbow Daytona; trackside clock |
| Omega | Speedmaster Moonwatch Professional; Seamaster 300M; Silver Snoopy |
| Patek Philippe and independent complications | Nautilus; perpetual calendar chronograph; Ulysse Nardin Marine Torpilleur and Freak X; Richard Mille RM 011; Jorg Gray |
| Sport and chronograph | Audemars Piguet Royal Oak; Vacheron Constantin Overseas; Hublot Big Bang; Breitling Navitimer; Breguet Type XX; TAG Heuer Carrera; Cartier Santos; TUDOR Black Bay; Seiko 5 Sports |
| Other | Grand Seiko Snowflake; IWC Big Pilot; NOMOS Metro; Westclox twin bell; Howard Miller Chateau; Prague astronomical clock; Grand Central terminal; Mickey Mouse |

The remaining 27 catalog entries had no populated folder in the supplied archive. Public references for distinctive variants include [Patek Calatrava](https://www.patek.com/en/collection/calatrava/5227g-015), [Cartier Tank](https://www.dialtone.app/references/cartier-wgta0342), [Jaeger-LeCoultre Reverso](https://press.jaeger-lecoultre.com/introducing-reverso-classic-monoface-small-seconds/), [Casio G-Shock](https://www.casio.com/europe/watches/gshock/product.DW-5600UE-1/), [Casio F-91W](https://www.casio.com/hk/watches/casio/product.F-91W-1/), [TAG Heuer Monaco](https://www.tagheuer.com/us/en/timepieces/collections/tag-heuer-monaco/39-mm-calibre-11-automatic/CAW211P.FC6356.html), [Panerai Luminor](https://www.panerai.com/en/collections/watch-collection/luminor/pam03312-luminor-marina.html), [Blancpain Fifty Fathoms](https://www.blancpain.com/en/fifty-fathoms/fifty-fathoms-automatique-5015-1130-71s), [Hamilton Khaki Field](https://www.hamiltonwatch.com/en-us/h69439931-khaki-field-mechanical.html), [Hamilton Khaki King](https://www.hamiltonwatch.com/fr-fr/h64455533-khaki-field-kingauto.html), [Timex Easy Reader](https://timex.com/products/easy-reader-day-date-35mm-leather-strap-watch-t20041), and [Big Ben’s restored hands](https://www.parliament.uk/mps-lords-and-offices/offices/commons/media-relations-group/press-releases/14th-july-count-down-to-completion-big-ben-project-moves-closer-to-finishing-with-installation-of-restored-clock-hands/).

## Drawing and approximation choices

- The Submariner and GMT have separate bezel systems, date apertures and hand geometry. The Yacht-Master II uses a blue countdown bezel and a separate red countdown hand.
- The Royal Oak is octagonal with eight aligned screws and a blue square-relief field. The Nautilus uses a rounded porthole case and dark blue horizontal relief; the archive’s turquoise 5711 photographs informed case shape, not the catalog’s 5811/1G-001 color.
- The supplied Marine photos show multiple generations; the drawing uses the catalog’s Torpilleur layout and lower date rather than copying a different Marine reference. The supplied Patek photos show multiple perpetual-calendar layouts; the 5270J-001 catalog name governs the gold case and paired calendar windows.
- The Speedmaster has the running seconds register at nine, elapsed minutes at three and hours at six. The Snoopy edition has a white dial and blue bezel. The Daytona and other three-register layouts retain distinct positions and colors.
- The Casio displays are generated as seven-segment SVGs; the Apple Watch is a stylized analog Activity face. The railway clock pauses at the minute. The Prague astrolabe, lunar displays, gear trains and tall-clock mechanisms are visual approximations rather than simulations of their physical calibers.
- The supplied archive did not confirm an exact 1994 Norfolk Southern pocket watch; its railway lettering and red 24-hour scale are a reconstruction. Brand and character marks are descriptive; see the [notice](../NOTICE.md).

## Controls and verification

The board sorts by current UTC offset and then city name; cities can be searched, added and removed. Individual and all-city shuffles avoid duplicate assignments while unused faces remain. The inspector offers fixed poses, city assignment, chronograph start/pause/reset, and a 1-, 5- or 10-minute regatta countdown. Browser-local settings are saved when storage is available. The page has no external runtime dependencies.

`npm test` covers the exact catalog, SVG paint references and scoping, calendar rollover, daylight saving, quarter-hour zones, shuffle behavior and movement cadence. Chromium checks cover city operations, search, inspection, chronograph and regatta controls, 12/24-hour display, lume and horizontal overflow at phone width.

![Meridian city board](assets/mai-code-2.1-desktop.png)

![All 62 independently drawn watches and clocks](assets/mai-code-2.1-faces.png)
