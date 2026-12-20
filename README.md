<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/brand/hero-dark.png">
  <img alt="CHAOS to MODEL. Messy documents in. Model-ready datasets out. Every row has a way back. The word CHAOS is printed across a pile of messy papers. Beside it, a page from an 1895 French book shows the boxes c2m found on it. A line runs from the number 1789 on that page, through a tangle, to a tag that reads: the way back, 1789, box 115,206 to 398,250, page 1, signed." src="assets/brand/hero-light.png" width="880">
</picture>

<p align="center">
  <a href="https://github.com/heavyblanketpizza/chaos-to-model"><b>Apache-2.0 source code</b></a>
  &nbsp;·&nbsp;
  <a href="https://heavyblanketpizza.github.io/chaos-to-model-overview/"><b>Watch the demos</b></a>
  &nbsp;·&nbsp;
  <a href="docs/how-it-works.md"><b>How it works</b></a>
  &nbsp;·&nbsp;
  <a href="docs/benchmarks.md"><b>Benchmarks</b></a>
  &nbsp;·&nbsp;
  <a href="docs/progress.md"><b>Progress</b></a>
  &nbsp;·&nbsp;
  <a href="#questions"><b>FAQ</b></a>
</p>

**Chaos-to-Model** (`c2m`) turns messy folders of PDFs, scans, EPUB ebooks, office files, saved web pages, Markdown, plain text, LaTeX, and raster images into training data for text and vision models. It supports 16 formats and runs on hardware you control. Every exported row records its source file hash, its location in that file, and every step and model that touched it. On a PDF or scan, that location is the page and bounding box. You can trace any generated answer back to the exact passage or crop it came from.

