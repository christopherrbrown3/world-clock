# Model Versioning

World Clock keeps the active working page separate from model-version pages.

The model version currently under review can be refreshed while that model is still active. Once work moves to a newer model, the previous model page should be treated as frozen.

Before creating or refreshing a model page, read `docs/model-and-contributor-guide.md` for face fidelity, SVG, interaction, and QA requirements.

## Files

- `world-clock.html`: active working build.
- `versions/*.html`: standalone model-version pages. Finalized model versions are immutable.
- `versions.json`: manifest of real model-version pages available in the app.
- `index.html`: project introduction and release-ordered model directory for GitHub Pages and local browsing.

## Current Model Pages

- [Claude Sonnet 5.6](../versions/claude-sonnet-5.6.html) is authored from scratch with its own SVG drawing kit and `Intl` time engine: 62 inline SVG timepieces, a west-to-east city board, searchable collection, inspector, running chronographs, a regatta countdown and night mode.
- [Claude Opus 5.6](../versions/claude-opus-5.6.html) presents Raking Light, a from-scratch collection of 62 inline SVG timepieces lit by the sun over each city, with night lume, a movable inspector light and working chronographs.
- [Muse Glimmer 1.5](../versions/muse-glimmer-1.5.html) presents the Prism collection, a from-scratch 62-piece inline SVG rendition with its own `Intl` time engine, a west-to-east city board, searchable collection, inspector poses, working chronographs, moonphase and an adjustable regatta countdown.
- [GPT 6.3 Astra](../versions/gpt-6.3-astra.html) includes 62 original inline SVG watches and clocks, a persistent city board, a searchable collection and a viewer that exports individual working SVGs.
- [Microsoft MAI Code 2.1](../versions/mai-code-2.1.html) presents Meridian, an independently drawn 62-piece SVG collection with a city board, inspection, calendar and segmented digital complications, and timer controls.

- `versions/qwen-4.html`: Qwen 4 rendition with 62 inline SVG timepieces, a city board with add and remove controls, duplicate-free face shuffling, segment-LCD digital complications, and per-face movement cadences.
- `versions/inkling-2-mini.html`: Inkling 2 Mini rendition with 62 inline SVG timepieces, live city cards, searchable collection, and interactive inspection controls.
- `versions/gemini-4-neon.html`: Gemini 4 Neon checkpoint, authored from scratch with its own `Intl` timezone engine, 196-city atlas, 24-hour solar meridian strip, instance-scoped SVG horological kit, Lume Study, poseable Loupe & Timebench, sixteen interactive chronographs/stopwatches/regatta timer, and all 62 faces.
- `versions/mai-code-2.html` is an independent Microsoft MAI Code 2 rendition with 62 scratch-authored SVG timepieces, a 52-city IANA atlas, duplicate-aware shuffling, fixed inspection poses, chronographs, and an adjustable regatta countdown.
- `versions/gpt-6.2-astra.html` draws 62 independent SVG timepieces with live city time, calendar displays, elapsed-time and countdown controls, and magnified inspection.

- `versions/gpt-6.2-sol.html` includes an independently authored city board, searchable collection, enlarged inspection, and 62 working SVG watches and clocks.

- `versions/gemini-4-hydrogen.html`: Gemini 4 Hydrogen checkpoint, authored from scratch as the Hydrogen Observatory with its own `Intl` timezone engine, 205-city atlas, 24-hour solar meridian strip, instance-scoped SVG horological kit, Lume Study, poseable Loupe & Timebench, fifteen working chronographs, and all 62 faces.
- `versions/fable-5.2.html`: Claude Fable 5.2 checkpoint, authored from scratch with its own interface, time engine, 136-city atlas, two-layer SVG drawing kit and all 62 faces.
- `versions/gemini-4-carbon.html`: Gemini 4 Carbon checkpoint, authored from scratch with its own Carbon Allotrope Observatory interface, `Intl` time engine, 174-city atlas, instance-scoped SVG horological kit, Lume Study, poseable Loupe & Timebench, fifteen working chronographs, and all 62 faces.
- `versions/copilot-fusion-max.html`: Copilot Fusion Max checkpoint, authored from scratch with its own city board, SVG drawing system, 62 reference-informed faces, search, shuffling, lume study, and poseable inspection.
- `versions/gpt-6.1-terra.html`: GPT 6.1 Terra checkpoint, authored from scratch with its own interface, time engine, SVG drawing system and all 62 faces.
- `versions/recursive-flint.html`: Recursive Flint checkpoint, authored from scratch with its own interface, time engine, SVG drawing kit, and all 62 faces.

- `versions/minimax-m3-1-flash.html`: MiniMax M3.1 Flash checkpoint, authored from scratch with its own interface, Intl time engine, 150-city atlas, SVG drawing kit, Lume Mode, and all 62 faces.

- `versions/reflection-beam.html`: Reflection Beam checkpoint, authored from scratch with its own interface, time engine, SVG drawing kit, and all 62 faces.

