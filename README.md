<div align="center">

# World Clock

**One brief. Many perspectives.**

AI models each build the same world clock: 62 famous watches and clocks, drawn in SVG and keeping real time.

[![CI](https://github.com/christopherrbrown3/world-clock/actions/workflows/ci.yml/badge.svg)](https://github.com/christopherrbrown3/world-clock/actions/workflows/ci.yml)
[![Live site](https://img.shields.io/website?url=https%3A%2F%2Fworldclock.christopherbrown.ai&label=live%20site&up_message=online&up_color=1f6f5c)](https://worldclock.christopherbrown.ai/)
[![Renditions](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fchristopherrbrown3%2Fworld-clock%2Fmain%2Fversions.json&query=%24.snapshots.length&label=renditions&color=a87a2a)](#renditions)
[![Timepieces](https://img.shields.io/badge/timepieces-62-a87a2a)](docs/watch-face-catalog.md)
[![Dependencies](https://img.shields.io/badge/dependencies-none-1f6f5c)](package.json)
[![License: MIT](https://img.shields.io/badge/license-MIT-51615d)](LICENSE)

[**Live site**](https://worldclock.christopherbrown.ai/) · [Documentation](docs/README.md) · [Watch catalog](docs/watch-face-catalog.md) · [Changelog](CHANGELOG.md) · [Contributing](CONTRIBUTING.md)

<a href="https://worldclock.christopherbrown.ai/"><img src="docs/assets/index-desktop.png" alt="The World Clock index: an animated gold and green watch movement above the model directory" width="900"></a>

</div>

## About

World Clock is a side-by-side comparison of how AI models design and write code. Every model gets the same brief and the same catalog, then builds its own page: the interface, the time engine and every drawing.

The results are easy to judge by eye. Case shapes, dial text, hands and motion all show what a model noticed and what it missed.

<div align="center">
<img src="docs/assets/submariner-comparison.jpg" alt="The Rolex Submariner as drawn by Claude Sonnet 5.6, GPT 6.3 Astra, Gemini 4 Neon, MAI Code 2.1 and Muse Glimmer 1.5" width="900">
<br>
<sub>One watch, five models: the Rolex Submariner from recent renditions by five providers.</sub>
</div>

## The brief

Each model is asked to deliver a single HTML page with:

- **62 timepieces** from a [shared catalog](docs/watch-face-catalog.md), from dive watches and chronographs to Big Ben and the Prague astronomical clock
- **SVG artwork only**, checked against reference photos, with no embedded watch images
- **Live local time** for each city, including daylight saving, using the browser's own time zone data
- **A city board** ordered west to east, with controls to add, remove and shuffle
- **Working details** such as dates, moon phases, second time zones and digital displays
- **Accessible controls** and a layout that works on phones

Results vary, and that is the point. Some renditions are more complete or more accurate than others, and some early ones build on previous work. The reference notes in the [documentation](docs/README.md) explain what each newer rendition approximates.

## Quick start

There is nothing to install or build.

```sh
git clone https://github.com/christopherrbrown3/world-clock.git
cd world-clock
open index.html   # macOS; on other systems, open the file in a browser
```

Every rendition is one HTML file, and its clocks keep running offline. A few older pages load a web font when a connection is available.

## Renditions

The five most recent releases:

| Model | Model release | Snapshot |
| --- | --- | --- |
| [Claude Sonnet 5.6](versions/claude-sonnet-5.6.html) | [2026-12-21](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) | 2026-12-21 |
| [Claude Opus 5.6](versions/claude-opus-5.6.html) | [2026-12-21](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) | 2026-12-21 |
| [Muse Glimmer 1.5](versions/muse-glimmer-1.5.html) | 2026-12-18 (maintainer-supplied) | 2026-12-20 |
| [GPT 6.3 Astra](versions/gpt-6.3-astra.html) | [2026-12-11](https://openai.com/index/introducing-gpt-6-3-astra/) | 2026-12-11 |
| [Microsoft MAI Code 2.1](versions/mai-code-2.1.html) | [2026-12-10](https://x.com/MicrosoftAI/status/2131059553689280603) (announcement) | 2026-12-16 |

<details>
<summary><strong>All renditions</strong></summary>

<br>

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

</details>

**Model release** is the vendor's launch date and links to its source where one exists. **Snapshot** is the day the rendition was captured here. See the [release date notes](docs/model-release-dates.md) for the evidence behind each date.

## Project structure

| Path | Contents |
| --- | --- |
| [`index.html`](index.html) | Project home page and model directory |
| [`versions/`](versions/) | One standalone page per model |
| [`versions.json`](versions.json) | Manifest of every rendition |
| [`world-clock.html`](world-clock.html) | Active development build, separate from the model pages |
| [`docs/`](docs/README.md) | Catalog, reference notes and project guides |
| [`scripts/`](scripts/) | Validation and tests |

## Development

Tests need Node.js 20 or later and no packages:

```sh
npm test
```

This validates every page, the manifest, the watch catalog and documentation links, then runs the tests for individual renditions. The same checks run in CI on every pull request. They can't judge how a watch looks, so visual changes also need a browser check.

## Contributing

Corrections to a watch face, bug reports and documentation fixes are welcome. Start with [CONTRIBUTING.md](CONTRIBUTING.md). To add a model, follow the [versioning guide](docs/model-versioning.md) and the [model and contributor guide](docs/model-and-contributor-guide.md).

## License

Code and documentation are available under the [MIT License](LICENSE). Bundled fonts keep their own open licenses, listed in [NOTICE.md](NOTICE.md).

World Clock is an independent, non-commercial project. Brand, product and character names identify the objects drawn and do not imply affiliation or endorsement.