Since 30 November 2026, `c2m make FOLDER` runs the full path in one command inside the Signal Deck terminal view. Remaining manual steps are listed under [Progress](#progress).

The engine source code is open under Apache-2.0 at [heavyblanketpizza/chaos-to-model](https://github.com/heavyblanketpizza/chaos-to-model). This repository holds the demos, concept animations, build history, and the 4 November 2026 text-only benchmark against Unsloth Data Recipes and NVIDIA NeMo Curator.

## Watch it run

<a href="https://heavyblanketpizza.github.io/chaos-to-model-overview/#live">
  <img alt="Terminal recording: c2m parses a two-page Korean scan, opens the extracted table beside its source page, compares three pipelines on the same file, and verifies a signed export." src="assets/films/live-session.gif" width="880">
</a>

<sub>A terminal session recorded in early November 2026, shown at 2x, in a demo console that drives the real engine. The parse, the table, its source box, and the signature check are live output. The recipe comparison reads the recorded benchmark runs. For the December 2026 Signal Deck and Four-Act Cassette Deck terminal recording, see the <a href="https://github.com/heavyblanketpizza/chaos-to-model#watch-it-run">engine repository</a>. Full-length narrated films live on the <a href="https://heavyblanketpizza.github.io/chaos-to-model-overview/">demo page</a>.</sub>

## At a glance

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/charts/kpis-dark.svg">
  <img alt="A scanned 310-page guide: c2m extracted 203,577 characters, Unsloth refused the upload, NeMo Curator extracted 309. On 28 scanned pages c2m read 4,337 Korean characters against 162 for each baseline. In 8 Korean PDFs c2m kept 6,727 table rows against 4,622 and 0. All of c2m's generated questions are in the passage's language, against 92.6% and 29.7%." src="assets/charts/kpis-light.svg" width="880">
</picture>

<sub>These counts come from the text-only benchmark published on 4 November 2026. Every pipeline ran on the same 12 files, matched by SHA-256. The corpus holds eight Korean agricultural guides and four Project Gutenberg books, and every pipeline used the same local teacher model. Counts describe extracted output, not accuracy. Unsloth ran with its default OCR settings, which cap uploads at 20 scanned pages, so it refused the 37 scanned pages in the rose guide. NeMo Curator's GPU PDF parser was not run. A plain text-layer reader stood in for it, so Curator's first three cards show that reader's output. Setup, caveats, and raw numbers live in <a href="docs/benchmarks.md">docs/benchmarks.md</a>.</sub>

## Why this exists

Open-weight models are easy to get. Training data made from a team's own documents is not. The material is a folder of PDFs, scans and manuals that often cannot leave the building, and the damage happens quietly during extraction:

- A Korean word split across two printed lines becomes two words.
- A table becomes a stream of loose numbers, or a measurement is mistaken for a phone number and redacted.
- Two editions of one book land on both sides of the train/test split, and the evaluation looks better than it is.
- Nobody can say which page a bad training example came from, or whether the dataset taught the model anything.

c2m makes that path one local workflow. It reads each document, including tables and scans, crops pages and figures for vision runs, applies your rules about what may be used, stamps a source trail onto every row, and measures what the result teaches a model.

## How it works

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/charts/pipeline-dark.svg">
  <img alt="Six stages: ingest, read, curate, generate, export, measure. One command, c2m make FOLDER, runs stages 1 to 5; finished work is saved as it goes, so a rerun carries on from there. Lineage travels with every row: the source file's hash, its place in that file (the page and the box on it, where known), and every step, tool version and model that touched it." src="assets/charts/pipeline-light.svg" width="880">
</picture>

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://heavyblanketpizza.github.io/chaos-to-model-overview/#concept"><img alt="Animation: naive extraction turns a structured page into an unusable mess." src="assets/clips/03-naive-extraction.gif"></a>
      <br><b>The problem.</b> Text pulled straight from PDF bytes loses layout and meaning.
    </td>
    <td width="50%" valign="top">
      <a href="https://heavyblanketpizza.github.io/chaos-to-model-overview/#concept"><img alt="Animation: structure-aware reconstruction keeps headings, sections and tables." src="assets/clips/04-structure-aware.gif"></a>
      <br><b>Structure-aware reading.</b> Headings, sections and tables survive. <code>shipped</code>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://heavyblanketpizza.github.io/chaos-to-model-overview/#concept"><img alt="Animation: layered deduplication with exact, near-duplicate and semantic filters." src="assets/clips/05-deduplication.gif"></a>
      <br><b>Layered deduplication.</b> Exact and near-duplicate layers are <code>shipped</code>. Semantic deduplication is <code>not built</code>, while embedding checks run for test-leak detection.
    </td>
    <td width="50%" valign="top">
      <a href="https://heavyblanketpizza.github.io/chaos-to-model-overview/#concept"><img alt="Animation: grounded synthesis from document chunks into SFT and preference datasets." src="assets/clips/09-sft-synthesis.gif"></a>
      <br><b>Grounded synthesis.</b> Every generated example is checked against its passage. <code>shipped</code>
    </td>
  </tr>
</table>

All eleven concept animations, each marked shipped, planned or not built, are in [docs/how-it-works.md](docs/how-it-works.md).

### Architecture on 1 December 2026

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/charts/architecture-dark.svg">
  <img alt="The architecture on 1 December 2026. Solid boxes are built, dashed boxes are planned, and grey struck-through items were sketched earlier and not built. Control plane: the runner is c2m make and c2m run, not Prefect or Dagster; the store is Lance and DuckDB with a search index, not Postgres; compute is a Mac, with a Runpod GPU machine for the writing and judging models, running open models, not Ray or Spark. Data plane: PDF and EPUB, Office and HTML, and text and image files, but not audio or video, go through extract and parse with vision-model readers into a canonical representation that keeps each row's place in its file, then normalize, with an opt-in quality score, and layered deduplication; repeating top works was not built. Synthesize writes in each language, with reasoning recipes; validate runs checks and a judge; student checks were not built. Out come datasets and sidecars: a corpus with lessons, an SFT set, preference and RL sets, and test sets; delta pairs for KTO and a steering builder were not built. Eval runs the proxy loop, without DPO arms, and every export is a signed bundle. Next: count the pages that qualify, then page-to-Markdown rows, and later questions asked on page images." src="assets/charts/architecture-light.svg" width="880">
</picture>

<sub>Historical snapshot drawn on 1 December 2026. Solid boxes were built on that date, dashed boxes were planned, and struck-out grey labels were dropped or unbuilt. Later December 2026 releases shipped six vision recipes, signed vision exports, text and image decontamination, and the Signal Deck TUI. See the current architecture diagram in <a href="https://github.com/heavyblanketpizza/chaos-to-model#under-the-hood">heavyblanketpizza/chaos-to-model</a>.</sub>

## Follow one number

Every exported row keeps the hash of its source file, its place in that file, and every step and model that produced it. For a PDF or scan the place is the page and, where known, the box around the text; for an ebook, an office file or a web page it is the paragraph or table.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/charts/story-dark.svg">
  <img alt="A scanned Korean rose guide, page 14: the 2019 cultivated area is 247 hectares. c2m parses the table and keeps its file hash, page, box and processing steps. A training question from the same guide cites its glossary entry on page 301. The research export of 3 November 2026 holding it is signed and verifies." src="assets/charts/story-light.svg" width="880">
</picture>

## Benchmarks

In the text-only benchmark published on 4 November 2026, three pipelines read the same 12 files and generated training sets with the same local teacher, `Qwen3.8-27B` (4-bit, MLX). Unsloth ran its **PDF Document QA** recipe at a pinned Studio commit. NeMo Curator ran its **Nemotron-CC** recipes (DiverseQA and Wikipedia-style rephrasing) at v1.4.0. Every change from the upstream recipes is listed in [the report](docs/benchmarks.md#how-the-baselines-were-run).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/charts/scans-dark.svg">
  <img alt="Scanned 310-page guide: c2m 203,577 characters, Unsloth refused, NeMo Curator 309. Hangul on 28 scanned pages: c2m 4,337, Unsloth 162 plus 4,164 Latin letters, NeMo Curator 162." src="assets/charts/scans-light.svg" width="880">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/charts/structure-dark.svg">
  <img alt="Eight Korean PDFs. Table rows kept: c2m 6,727, Unsloth 4,622, NeMo Curator 0. Page-number lines left in text: 164, 1,112, 1,734. Words split by a line break per 1,000 Hangul: 0.0, 0.0, 25.7. Replacement characters: 0, 0, 422." src="assets/charts/structure-light.svg" width="880">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/charts/datasets-dark.svg">
  <img alt="Questions in the passage's language: c2m 100%, Unsloth 92.6%, NeMo Curator 29.7%. Rephrases in the source language: c2m 100%, NeMo Curator 39.1%. Numbers kept when rephrasing: 89% and 57.1%. Abstention examples: c2m 35, others 0." src="assets/charts/datasets-light.svg" width="880">
</picture>

### Does the data teach a model more?

A small student is tuned on each pipeline's set and asked about works it never saw, under a [protocol committed before any run](docs/protocol/c2m.folds-1.md). Results over all six of the test's folds:

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/charts/proxy-scores-dark.svg">
  <img alt="Mean scores with 95% intervals over 202 held-out questions. Contains the answer: c2m 65.3%, Unsloth 61.4%, NeMo Curator 62.4%, untuned 76.7%. Exact match: 46.0%, 42.6%, 41.1%, 27.2%. Log-likelihood: -0.39, -0.51, -0.25, -1.06." src="assets/charts/proxy-scores-light.svg" width="880">
</picture>

- **Exact match:** the c2m-tuned student gives the exact answer most often, and the gap over NeMo Curator is outside the noise (**+5.0 points**, 95% interval +1.1 to +8.8). It did so from **377 rows against Curator's 1,396**.
- **Against Unsloth,** c2m leads on answer likelihood over all questions, and on exact match for the questions c2m wrote (**+5.7 points**, +1.3 to +10.1). Over all questions its exact-match lead (+3.5) is within the noise.
- **The primary score, "contains the answer", does not separate the three sets.** The untuned student scores highest on it because it answers at length; tuning teaches all three students to answer briefly.
- **NeMo Curator's students give the gold answer the highest likelihood**, clearly ahead of c2m on that score.
- **Format matters.** c2m's set includes 140 short-answer rows that ask for the same short copied reply as the evaluation; the baselines have none. An earlier single split (21 questions, 2 works), run before c2m added those rows, favoured Unsloth on exact match. Both are in the report.
- **Fold 6 of 6** finished on 4 November, after the first five were published, and was added on 1 December 2026. It moved each number a little and changed no conclusion. Seeds 1 and 2 of the robustness check were not run.

The paired differences, per question source, are in [the full report](docs/benchmarks.md#5-what-a-small-model-learns).

## Progress

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/charts/timeline-dark.svg">
  <img alt="Timeline from the first commit on 7 October 2026 to one command, c2m make, on 30 November and its hardening after review on 1 December 2026. Next: count the pages that qualify, then rows with page images." src="assets/charts/timeline-light.svg" width="880">
</picture>

<sub>This diagram tracks milestones from 7 October through 1 December 2026. The table below and the <a href="docs/progress.md#build-log">build log</a> cover the December 2026 multimodal, Signal Deck TUI, and public-release milestones.</sub>

| | Status on 16 December 2026 |
| --- | --- |
| **Repository** | Public under Apache-2.0 at [heavyblanketpizza/chaos-to-model](https://github.com/heavyblanketpizza/chaos-to-model) at commit `38a2799`. |
| **Engine** | Local Python library and CLI with 60,472 lines of Python under `src/chaos_to_model` and 2,504 collected tests. One command, `c2m make FOLDER`, runs ingest through signed export inside the live Signal Deck and Four-Act Cassette Deck terminal view, with `c2m show -i` row inspection and the `c2m verify` audit console. Finished work saves as it goes, so a rerun resumes after Ctrl-C and a hard crash loses at most 30 seconds of work. |
| **Formats** | 16 formats parsed on macOS inside a sandbox. Supported inputs are digital and scanned PDF, EPUB, `DOCX`, `PPTX`, `XLSX`, `ODT`, `ODP`, `ODS`, `HTML`, Markdown, plain text, LaTeX, `PNG`, `JPEG`, `TIFF`, and `WebP`. Hard scans go to PaddleOCR-VL and GLM-OCR. `c2m` crops pages and figures for vision runs and can also describe them as text. |
| **Languages tested** | Korean, English, and French. |
| **Recipes and outputs** | Seven text recipes run by default. Six vision recipes, `interleaved_qa`, `cross_modal_bridge`, `visual_solve`, `figure_to_code`, `visual_ground`, and `contrastive_abstain`, are ready to turn on in `c2m.toml`. Exports include pretraining text and lessons, text and vision SFT, preference, and RL sets, optional token shards, `assets/` crops and page images for vision runs, dataset cards, disclosures, text and image decontamination reports, and ECDSA P-256 signed manifests. Vision exports pack directly for `mlx-vlm`, `trl`, `verl`, and `openai`. |
| **Runs on** | Apple Silicon Mac with MLX, plus rented RunPod Linux GPU pods for writing, vetting, and grading with Gemma 4 and Qwen4. On Linux, the test suite passes on CPU, and synthesis, grading, and export run on GPU pods. Full-folder runs of ingest, read, and clean on Linux remain unproven. |
| **Evaluation** | Text proxy student via `c2m proxy` on held-out works, vision proxy comparison arms via `c2m proxy-arms` for figure-crop, caption-only, and full-page exports, and the 4 November 2026 text-only cross-validated benchmark across all 6 folds. |
| **Still by hand** | Configuring model server commands in `c2m.toml`, setting document rights with `c2m rights set` before a public export, resolving OCR disagreements with `c2m review`, and calibrating the LLM judge with `c2m calibrate`. A judge filters an export only after you label at least 200 pairs overall and 50 per language, and uncalibrated languages export unjudged. |
| **Next** | Prove full-folder ingest, read, and clean on Linux, and complete human calibration of the LLM judge so its verdicts can filter exports. |

For the full build log and the historical 4 November 2026 snapshot, see [docs/progress.md](docs/progress.md).

## What is public here

| In [`chaos-to-model`](https://github.com/heavyblanketpizza/chaos-to-model), Apache-2.0 | In this overview repository | Kept private |
| --- | --- | --- |
| Engine source code, CLI, and Signal Deck TUI | Demos, films, and concept animations | 4 November 2026 benchmark comparison scripts |
| Text and vision synthesis recipes, vetting, and judging code | Benchmark results as JSON and CSV in [`data/`](data/benchmarks) | User and customer documents |
| `c2m.toml` templates, Linux GPU overlay, and sidecar server scripts | Pre-registered evaluation protocols in [`docs/protocol/`](docs/protocol) | |
| 2,504 unit and integration tests | Chart and figure generators in [`tools/`](tools) | |

Every benchmark chart is drawn from the files in `data/` by `tools/`, which also draws the banner and the diagrams; none of them is drawn by hand.

## Questions

<details>
<summary><b>Does anything leave the machine?</b></summary>

Parsing, OCR, generation, judging and training run on your Mac, with open-weight models served on the Mac itself. You can choose to serve the writing and judging models on a GPU machine you rent instead; the passages they work on are then on that machine while it works. No AI company's service sees your documents. One command, `c2m metadata describe`, searches the web for a document's title, author or ISBN, by default only for documents marked public, and only when you run it; it was not used for the benchmark. Nothing else is built to send a document's text out.
</details>

<details>
<summary><b>What does it run on?</b></summary>

An Apple Silicon Mac with MLX, plus rented RunPod Linux GPU pods for synthesis, vetting, grading, and export with Gemma 4 and Qwen4. On Linux, the test suite passes on CPU, while full-folder runs of ingest, read, and clean on Linux are still unproven. The 4 November 2026 benchmark and the films in this repository were made on one M3 Max.
</details>

<details>
<summary><b>Why compare against Unsloth Data Recipes and NeMo Curator?</b></summary>

They are the closest public tools for turning documents into training data, one aimed at individual developers and one at large-scale curation. Both were run as published, with the same teacher, the same files and the same generation budget per task. Where a recipe needed a change to run on this hardware, the change is recorded. NeMo Curator's GPU PDF parser and quality classifiers need an NVIDIA GPU and were not run; a plain text-layer reader stood in for the parser, so the PDF results in Curator's column are that reader's.
</details>

<details>
<summary><b>Why Korean?</b></summary>

Korean documents are where extraction mistakes are easiest to see and most expensive: line breaks inside words, mixed scripts, dense tables and scans without a text layer. The benchmark also includes English and French ebooks as clean-text controls: 99.9 to 100% of c2m's text from them also appears in each baseline's output.
</details>

<details>
<summary><b>How do I try it?</b></summary>

`c2m` is open source under Apache-2.0 at [heavyblanketpizza/chaos-to-model](https://github.com/heavyblanketpizza/chaos-to-model). It needs Python 3.13+ and `uv`. Clone the engine repository, run `uv sync --frozen`, activate `.venv`, and run `c2m make ~/Downloads` inside an empty workspace folder. Setup steps, model server guides for Apple Silicon MLX and RunPod Linux GPU pods, and the command reference live in the [engine README](https://github.com/heavyblanketpizza/chaos-to-model#run-it).
</details>

---

<sub>Built by Juha Chung at <a href="https://www.westofthesun.com">West of the Sun</a> (태양의서쪽), Korea. Rose and agricultural guide pages: Rural Development Administration (농촌진흥청), 농업기술길잡이 series, shown for comparison. Ebooks: Project Gutenberg. The page at the top is page 1 of <i>Contes pour les bibliophiles</i> by Octave Uzanne and Albert Robida (Paris, 1895), as c2m read it: the boxes are regions it found on the scan, the tag gives the page and box it recorded for the heading with 1789, and the export holding that row is signed and verifies. © 2026 West of the Sun.</sub>
