<sub><a href="../README.md">Chaos-to-Model</a> / Progress</sub>

# Progress

The engine source code is open under Apache-2.0 at [heavyblanketpizza/chaos-to-model](https://github.com/heavyblanketpizza/chaos-to-model). The build log and current counts below run through 16 December 2026 at commit `38a2799`, matching the status table in the [README](../README.md#progress). The timeline figure and the dated 4 November 2026 sections remain as historical snapshots.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/timeline-dark.svg">
  <img alt="Timeline from the first commit on 7 October 2026 to one command, c2m make, on 30 November and its hardening after review on 1 December 2026. Next: count the pages that qualify, then rows with page images." src="../assets/charts/timeline-light.svg" width="880">
</picture>

<sub>This figure tracks milestones from 7 October through 1 December 2026. The December 2026 multimodal, Signal Deck TUI, and Apache-2.0 release milestones are recorded in the build log below.</sub>

## Demo films

All three show real output from the engine on real documents, and none simulates a pipeline event. Where a film uses a concept animation or a viewer built for the film, its caption says so. For the December 2026 Signal Deck and Four-Act Cassette Deck terminal recording, see [heavyblanketpizza/chaos-to-model](https://github.com/heavyblanketpizza/chaos-to-model#watch-it-run).

<table>
  <tr>
    <td width="33%" valign="top">
      <a href="https://heavyblanketpizza.github.io/chaos-to-model-overview/#live"><img alt="Live session poster" src="../assets/films/live-session.jpg"></a>
      <br><b>Live session</b> · 60 s, silent
      <br><sub>A terminal session at 2× in a demo console that drives the engine: parse a two-page scan, open its table beside the source, compare recipes, verify the export.</sub>
    </td>
    <td width="33%" valign="top">
      <a href="https://heavyblanketpizza.github.io/chaos-to-model-overview/#story"><img alt="Follow one number poster" src="../assets/films/model-ready.jpg"></a>
      <br><b>Follow one number</b> · 56 s, narrated
      <br><sub>The number 247 from a scanned rose guide to a signed training set, with the benchmark results in between. Opens and closes on concept animations.</sub>
    </td>
    <td width="33%" valign="top">
      <a href="https://heavyblanketpizza.github.io/chaos-to-model-overview/#walkthrough"><img alt="Evidence walkthrough poster" src="../assets/films/walkthrough.jpg"></a>
      <br><b>Evidence walkthrough</b> · 60 s, captioned
      <br><sub>Eight chapters over a frozen snapshot of the workspace, from inbox to verified export, in a read-only evidence viewer built for the film.</sub>
    </td>
  </tr>
</table>

## Historical snapshot from November 4, 2026

This table preserves the pre-release status recorded on 4 November 2026. For the current public release as of 16 December 2026, see the [README](../README.md#progress) and the tables below.

| Area | Shipped | In progress | Roadmap |
| --- | --- | --- | --- |
| **Inputs** | PDFs with and without a text layer, EPUB, office files, web pages | | Audio and video |
| **Reading** | Layout-aware parsing; vision OCR for hard pages; review queue when readers disagree; figures and charts described as text | | |
| **Curation** | Korean line-break and table repair; exact and near-duplicate detection; editions grouped into works; whole-work splits; personal-data flags and redaction | | Semantic deduplication |
| **Rules** | Rights and sensitivity profiles; opt-outs honoured; unknown rights kept explicit | | |
| **Generation** | Grounded QA, rephrase and entity-based synthesis; abstentions; short-answer variants; preference pairs | Calibrating the LLM judge against human labels | Steering-vector datasets; multilingual augmentation |
| **Export** | Parquet, SFT, preference and RL sets, token shards, dataset card, disclosure, lineage, signed manifest | | |
| **Evaluation** | Proxy student on held-out works; comparison at a fixed budget | Fold 6 and seeds 1–2 of the cross-validated benchmark | |
| **Product** | Python library and CLI for Apple Silicon | Pilot kit: install, sample data, guided workflow | Team workflow and review interface; scale beyond one machine |

## By the numbers

| | November 4, 2026, historical | December 16, 2026, commit `38a2799` |
| --- | --- | --- |
| First commit | October 7, 2026 | October 7, 2026 |
| Release status | Private development, 36 commits | Public Apache-2.0 repository at [heavyblanketpizza/chaos-to-model](https://github.com/heavyblanketpizza/chaos-to-model) |
| Engine | about 25,500 lines of Python | 60,472 lines of Python under `src/chaos_to_model` |
| Tests | about 1,050, plus integration suites against the live readers and model servers | 2,504 collected tests, plus Docling and live model-server integration suites |
| Formats | PDF, EPUB, office files, web pages | 16 formats: digital and scanned PDF, EPUB, `DOCX`, `PPTX`, `XLSX`, `ODT`, `ODP`, `ODS`, `HTML`, Markdown, plain text, LaTeX, `PNG`, `JPEG`, `TIFF`, and `WebP` |
| Synthesis recipes | Text recipes | 7 text recipes on by default and 6 vision recipes ready in `c2m.toml` |
| Benchmark corpus, November 4, 2026, text-only | 12 files, 2,018 PDF pages, 3.28 million characters in Korean, English, and French | Unchanged, with all 6 seed-0 folds scored on text-only data |
| Hardware | one M3 Max | Apple Silicon Mac with MLX, plus rented RunPod Linux GPU pods for synthesis, vetting, grading, and export |

## Build log

| Date | Milestone |
| --- | --- |
| Oct 7 | First commit. |
| Oct 8 | Document tables that carry lineage; curation and export phases. |
| Oct 9 | Typed identifiers, the AIPREF rights vocabulary and tokenizers in export; grounded synthesis; sandboxed workers. |
| Oct 10 | Metadata, web fetching and editions; the judge and the proxy-student loop. |
| Nov 1 | The 12-file benchmark corpus ingested. |
| Nov 2 | Vision OCR readers served on demand; Korean PDF repairs for word breaks, tabs, phone numbers and colophons. |
| Nov 3 | Unsloth and NeMo Curator baselines and their comparisons; signed research export; the first single-split evaluation. |
| Nov 3 | Cross-validation protocol committed, then the runs started. |
| Nov 3–4 | Figures stage: pictures, charts and diagrams become text, tested end to end. |
| Nov 4 | Benchmark published with 5 of 6 folds scored; the sixth finished after publication. |
| Nov 5 | Linux checks pass on a GPU pod; a learned quality score; question variants; vetting; decontamination at export; the generator and judge served on a rented GPU machine. |
| Nov 6 | Reasoning recipes; a second question writer. |
| Nov 29 | Search across every passage; CI on Linux for every push. |
| Nov 30 | `c2m make`: a folder to a verified dataset in one command. |
| Dec 1 | `c2m make` hardened after review; the benchmark's sixth fold added to the report. |
| Dec 11 | Initial public release of [heavyblanketpizza/chaos-to-model](https://github.com/heavyblanketpizza/chaos-to-model) under Apache-2.0. The release shipped the multimodal pipeline across 16 input formats, six built-in vision recipes (`interleaved_qa`, `cross_modal_bridge`, `visual_solve`, `figure_to_code`, `visual_ground`, and `contrastive_abstain`), signed vision exports for `mlx-vlm`, `trl`, `verl`, and `openai`, `c2m proxy-arms`, and text and image decontamination. |
| Dec 14 | Canonical Apache-2.0 license text committed. Live Cassette Deck terminal UI and pipeline telemetry added. |
| Dec 15 | Signal Deck TUI upgraded with the Four-Act Cassette Deck, inline scan previews in `c2m show -i`, and the `c2m verify` audit console. |
| Dec 16 | Public repository at commit `38a2799` with 60,472 lines of Python under `src/chaos_to_model` and 2,504 collected tests. |

## Historical priorities from November 4, 2026

1. **Finish the benchmark.** Fold 6, then seeds 1 and 2. Results go into [the report](benchmarks.md) whatever they show.
2. **Calibrate the judge.** Label a sample by hand so the LLM judge's verdicts can be trusted in exports.
3. **Run an external pilot** on a team's own documents, on their own machine, and measure the preparation time it saves and what their model learns.

**Status on 16 December 2026.** Fold 6 finished on 4 November and joined the report on 1 December, while seeds 1 and 2 remain unrun. The engine opened publicly under Apache-2.0 on 11 December instead of staying in a closed pilot. Human calibration of the LLM judge remains open, and full-folder ingest, read, and clean on Linux remains unproven.

---

Next: [How it works](how-it-works.md) · [Benchmarks](benchmarks.md)
