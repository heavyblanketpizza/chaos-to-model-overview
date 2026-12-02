<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/brand/hero-dark.png">
  <img alt="CHAOS to MODEL. Messy documents in. Model-ready datasets out. Every row has a way back. The word CHAOS is printed across a pile of messy papers. Beside it, a page from an 1895 French book shows the boxes c2m found on it. A line runs from the number 1789 on that page, through a tangle, to a tag that reads: the way back, 1789, box 115,206 to 398,250, page 1, signed." src="assets/brand/hero-light.png" width="880">
</picture>

<p align="center">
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

**Chaos-to-Model** (`c2m`) turns a folder of PDFs, scans, EPUB ebooks, modern office files and saved web pages into training data, on a machine you control. Every row it exports keeps its source file, its place in that file (for a PDF or scan, the page and, where known, the box on it), and each step and model that touched it. You can trace a generated answer back to the passage it came from.

**The goal is one command: a folder in, a finished dataset out, nothing to do by hand in between.** Since 30 November 2026 one command, `c2m make FOLDER`, runs the whole path. What it still needs from a person is listed under [Progress](#progress).

This repository is the public overview: the idea, the demos, how the work is going, and how c2m compares with **Unsloth Data Recipes** and **NVIDIA NeMo Curator** on the same files. The engine itself is private while it is in pilot; to ask for access, see [Questions](#questions).

## Watch it run

<a href="https://heavyblanketpizza.github.io/chaos-to-model-overview/#live">
  <img alt="Terminal recording: c2m parses a two-page Korean scan, opens the extracted table beside its source page, compares three pipelines on the same file, and verifies a signed export." src="assets/films/live-session.gif" width="880">
</a>

<sub>A terminal session recorded in early November 2026, shown at 2×, in a demo console that drives the real engine. The parse, the table, its source box and the signature check are live output; the recipe comparison reads the recorded benchmark runs. Narrated version and full-length films on the <a href="https://heavyblanketpizza.github.io/chaos-to-model-overview/">demo page</a>.</sub>

## At a glance

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/charts/kpis-dark.svg">
  <img alt="A scanned 310-page guide: c2m extracted 203,577 characters, Unsloth refused the upload, NeMo Curator extracted 309. On 28 scanned pages c2m read 4,337 Korean characters against 162 for each baseline. In 8 Korean PDFs c2m kept 6,727 table rows against 4,622 and 0. All of c2m's generated questions are in the passage's language, against 92.6% and 29.7%." src="assets/charts/kpis-light.svg" width="880">
</picture>

<sub>From the benchmark published on 4 November 2026. Same 12 files for every pipeline, matched by SHA-256: eight Korean agricultural guides and four Project Gutenberg books. Same local teacher model. Counts describe extracted output, not accuracy. Unsloth ran with its default OCR settings, which allow 20 scanned pages in one upload; the guide needed 37, so its upload was refused. NeMo Curator's GPU PDF parser was not run: a plain text-layer reader stood in for it, so Curator's first three cards show that reader's output. Setup, caveats and every number: <a href="docs/benchmarks.md">docs/benchmarks.md</a>.</sub>

## Why this exists

Open-weight models are easy to get. Training data made from a team's own documents is not. The material is a folder of PDFs, scans and manuals that often cannot leave the building, and the damage happens quietly during extraction:

- A Korean word split across two printed lines becomes two words.
- A table becomes a stream of loose numbers, or a measurement is mistaken for a phone number and redacted.
- Two editions of one book land on both sides of the train/test split, and the evaluation looks better than it is.
- Nobody can say which page a bad training example came from, or whether the dataset taught the model anything.

c2m makes that path one local workflow: read each document, tables and scans included, apply the team's rules about what may be used, keep a trace for every row, and measure what the result teaches a model.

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
      <br><b>Layered deduplication.</b> Exact and near-duplicate layers <code>shipped</code>; the semantic layer it shows <code>not built</code>
    </td>
    <td width="50%" valign="top">
      <a href="https://heavyblanketpizza.github.io/chaos-to-model-overview/#concept"><img alt="Animation: grounded synthesis from document chunks into SFT and preference datasets." src="assets/clips/09-sft-synthesis.gif"></a>
      <br><b>Grounded synthesis.</b> Every generated example is checked against its passage. <code>shipped</code>
    </td>
  </tr>
</table>

All eleven concept animations, each marked shipped, planned or not built, are in [docs/how-it-works.md](docs/how-it-works.md).

### Architecture: built and planned

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/charts/architecture-dark.svg">
  <img alt="The architecture on 1 December 2026. Solid boxes are built, dashed boxes are planned, and grey struck-through items were sketched earlier and not built. Control plane: the runner is c2m make and c2m run, not Prefect or Dagster; the store is Lance and DuckDB with a search index, not Postgres; compute is a Mac, with a Runpod GPU machine for the writing and judging models, running open models, not Ray or Spark. Data plane: PDF and EPUB, Office and HTML, and text and image files, but not audio or video, go through extract and parse with vision-model readers into a canonical representation that keeps each row's place in its file, then normalize, with an opt-in quality score, and layered deduplication; repeating top works was not built. Synthesize writes in each language, with reasoning recipes; validate runs checks and a judge; student checks were not built. Out come datasets and sidecars: a corpus with lessons, an SFT set, preference and RL sets, and test sets; delta pairs for KTO and a steering builder were not built. Eval runs the proxy loop, without DPO arms, and every export is a signed bundle. Next: count the pages that qualify, then page-to-Markdown rows, and later questions asked on page images." src="assets/charts/architecture-light.svg" width="880">
</picture>

<sub>Solid boxes are built and dashed boxes are planned, as of 1 December 2026; struck-out grey labels were sketched earlier and are not built. Postgres, a cluster stack and the steering-vector builder were dropped: Lance and DuckDB do the store's work, a cluster is the wrong size for one Mac, and steering vectors lost to plain prompting in controlled tests. Prefect or Dagster, audio and video, and four items this drawing showed as planned on 5 November (repeating the best works, checks by the student model, delta pairs for KTO and DPO training arms) are not built and have no date.</sub>

## Follow one number

Every exported row keeps the hash of its source file, its place in that file, and every step and model that produced it. For a PDF or scan the place is the page and, where known, the box around the text; for an ebook, an office file or a web page it is the paragraph or table.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/charts/story-dark.svg">
  <img alt="A scanned Korean rose guide, page 14: the 2019 cultivated area is 247 hectares. c2m parses the table and keeps its file hash, page, box and processing steps. A training question from the same guide cites its glossary entry on page 301. The research export of 3 November 2026 holding it is signed and verifies." src="assets/charts/story-light.svg" width="880">
</picture>

## Benchmarks

In the benchmark published on 4 November 2026, three pipelines read the same 12 files and generated training sets with the same local teacher, `Qwen3.8-27B` (4-bit, MLX). Unsloth ran its **PDF Document QA** recipe at a pinned Studio commit. NeMo Curator ran its **Nemotron-CC** recipes (DiverseQA and Wikipedia-style rephrasing) at v1.4.0. Every change from the upstream recipes is listed in [the report](docs/benchmarks.md#how-the-baselines-were-run).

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

| | Status on 1 December 2026 |
| --- | --- |
| **Engine** | Local Python library and CLI, about 30,000 lines, with about 1,400 tests. Finished work is saved as it goes: stop a run with Ctrl-C and the next run carries on where it stopped; after a crash, at most about 30 seconds of finished work is done again. One command, `c2m make FOLDER`, runs everything from reading the files to a verified export. |
| **Formats** | PDFs (text and scanned), EPUB, modern Office and OpenDocument files, web pages, Markdown, LaTeX, plain text, and images read as scanned pages. Figures and charts become text. |
| **Languages tested** | Korean, English, French |
| **Outputs** | Pretraining text and the lessons written from it; SFT, preference and RL sets; test sets for evaluation; optional token shards. Parquet with dataset cards, lineage and a signed manifest. |
| **Runs on** | An Apple Silicon Mac; the writing and judging models can also run on a rented GPU machine. On Linux the tests pass on CPU, but no whole folder has been run on Linux, with or without an NVIDIA GPU. |
| **Evaluation** | Proxy student on held-out works; a cross-validated benchmark against two public recipes, published for all 6 of its folds. |
| **Still by hand** | Telling `c2m make` how to start your models; recording the rights you hold in each document before a public export; settling pages the readers disagree on; labelling question-and-answer pairs by hand (at least 200, and 50 in each language) until the judge agrees with people well enough to filter an export; a language where it does not is exported unjudged. |
| **Next** | Rows that carry page images, starting with a count of the pages that qualify. Today every row is text. |

The status of 4 November 2026, item by item, and the build log: [docs/progress.md](docs/progress.md).

## What is public here

| In this repository | Kept private |
| --- | --- |
| The idea, the demos and the concept animations | Engine source code |
| Benchmark results as JSON and CSV in [`data/`](data/benchmarks) | Prompts, checks and thresholds |
| The evaluation protocol, byte for byte as committed | Configuration and model settings |
| The code that draws every chart and diagram, in [`tools/`](tools) | Customer and pilot documents |

Every benchmark chart is drawn from the files in `data/` by `tools/`, which also draws the banner and the diagrams; none of them is drawn by hand.

## Questions

<details>
<summary><b>Does anything leave the machine?</b></summary>

Parsing, OCR, generation, judging and training run on your Mac, with open-weight models served on the Mac itself. You can choose to serve the writing and judging models on a GPU machine you rent instead; the passages they work on are then on that machine while it works. No AI company's service sees your documents. One command, `c2m metadata describe`, searches the web for a document's title, author or ISBN, by default only for documents marked public, and only when you run it; it was not used for the benchmark. Nothing else is built to send a document's text out.
</details>

<details>
<summary><b>What does it run on?</b></summary>

An Apple Silicon Mac; the writing and judging models can also run on a rented GPU machine. On Linux the tests pass on CPU, but no whole folder has been run on Linux, with or without an NVIDIA GPU. The benchmark and the films were made on one M3 Max.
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

c2m is in a private pilot. If you have documents you need to train on and cannot upload, open an issue or get in touch through <a href="https://www.westofthesun.com">westofthesun.com</a>.
</details>

---

<sub>Built by Juha Chung at <a href="https://www.westofthesun.com">West of the Sun</a> (태양의서쪽), Korea. Rose and agricultural guide pages: Rural Development Administration (농촌진흥청), 농업기술길잡이 series, shown for comparison. Ebooks: Project Gutenberg. The page at the top is page 1 of <i>Contes pour les bibliophiles</i> by Octave Uzanne and Albert Robida (Paris, 1895), as c2m read it: the boxes are regions it found on the scan, the tag gives the page and box it recorded for the heading with 1789, and the export holding that row is signed and verifies. © 2026 West of the Sun.</sub>