- `versions/gemini-4-argon.html`: Gemini 4 Argon checkpoint, authored from scratch with its own Spectral Horological Atelier interface, time engine, SVG drawing kit, 192-city atlas, and all 62 faces.
- `versions/claude-haiku-5.5.html`: Claude Haiku 5.5 checkpoint, authored from scratch with its own graphite board interface, time engine, SVG drawing kit, 190-city atlas, and all 62 faces.
- `versions/hydrafusion.html`: GitHub Copilot Hydrafusion checkpoint, independently authored from scratch with its own interface, city engine, SVG drawing system and all 62 faces.
- `versions/gpt-6.1-sol.html`: GPT 6.1 Sol checkpoint, authored from scratch with its own interface, time engine, city atlas, SVG drawing kit and all 62 faces.
- `versions/claude-sonnet-5.5.html`: Claude Sonnet 5.5 checkpoint, authored from scratch with its own interface, time engine, SVG drawing kit and all 62 faces.
- `versions/grok-4.7.html`: Grok 4.7 checkpoint, authored from scratch with its own observatory interface, time engine, SVG drawing kit and all 62 faces.
- `versions/claude-opus-5.5.html`: Claude Opus 5.5 checkpoint, authored from scratch with its own interface, time engine, SVG drawing kit and all 62 faces.
- `versions/gpt-6-luna.html`: GPT 6 Luna checkpoint, drawn independently from the 62-piece catalog and local reference archive.
- `versions/gpt-6-sol.html`: GPT 6 Sol checkpoint, authored independently from the catalog and reference material with all 62 faces.
- `versions/muse-spark-1.3.html`: Muse Spark 1.3 checkpoint, authored from scratch with its own interface, time engine and all 62 faces.
- `versions/astra.html`: Codex Astra checkpoint, authored from scratch with its own interface, time engine and all 62 faces.
- `versions/grok-4.5.html`: finalized Grok 4.5 checkpoint, authored from scratch against this specification.
- `versions/gemini-3.8-flash.html`: finalized Gemini 3.8 Flash checkpoint, authored from scratch against this specification.
- `versions/fable-5.1.html`: finalized Claude Fable 5.1 checkpoint, authored from scratch against this specification.
- `versions/codex-5.6-sol.html`: finalized Codex 5.6 Sol checkpoint, authored from scratch against this specification.
- `versions/claude-opus-5.html`: finalized Claude Opus 5 checkpoint.
- `versions/fable-5.html`: finalized Claude Fable 5 checkpoint.
- `versions/codex-5.6.html`: finalized Codex 5.6 Terra snapshot.
- `versions/qwen-3.6.html`: Qwen 3.6 checkpoint, authored from scratch with its own Horology Atlas interface, time engine, SVG drawing kit and all 62 faces.
- `versions/codex-5.5.html`: finalized Codex 5.5 snapshot.
- `versions/claude-opus-4.8.html`: Claude Opus 4.8 baseline.

## Creating A New Model Page

Do not create placeholder pages for model versions that do not exist yet.

When a new model version is ready:

1. Confirm that the task is an independent implementation and not an improvement of an existing page. Start a new `versions/<model-id>.html` without copying another model’s implementation. 
2. Preserve finalized model pages. Do not change `world-clock.html` unless the task explicitly includes the active build.
3. Finish and validate the new standalone page against the catalog and required app behavior.
4. Add its actual snapshot date and file to `versions.json`.
5. Add a linked row to `index.html` in model release order, newest first. Preserve the order of existing tied dates. Keep a single “Latest” marker on the newest verified release and leave other rows unbadged. Update the visible rendition count and introduction when the count changes. Keep the index about the project and model links, without specific watch previews.
6. Add the model to both README tables (keep five rows in the recent one), this page’s current-model list, and the changelog. Put descriptions and screenshots in the rendition’s reference notes, not the README.
7. Run `npm test` and the relevant browser checks, then commit and push checkpoints through a pull request.
8. Merge after the checks pass and the maintainer authorizes it. Optionally tag the model checkpoint:

   ```sh
   git tag -a model/<model-id> -m "<Model Name> snapshot"
   git push origin model/<model-id>
   ```

The index and README use model release dates documented in [Model Release Dates](model-release-dates.md), and the index records verified dates in `data-release-date` attributes. The manifest uses `snapshotDate`, which is the project checkpoint date. Do not treat that date as a model release date. GPT 6 Sol and GPT 6 Luna were released and captured on September 22, 2026; their release dates were verified against OpenAI’s API changelog and ChatGPT release notes on September 29. Claude Opus 5.5 was released on September 22, 2026 and captured on September 24, 2026. Grok 4.7 was released on September 21, 2026 and captured on September 25, 2026. Claude Sonnet 5.5 was released and captured on September 28, 2026.

Claude Fable 5.2 was released on November 9, 2026 and captured on November 10, 2026. Its release date was verified against Anthropic’s Claude Fable page; the release and snapshot dates are recorded separately.

MiniMax M3.1 Flash was released on October 19, 2026 and captured on October 21, 2026. Its release date was verified against MiniMax’s own blog post; the release and snapshot dates are recorded separately even though they are close together.

Promoting a rendition to the active build is a separate, explicit operation. A new model entry does not require copying it into `world-clock.html`.

GPT 6.1 Sol was released and captured on September 29, 2026. Its release date was verified against OpenAI’s API changelog; the release and snapshot dates are recorded separately despite matching.

For example, Claude Fable 5 uses `versions/fable-5.html` and the `fable-5` manifest entry, while the earlier Codex 5.6 Terra page remains frozen unless a maintainer asks for a correction.
