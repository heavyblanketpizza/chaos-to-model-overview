<sub><a href="../README.md">Chaos-to-Model</a> / How it works</sub>

# How it works

c2m is a local engine with one job. It turns a folder of documents into training data for text and vision models while keeping a trail back to every source file. This page describes each stage and what every exported row carries. The full Apache-2.0 source code lives in [heavyblanketpizza/chaos-to-model](https://github.com/heavyblanketpizza/chaos-to-model).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/pipeline-dark.svg">
  <img alt="Six stages: ingest, read, curate, generate, export, measure. One command, c2m make FOLDER, runs stages 1 to 5; finished work is saved as it goes, so a rerun carries on from there. Lineage travels with every row: the source file's hash, its place in that file (the page and the box on it, where known), and every step, tool version and model that touched it." src="../assets/charts/pipeline-light.svg" width="880">
</picture>

## The six stages

**1. Ingest.** Every original is hashed and kept unchanged, so any later result can name the exact file it came from. Documents are parsed in sandboxed worker processes: a malformed or hostile file cannot reach the rest of the machine. Repeating a run reuses the work already done.

**2. Read.** Docling parses pages with their layout so headings, reading order, tables, captions, and figures stay intact. Vision OCR models re-read pages that parse poorly. When readers disagree, the page goes to a review queue instead of the export. `c2m` crops charts, photographs, and diagrams for vision runs and can also describe them as text, with chart values extracted into tables.

**3. Curate.** Korean words split across printed lines are joined, page furniture is removed, and tables stay tables. Duplicates are found at two levels, identical files and near-identical text. Editions of the same book are grouped into one *work*, and train, validation and test splits keep whole works together, so the same text never sits on both sides. Personal data is flagged and, where the profile says so, redacted.

**4. Generate.** A local model runs seven text recipes by default to write question-answer pairs, rephrases, preference pairs, and RL tasks from allowed passages. Six built-in vision recipes (`interleaved_qa`, `cross_modal_bridge`, `visual_solve`, `figure_to_code`, `visual_ground`, and `contrastive_abstain`) are ready to enable in `c2m.toml`. Each candidate is checked against its passage or image before it is kept, including evidence, numbers, and language. c2m also writes abstentions, where the right answer is that the source does not say.

**5. Export.** Documents enter with unknown rights. A profile decides what ships. The `public` profile admits public-domain and openly licensed material that meets its sensitivity and opt-out rules. The `research` profile admits more for private use, and `quick`, which `c2m make` uses by default, is `research` without the judge. An export holds Parquet shards, text and vision SFT, preference, and RL sets, cropped `assets/` when vision rows ship, optional token shards, a dataset card, a disclosure, a text and image decontamination report, lineage for every row, and an ECDSA P-256 signed manifest that verifies every file. Vision exports pack directly for `mlx-vlm`, `trl`, `verl`, and `openai`.

**6. Measure.** c2m tunes a small student model on the export with `c2m proxy` and scores it on works held out from training. For vision exports, `c2m proxy-arms` compares figure-crop, caption-only, and full-page runs. Two exports, or an export and another tool's dataset, can be compared at the same training budget.

Everything above runs across 16 formats on an Apple Silicon Mac with open-weight models. You can also serve the writing, vetting, and judging models on a rented RunPod Linux GPU pod. One command, `c2m make FOLDER`, runs stages 1 to 5 inside the Signal Deck terminal view, with `c2m show -i` for row inspection and `c2m verify` for signature audits. Another command, `c2m metadata describe`, searches the web for a document's title, author, or ISBN, and only when you run it. Nothing else sends document text off your machine.

## What a row carries

Every exported row can be followed back. Here is the table from the [rose guide](https://heavyblanketpizza.github.io/chaos-to-model-overview/#story), as exported:

```text
text     | 구분 | 1995년 | 2000년 | … | 2019년 |
         | 재배면적(ha) | 481 | 766 | … | 247 |
         …
source   sha256 6a5066d54fe43143bc5c97dbeb0459061b04defddb3ac0d5336f3833a6c3a949
page     14
box      38.8, 517.3 → 397.5, 581.0 pt, from the top-left of the page as shown
steps    ingest → parse → escalate → flatten → compose → export (the whole guide's),
         each with its tool version, settings hash and run id
```

A generated training example carries the same trail for the passage it was written from, plus the model that wrote it and the checks it passed.

## Concept animations

These animations were made for c2m's slides in August and September 2026. Some show where the product is going, not where it is, so each one says what exists today.

<code>shipped</code> works in the current engine. <code>planned</code> is on the plan and not built. <code>not built</code> was sketched and is not on the plan now. As of 16 December 2026.

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://heavyblanketpizza.github.io/chaos-to-model-overview/#clip-01"><img alt="Animation: high-level pipeline architecture." src="../assets/clips/01-architecture.gif"></a>
      <br><b>Architecture.</b> The full vision. The document path, from parsing through validated datasets and evaluation, is <code>shipped</code>. Audio and video inputs, the steering-vector builder, multilingual augmentation and cluster compute are <code>not built</code>.
    </td>
    <td width="50%" valign="top">
      <a href="https://heavyblanketpizza.github.io/chaos-to-model-overview/#clip-02"><img alt="Animation: sandboxed ingestion of documents, audio and video with a manifest keyed by SHA-256." src="../assets/clips/02-ingestion.gif"></a>
      <br><b>Ingestion.</b> Sandboxed document parsing, keyed by SHA-256 into a manifest: <code>shipped</code>. Audio transcription and video keyframes: <code>not built</code>.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://heavyblanketpizza.github.io/chaos-to-model-overview/#clip-03"><img alt="Animation: naive extraction produces an unusable mess." src="../assets/clips/03-naive-extraction.gif"></a>
      <br><b>Naive extraction.</b> The problem: text pulled straight from PDF bytes loses layout, and with it meaning.
    </td>
    <td width="50%" valign="top">
      <a href="https://heavyblanketpizza.github.io/chaos-to-model-overview/#clip-04"><img alt="Animation: structure-aware reconstruction into a canonical representation." src="../assets/clips/04-structure-aware.gif"></a>
      <br><b>Structure-aware reading.</b> The page becomes a structured document whose parts keep their place: <code>shipped</code>.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://heavyblanketpizza.github.io/chaos-to-model-overview/#clip-05"><img alt="Animation: layered deduplication." src="../assets/clips/05-deduplication.gif"></a>
      <br><b>Layered deduplication.</b> Exact and near-duplicate layers are <code>shipped</code>. Semantic deduplication by embedding similarity is <code>not built</code>, while embedding checks run for test-leak detection.
    </td>
    <td width="50%" valign="top">
      <a href="https://heavyblanketpizza.github.io/chaos-to-model-overview/#clip-06"><img alt="Animation: three dataset layers, pretraining, instruction tuning and steering vectors." src="../assets/clips/06-dataset-layers.gif"></a>
      <br><b>Three dataset layers.</b> Pretraining text and instruction sets: <code>shipped</code>. Steering vectors: <code>not built</code>.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://heavyblanketpizza.github.io/chaos-to-model-overview/#clip-07"><img alt="Animation: structure-aware chunking and multimodal packing for pretraining corpora." src="../assets/clips/07-pretraining-corpora.gif"></a>
      <br><b>Pretraining corpora.</b> Structure-aware chunks, model-written figure descriptions, and interleaved text-and-image rows with cropped figures and page images are <code>shipped</code>. Binary image token packing is <code>not built</code>.
    </td>
    <td width="50%" valign="top">
      <a href="https://heavyblanketpizza.github.io/chaos-to-model-overview/#clip-08"><img alt="Animation: a fine-tuned assistant answers a gardening question with expertise and persona." src="../assets/clips/08-sft-datasets.gif"></a>
      <br><b>Fine-tuning sets.</b> An illustration of where instruction data leads: domain knowledge with a voice. Text and vision SFT, preference, and RL sets are <code>shipped</code>.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://heavyblanketpizza.github.io/chaos-to-model-overview/#clip-09"><img alt="Animation: grounded synthesis with a grounding check, preference generation and SFT and DPO datasets." src="../assets/clips/09-sft-synthesis.gif"></a>
      <br><b>Grounded synthesis.</b> Candidates are mined from passages, checked against their evidence, and written as SFT and preference sets: <code>shipped</code>.
    </td>
    <td width="50%" valign="top">
      <a href="https://heavyblanketpizza.github.io/chaos-to-model-overview/#clip-10"><img alt="Animation: contrastive pairs produce a steering vector." src="../assets/clips/10-steering-vectors.gif"></a>
      <br><b>Steering vectors.</b> Contrastive response pairs as a third dataset layer, for behaviour control at inference: <code>not built</code>.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://heavyblanketpizza.github.io/chaos-to-model-overview/#clip-11"><img alt="Animation: anatomy of a steering vector from contrastive hidden states." src="../assets/clips/11-vector-anatomy.gif"></a>
      <br><b>Anatomy of a steering vector.</b> The mean difference of hidden states between contrastive completions: <code>not built</code>.
    </td>
    <td width="50%" valign="top">
      <br>Full-resolution versions of every animation play on the <a href="https://heavyblanketpizza.github.io/chaos-to-model-overview/#concept">demo page</a>, and the files are in <a href="../media/clips"><code>media/clips/</code></a>.
    </td>
  </tr>
</table>

---

Next: [Benchmarks](benchmarks.md) · [Progress](progress.md)
