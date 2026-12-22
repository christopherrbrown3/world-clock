<div align="center">

# World Clock

**One brief. Forty-three perspectives.**

62 watch and clock faces, interpreted by successive AI models as working SVG world clocks.

[![CI](https://github.com/christopherrbrown3/world-clock/actions/workflows/ci.yml/badge.svg)](https://github.com/christopherrbrown3/world-clock/actions/workflows/ci.yml)
[![Faces](https://img.shields.io/badge/faces-62-782c35)](docs/watch-face-catalog.md)
[![License](https://img.shields.io/badge/code-MIT-666156)](LICENSE)

**[Explore the project](https://worldclock.christopherbrown.ai/) · [Open Claude Sonnet 5.6](versions/claude-sonnet-5.6.html) · [Open Muse Glimmer 1.5](versions/muse-glimmer-1.5.html) · [Open GPT 6.3 Astra](versions/gpt-6.3-astra.html) · [Open Microsoft MAI Code 2.1](versions/mai-code-2.1.html) · [Open Qwen 4](versions/qwen-4.html) · [Open Inkling 2 Mini](versions/inkling-2-mini.html) · [Open Microsoft MAI Code 2](versions/mai-code-2.html) · [Open Gemini 4 Neon](versions/gemini-4-neon.html) · [Open GPT 6.2 Astra](versions/gpt-6.2-astra.html) · [Open GPT 6.2 Sol](versions/gpt-6.2-sol.html) · [Open Gemini 4 Hydrogen](versions/gemini-4-hydrogen.html) · [Open Claude Fable 5.2](versions/fable-5.2.html) · [Open Copilot Fusion Max](versions/copilot-fusion-max.html) · [Open Gemini 4 Carbon](versions/gemini-4-carbon.html) · [Open GPT 6.1 Terra](versions/gpt-6.1-terra.html) · [Open Recursive Flint](versions/recursive-flint.html) · [Open Hydrafusion](versions/hydrafusion.html) · [Open GPT 6.1 Sol](versions/gpt-6.1-sol.html) · [Open Claude Sonnet 5.5](versions/claude-sonnet-5.5.html) · [Open Grok 4.7](versions/grok-4.7.html)**

</div>

![World Clock’s gold and green mechanical movement above the model directory](https://raw.githubusercontent.com/christopherrbrown3/world-clock/main/docs/assets/index-desktop.png)

[Mobile preview](docs/assets/index-mobile.png)

## The experiment

Give different AI models the same specification: build a complete world clock with 62 recognizable timepieces. Compare what each model notices—case proportions, dial textures, typography, hand geometry, and motion—and how it turns those details into code.

The [project index](index.html) opens with an animated SVG watch movement. Its seconds marker follows UTC. Pause the movement at any time, or use your device’s reduced motion setting to start with it still.

Search by model name, filter by provider or browse the directory in release order. The links work even with JavaScript disabled. Each rendition has its own interface and implementation, preserved for comparison. The [versioning guide](docs/model-versioning.md) covers both inherited and independently authored renditions.

The faces themselves are client-side SVG, built against reference photographs rather than embedded watch images. Documentation screenshots show the rendered results. Detail, behavior, and fidelity vary between renditions; these differences are part of the experiment.

## Explore the renditions

Models with verified release dates are listed newest first. **Model release** links to the vendor’s release source where available; **snapshot** is the date this project captured the rendition. They are different chronologies, even when both dates happen to match. See the [release-date notes](docs/model-release-dates.md).

| Model | Model release | Snapshot |
| --- | --- | --- |
| [Claude Sonnet 5.6](versions/claude-sonnet-5.6.html) | [2026-12-21](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) | 2026-12-21 |
| [Claude Opus 5.6](versions/claude-opus-5.6.html) | [2026-12-21](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) | 2026-12-21 |
| [Muse Glimmer 1.5](versions/muse-glimmer-1.5.html) | 2026-12-18 (maintainer-supplied) | 2026-12-20 |
| [GPT 6.3 Astra](versions/gpt-6.3-astra.html) | [2026-12-11](https://openai.com/index/introducing-gpt-6-3-astra/) | 2026-12-11 |
| [Microsoft MAI Code 2.1](versions/mai-code-2.1.html) | [2026-12-10](https://x.com/MicrosoftAI/status/2131059553689280603) (announcement) | 2026-12-16 |
| [Qwen 4](versions/qwen-4.html) | [2026-12-04](https://huggingface.co/Qwen/Qwen4-35B-A3B) | 2026-12-07 |
| [Inkling 2 Mini](versions/inkling-2-mini.html) | 2026-11-20 (maintainer-supplied) | 2026-11-24 |
| [Microsoft MAI Code 2](versions/mai-code-2.html) | 2026-11-18 (maintainer-supplied) | 2026-11-18 |
| [Gemini 4 Neon](versions/gemini-4-neon.html) | [2026-11-18](https://deepmind.google/blog/introducing-gemini-4-neon/) | 2026-11-19 |
| [GPT 6.2 Sol](versions/gpt-6.2-sol.html) | [2026-11-17](https://openai.com/index/introducing-gpt-6-2-astra-sol/) | 2026-11-17 |
| [GPT 6.2 Astra](versions/gpt-6.2-astra.html) | [2026-11-17](https://openai.com/index/introducing-gpt-6-2-astra-sol/) | 2026-11-17 |
| [Gemini 4 Hydrogen](versions/gemini-4-hydrogen.html) | 2026-11-13 (maintainer-supplied) | 2026-11-13 |
| [Claude Fable 5.2](versions/fable-5.2.html) | [2026-11-09](https://www.anthropic.com/claude/fable) | 2026-11-10 |
| [Copilot Fusion Max](versions/copilot-fusion-max.html) | 2026-10-28 (maintainer-supplied) | 2026-10-28 |
| [Gemini 4 Carbon](versions/gemini-4-carbon.html) | [2026-10-28](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/) | 2026-11-10 |
| [GPT 6.1 Terra](versions/gpt-6.1-terra.html) | [2026-10-26](https://developers.openai.com/api/docs/changelog) | 2026-10-26 |
| [Recursive Flint](versions/recursive-flint.html) | 2026-10-22 (maintainer-supplied) | 2026-10-22 |
| [MiniMax M3.1 Flash](versions/minimax-m3-1-flash.html) | [2026-10-19](https://www.minimax.io/blog/minimax-m31f) | 2026-10-21 |
| [Claude Haiku 5.5](versions/claude-haiku-5.5.html) | [2026-10-07](https://www.anthropic.com/claude-haiku-5-5) | 2026-10-08 |
| [Reflection Beam](versions/reflection-beam.html) | [2026-10-05](https://reflection.ai/blog/introducing-beam) | 2026-10-20 |
| [GitHub Copilot Hydrafusion](versions/hydrafusion.html) | 2026-09-30 (maintainer-supplied) | 2026-09-30 |
| [Gemini 4 Argon](versions/gemini-4-argon.html) | [2026-09-30](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-argon/) | 2026-10-13 |
| [GPT 6.1 Sol](versions/gpt-6.1-sol.html) | [2026-09-29](https://developers.openai.com/api/docs/changelog) | 2026-09-29 |
| [Claude Sonnet 5.5](versions/claude-sonnet-5.5.html) | [2026-09-28](https://www.anthropic.com/claude-sonnet-5-5) | 2026-09-28 |
| [GPT 6 Sol](versions/gpt-6-sol.html) | [2026-09-22](https://developers.openai.com/api/docs/changelog) | 2026-09-22 |
| [Claude Opus 5.5](versions/claude-opus-5.5.html) | [2026-09-22](https://www.anthropic.com/claude-opus-5-5) | 2026-09-24 |
| [GPT 6 Luna](versions/gpt-6-luna.html) | [2026-09-22](https://developers.openai.com/api/docs/changelog) | 2026-09-22 |
| [Grok 4.7](versions/grok-4.7.html) | [2026-09-21](https://x.ai/news/grok-4-7) | 2026-09-25 |
| [Codex Astra](versions/astra.html) | [2026-09-03](https://openai.com/index/safety-overview-gpt-6-astra/) | 2026-09-05 |
| [Gemini 3.8 Flash](versions/gemini-3.8-flash.html) | [2026-09-02](https://blog.google/innovation-and-ai/models-and-research/gemini-models/3-8-flash-and-3-8-flash-cyber/) | 2026-09-03 |
| [Muse Spark 1.3](versions/muse-spark-1.3.html) | [2026-09-02](https://en.wikipedia.org/wiki/Muse_Spark) | 2026-09-14 |
| [Claude Fable 5.1](versions/fable-5.1.html) | [2026-09-01](https://support.claude.com/en/articles/12138966-release-notes) | 2026-09-02 |
| [Qwen 3.8:27b](versions/qwen-3.8.html) | [2026-08-14](https://datanorth.ai/news/alibaba-releases-qwen3-8-27b) | 2026-10-05 |
| [Muse Glimmer](versions/muse-glimmer.html) | [2026-08-10](https://research.meta.ai/blog/introducing-muse-glimmer-open-agentic-model) | 2026-10-05 |
| [Claude Opus 5](versions/claude-opus-5.html) | [2026-07-24](https://www.anthropic.com/news/claude-opus-5) | 2026-07-28 |
| [Codex 5.6 Sol](versions/codex-5.6-sol.html) | [2026-07-09](https://openai.com/index/gpt-5-6/) | 2026-07-28 |
| [Codex 5.6 Terra](versions/codex-5.6.html) | [2026-07-09](https://openai.com/index/gpt-5-6/) | 2026-07-09 |
| [Grok 4.5](versions/grok-4.5.html) | [2026-07-08](https://docs.x.ai/developers/release-notes) | 2026-09-03 |
| [Claude Fable 5](versions/fable-5.html) | [2026-06-09](https://www.anthropic.com/news/claude-fable-5-mythos-5) | 2026-07-17 |
| [Nemotron 3 Ultra](versions/nemotron-3-ultra.html) | 2026-06-04 (as listed in the index) | 2026-10-29 |
| [Claude Opus 4.8](versions/claude-opus-4.8.html) | [2026-05-28](https://www.anthropic.com/news/claude-opus-4-8) | 2026-06-30 |
| [Codex 5.5](versions/codex-5.5.html) | [2026-04-23](https://openai.com/index/introducing-gpt-5-5/) | 2026-07-09 |
| [Qwen 3.6](versions/qwen-3.6.html) | [2026-04-16](https://github.com/QwenLM/Qwen3.6) | 2026-10-07 |

The [active development build](world-clock.html) remains available separately. It is not automatically replaced by the newest model entry. [versions.json](versions.json) records the available snapshots.

## Inside a collection

The shared brief covers city search, adding and removing cities, individual and all-city face shuffles, ordering by UTC offset, and live local times. The catalog spans mechanical and digital watches, architectural clocks, pocket watches, and character timepieces.

Muse Glimmer 1.5 presents the Prism collection, a from-scratch rendition of all 62 catalog timepieces as hand-drawn inline SVGs with its own `Intl` time engine. It includes a west-to-east city board, searchable collection, inspector poses, working chronographs, a moonphase complication and an adjustable Yacht-Master II regatta countdown. [Read the reference and approximation notes](docs/muse-glimmer-1.5-reference-notes.md).

Microsoft MAI Code 2.1 presents Meridian, a standalone collection of 62 independently drawn SVG timepieces. It includes a west-to-east city board, searchable collection, live calendar and segmented digital displays, and an inspector with fixed poses and timer controls. [Read the reference and approximation notes](docs/mai-code-2.1-reference-notes.md).

[OpenAI GPT 6.3 Astra](versions/gpt-6.3-astra.html) draws 62 live timepieces from scratch. Open a watch to inspect the dial, change its city or operate its timer. **Save SVG** downloads a standalone drawing that keeps time when opened directly in a browser.

![Six city clocks in the GPT 6.3 Astra rendition](docs/assets/gpt-6.3-astra-board.jpg)

[Collection and reference notes](docs/gpt-6.3-astra-reference-notes.md) · [Mobile layout](docs/assets/gpt-6.3-astra-phone.jpg) · [Chronograph detail](docs/assets/gpt-6.3-astra-detail.jpg)

Gemini 4 Neon implements all 62 faces in a clean-room standalone page authored from scratch, combining an `Intl` timezone engine, a 196-city global atlas, a 24-hour solar meridian strip, and an instance-scoped horological SVG primitives library. Each piece moves at its catalog cadence, sixteen chronographs, digital stopwatches, and the programmable Yacht-Master II regatta countdown run interactively, Lume Study illuminates authentic photoluminescent and electroluminescent compounds across the catalog, and any piece can be magnified, posed, and assigned to a city. [Read the reference and approximation notes](docs/gemini-4-neon-reference-notes.md).

![Gemini 4 Neon’s scratch-authored city board and solar meridian strip](docs/assets/gemini-4-neon-desktop.png)

![Gemini 4 Neon’s complete 62-piece SVG collection in catalog order](docs/assets/gemini-4-neon-faces.png)

[Phone view](docs/assets/gemini-4-neon-mobile.png) · [Yacht-Master II inspection and regatta bench](docs/assets/gemini-4-neon-inspection.png)

Qwen 4 renders all 62 timepieces in an original standalone SVG page authored from scratch, with its own `Intl` time engine, a city board with add and remove controls, duplicate-free face shuffling, segment-LCD digital complications, and per-face movement cadences. [Read the reference and approximation notes](docs/qwen-4-reference-notes.md).

![Qwen 4 city board](docs/assets/qwen-4-desktop.png)

![Qwen 4 watch and clock collection](docs/assets/qwen-4-faces.png)

[Phone view](docs/assets/qwen-4-mobile.png)

Inkling 2 Mini renders 62 watch and clock faces in an original standalone SVG page, with a live city board, searchable collection, and interactive inspection controls. [Read the reference and approximation notes](docs/inkling-2-mini-reference-notes.md).

![Inkling 2 Mini city board](docs/assets/inkling-2-mini-desktop.png)

![Inkling 2 Mini watch and clock collection](docs/assets/inkling-2-mini-faces.png)

[Phone view](docs/assets/inkling-2-mini-mobile.png)

Microsoft MAI Code 2 presents all 62 timepieces as an original standalone SVG instrument library. Its MAI Timeworks board stays ordered by IANA UTC offset, with duplicate-aware shuffling, a searchable collection, enlarged fixed-time inspection, working chronograph subdials, and a programmable Yacht-Master II countdown. [Read the reference and approximation notes](docs/mai-code-2-reference-notes.md).

![Microsoft MAI Code 2’s scratch-authored city board](docs/assets/mai-code-2-desktop.png)

![Microsoft MAI Code 2’s complete 62-piece SVG collection](docs/assets/mai-code-2-faces.png)

[Phone view](docs/assets/mai-code-2-mobile.png) · [Yacht-Master II inspection and countdown](docs/assets/mai-code-2-inspection.png)

GPT 6.2 Astra draws all 62 timepieces from the catalog. Select a city to see its watch and local time, or open a piece in the collection for a closer look. The inspector runs mechanical chronographs, digital stopwatches and the Yacht-Master II regatta countdown. [Reference notes and collection plate](docs/gpt-6.2-astra-reference-notes.md)

![GPT 6.2 Astra city clocks with the GMT-Master II set to New York time](docs/assets/gpt-6.2-astra-desktop.webp)

GPT 6.2 Sol pairs a featured city clock with a west-to-east city list. Its searchable collection contains all 62 watches and clocks, with enlarged inspection, chronograph controls, and a programmable regatta countdown. [Reference notes and full collection preview](docs/gpt-6.2-sol-reference-notes.md)

![GPT 6.2 Sol city board presenting the Rolex Submariner Date](docs/assets/gpt-6.2-sol-desktop.webp)

Gemini 4 Hydrogen implements all 62 faces in a clean-room standalone page, authored from scratch as the Hydrogen Observatory with its own `Intl` timezone engine, 205-city atlas, 24-hour solar meridian strip, and instance-scoped SVG horological kit. Each piece moves at its catalog cadence, fifteen chronographs run interactively, Lume Study illuminates authentic photoluminescent and electroluminescent compounds across the catalog, and any watch can be posed and assigned to a city. [Read its reference and approximation notes](docs/gemini-4-hydrogen-reference-notes.md).

![Gemini 4 Hydrogen’s 62 independently drawn SVG timepieces in catalog order](docs/assets/gemini-4-hydrogen-faces.png)

[Desktop view](docs/assets/gemini-4-hydrogen-desktop.png) · [Phone view](docs/assets/gemini-4-hydrogen-mobile.png) · [Inspection view](docs/assets/gemini-4-hydrogen-inspection.png)

Claude Fable 5.2 implements all 62 faces in a new standalone page, written from scratch with its own time engine, 136-city atlas and two-layer SVG drawing kit. Each face moves at its catalog cadence, city cards follow the local sky from dawn to night, fifteen chronographs run, and any piece can be posed, inspected up close and assigned to a city. [Read its reference and approximation notes](docs/fable-5.2-reference-notes.md).

![Claude Fable 5.2’s 62 SVG timepieces in catalog order](docs/assets/fable-5.2-faces.png)

[Desktop view](docs/assets/fable-5.2-desktop.png) · [Phone view](docs/assets/fable-5.2-mobile.png) · [Inspection view](docs/assets/fable-5.2-inspection.png)

Copilot Fusion Max is an independent standalone rendition with 62 original SVG faces, a live city board, saved city settings, face shuffling, a lume study, and a poseable dial inspector. Its maintainer-supplied model release date and project snapshot are both October 28, 2026. [Read the reference and approximation notes](docs/copilot-fusion-max-reference-notes.md).

![Copilot Fusion Max’s independently drawn collection of 62 timepieces](docs/assets/copilot-fusion-max-faces.png)

[Desktop view](docs/assets/copilot-fusion-max-desktop.png) · [Phone view](docs/assets/copilot-fusion-max-mobile.png)

Gemini 4 Carbon implements all 62 faces in a clean-room standalone page, authored from scratch as the Carbon Allotrope Observatory with its own `Intl` timezone engine, 174-city atlas, 24-hour solar meridian strip, and instance-scoped SVG horological kit. Each piece moves at its catalog cadence, fifteen chronographs run interactively, Lume Study illuminates authentic photoluminescent and electroluminescent compounds across the catalog, and any watch can be posed and assigned to a city. [Read its reference and approximation notes](docs/gemini-4-carbon-reference-notes.md).

![Gemini 4 Carbon’s 62 independently drawn SVG timepieces in catalog order](docs/assets/gemini-4-carbon-faces.png)

[Desktop view](docs/assets/gemini-4-carbon-desktop.png) · [Phone view](docs/assets/gemini-4-carbon-mobile.png) · [Inspection view](docs/assets/gemini-4-carbon-inspection.png)

GPT 6.1 Terra offers an independently written collection of 62 working SVG watches and clocks, with local city settings, a searchable collection, enlarged inspection, fixed hand positions, and chronograph controls. [Read its reference and approximation notes](docs/gpt-6.1-terra-reference-notes.md).

![GPT 6.1 Terra’s independently drawn collection of watches and clocks](docs/assets/gpt-6.1-terra-faces.png)

[Desktop view](docs/assets/gpt-6.1-terra-desktop.png) · [Phone view](docs/assets/gpt-6.1-terra-mobile.png) · [Inspection view](docs/assets/gpt-6.1-terra-inspection.png)

MiniMax M3.1 Flash implements all 62 faces in a standalone page written from scratch, with its own interface, `Intl` time engine, 150-city timezone atlas, and SVG drawing kit. Each face moves at its catalog cadence, cities can be added, removed, and shuffled, Lume Mode lights the lume plots across the catalog, the collection can be searched and filtered, and pieces can be inspected up close with working chronographs. [Read its reference and approximation notes](docs/minimax-m3-1-flash-reference-notes.md).

![MiniMax M3.1 Flash’s 62 independently drawn SVG timepieces](https://raw.githubusercontent.com/christopherrbrown3/world-clock/main/docs/assets/minimax-m3-1-flash-faces.png)

[Desktop view](https://raw.githubusercontent.com/christopherrbrown3/world-clock/main/docs/assets/minimax-m3-1-flash-desktop.png) · [Phone view](https://raw.githubusercontent.com/christopherrbrown3/world-clock/main/docs/assets/minimax-m3-1-flash-mobile.png)

Recursive Flint implements all 62 faces in a standalone page authored from scratch with its own interface, time engine, SVG drawing kit, and all 62 reference-led timepieces, each moving at its catalog cadence with live date and moon complications, a Lume Mode, a filterable 62-piece collection, and an inspector dialog. [Read its reference and approximation notes](docs/recursive-flint-reference-notes.md).

![Recursive Flint’s 62 independently drawn SVG timepieces](https://raw.githubusercontent.com/christopherrbrown3/world-clock/main/docs/assets/recursive-flint-faces.png)

[Desktop view](https://raw.githubusercontent.com/christopherrbrown3/world-clock/main/docs/assets/recursive-flint-desktop.png) · [Phone view](https://raw.githubusercontent.com/christopherrbrown3/world-clock/main/docs/assets/recursive-flint-mobile.png)

GitHub Copilot Hydrafusion implements all 62 faces in a clean-room standalone page with an original bioluminescent interface, independent city and SVG engines, saved city settings, collection search and filtering, fixed inspection poses, and a global lume study. [Read its reference and approximation notes](docs/hydrafusion-reference-notes.md).

![GitHub Copilot Hydrafusion's 62 independently drawn SVG timepieces](https://raw.githubusercontent.com/christopherrbrown3/world-clock/main/docs/assets/hydrafusion-faces.png)

[Desktop view](https://raw.githubusercontent.com/christopherrbrown3/world-clock/main/docs/assets/hydrafusion-desktop.png) · [Phone view](https://raw.githubusercontent.com/christopherrbrown3/world-clock/main/docs/assets/hydrafusion-mobile.png)

GPT 6.1 Sol implements all 62 faces in a new standalone page, authored from scratch from local photographs and public reference material. It has an original SVG drawing kit and time engine, 188 selectable cities, saved city settings, a searchable collection, enlarged inspection with fixed hand poses, lume studies, and working chronographs. [Read its reference and approximation notes](docs/gpt-6.1-sol-reference-notes.md).

![GPT 6.1 Sol’s 62 independently drawn SVG timepieces in catalog order](https://raw.githubusercontent.com/christopherrbrown3/world-clock/main/docs/assets/gpt-6.1-sol-faces.png)

[Desktop view](https://raw.githubusercontent.com/christopherrbrown3/world-clock/main/docs/assets/gpt-6.1-sol-desktop.png) · [Phone view](https://raw.githubusercontent.com/christopherrbrown3/world-clock/main/docs/assets/gpt-6.1-sol-mobile.png) · [Inspection view](https://raw.githubusercontent.com/christopherrbrown3/world-clock/main/docs/assets/gpt-6.1-sol-inspection.png)

Claude Sonnet 5.5 implements all 62 faces in a new standalone page, written from scratch with its own time engine, city atlas and SVG drawing kit. Each face moves at its catalog cadence, every city card carries a 24-hour day-part rail, and pieces can be searched, filtered, posed at fixed times and inspected up close. [Read its reference and approximation notes](docs/claude-sonnet-5.5-reference-notes.md).

![Claude Sonnet 5.5’s 62 SVG timepieces in catalog order](https://raw.githubusercontent.com/christopherrbrown3/world-clock/main/docs/assets/claude-sonnet-5.5-faces.png)

Grok 4.7 implements all 62 faces in a new standalone page, written from scratch with its own observatory interface, time engine, and SVG drawing kit. Each face moves at its catalog cadence. Cities can be added, removed, and shuffled, and pieces can be posed up close. [Read its reference and approximation notes](docs/grok-4.7-reference-notes.md).

![Grok 4.7’s 62 SVG timepieces in catalog order](https://raw.githubusercontent.com/christopherrbrown3/world-clock/main/docs/assets/grok-4.7-faces.png)

Claude Opus 5.5 implements all 62 faces in a new standalone page, written from scratch with its own time engine and SVG drawing kit. Each face moves at its catalog cadence, from beat-rate sweeps to switched LCD segments. Every city card shows a daylight, dawn, dusk or night badge from the sun’s position, and pieces can be posed and inspected up close. [Read its reference and approximation notes](docs/claude-opus-5.5-reference-notes.md).

![Claude Opus 5.5’s 62 SVG timepieces in catalog order](https://raw.githubusercontent.com/christopherrbrown3/world-clock/main/docs/assets/claude-opus-5.5-faces.png)

GPT 6 Luna implements all 62 faces in a standalone page with an independent time engine, individually drawn SVGs, saved city settings, a searchable collection, enlarged inspection, and chronograph controls. [Read its reference and approximation notes](docs/gpt-6-luna-reference-notes.md).

GPT 6 Sol implements all 62 faces in a new standalone page with individually authored SVG geometry, saved city settings, a searchable collection, enlarged inspection, and chronograph controls. [Read the reference and approximation notes](docs/gpt-6-sol-reference-notes.md).

![GPT 6 Sol's 62 individually drawn SVG timepieces in catalog order](https://raw.githubusercontent.com/christopherrbrown3/world-clock/main/docs/assets/gpt-6-sol-faces.png)

Astra implements all 62 faces with its own SVG toolkit and time engine, 176 selectable cities, saved city settings, a searchable collection, enlarged inspection, and chronograph controls.

![Astra’s independently drawn collection of working timepieces](https://raw.githubusercontent.com/christopherrbrown3/world-clock/main/docs/assets/astra-desktop.png)

[See Astra at phone width](https://raw.githubusercontent.com/christopherrbrown3/world-clock/main/docs/assets/astra-mobile.png) · [Browse the 62-object catalog](docs/watch-face-catalog.md) · [Read Astra’s reference and approximation notes](docs/astra-reference-notes.md)

Time comes from the browser clock and its `Intl` time-zone data, including daylight-saving rules available in that browser. Moon phases, power reserve, and other mechanical or astronomical displays can be simulations; a rendition’s notes explain its approximations. Keeping the browser and operating system current helps keep time-zone rules current.

## Run locally

No application install or build step is required:

```sh
git clone https://github.com/christopherrbrown3/world-clock.git
cd world-clock
```

Open `index.html` in a browser, then choose a model. On macOS, `open index.html` does this from the terminal. To go directly to GPT 6.2 Sol, open `versions/gpt-6.2-sol.html`.

Each model app is a standalone HTML file whose clocks work offline. Keep `assets/fonts/` alongside the index for its Bodoni Moda and Manrope typography. The index loads both fonts locally. A static server or GitHub Pages works too.

## Repository map

| Path | Purpose |
| --- | --- |
| [index.html](index.html) | Project introduction and model directory; GitHub Pages entry point |
| [versions/](versions/) | Standalone model renditions |
| [versions.json](versions.json) | Snapshot manifest and active-build pointer |
| [world-clock.html](world-clock.html) | Separate active working build |
| [docs/](docs/README.md) | Catalog, references, contribution and release guides |
| [assets/fonts/](assets/fonts/README.md) | Index fonts, licenses, and provenance |
| [scripts/validate.js](scripts/validate.js) | Dependency-free repository validation |

## Validate and contribute

With Node.js 20 or later:

```sh
npm test
```

No `npm install` is needed. Validation checks HTML structure, inline JavaScript syntax, manifest targets, five required face keys on every app page, the complete active-build catalog, and local Markdown link targets. CI runs on pull requests targeting `main` and on pushes to `main`.

These checks do not establish visual fidelity or exercise browser interactions. For edited pages, also check desktop and phone layouts, keyboard navigation, the console, offline behavior, and the affected time/date interactions.

Start with [CONTRIBUTING.md](CONTRIBUTING.md). The [model and contributor guide](docs/model-and-contributor-guide.md) covers reference-driven face work; the [GitHub workflow](docs/github-workflow.md) covers checkpoints, review, and merging. The [documentation index](docs/README.md) links all guides.

## License and attribution

Original code and documentation use the [MIT License](LICENSE). The bundled index fonts use the SIL Open Font License. See [assets/fonts/](assets/fonts/README.md) for notices and source information.

World Clock is independent and non-commercial. Brand, product, and character names identify the objects depicted; they do not imply affiliation or endorsement. See [NOTICE.md](NOTICE.md).
