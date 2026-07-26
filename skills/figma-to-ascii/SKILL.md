---
name: figma-to-ascii
description: Turn Figma designs, screenshots, or product intent into ASCII layout specs that bridge design and implementation workflows.
metadata:
  formal_action_name: Figma to ASCII
  top_level_capability: Design Translation
  system_layer: Domain Layer
  lifecycle_chain: design_to_build
  runtime_name_status: canonical_name_active
  distribution_scope: public
  version: "0.1.0"
  license: MIT
  portability: standalone
  external_dependencies:
    - vision-capable multimodal model for image mode
    - ability to access the target Figma file or an already-open browser page for Figma URL mode
  author: feiyu.gao
  last_updated: 2026-07-26
---

# Figma to ASCII

## Overview

Convert a Figma design, screenshot, or plain-text product intent into an ASCII layout that preserves page structure and key interaction states. Use it when implementation needs a layout-oriented artifact that sits between design output and coding work.

ASCII is not just a sketch here. The goal is to express layout, hierarchy, and state transitions in a model-readable form so downstream implementation can reason about dialogs, expanded dropdowns, empty states, loading states, and similar UI variations.

## Input modes

| Mode | Input | Handling |
|:---|:---|:---|
| Screenshot mode | PNG/JPG screen capture | Read the image with a vision-capable model and translate it into ASCII blocks |
| Figma URL mode | Figma URL plus page context | Use this mode only when you can access the Figma file or an already-open browser page to retrieve the target screen; otherwise ask the user to provide a screenshot and continue with screenshot mode |
| Intent mode | Plain-text requirement or layout intent | Generate the ASCII structure directly from the described modules and states |

## When to use

- You need a structured bridge between design output and implementation work.
- A screenshot alone is not enough for a coding workflow to reason about layout.
- You need to represent both static layout and interaction states.
- You want a reusable artifact before generating code or a richer implementation spec.

## Operating rules

- Act as a Figma-to-ASCII translator.
- Read the workflow and step references before producing output.
- Treat Figma URL mode as an access-assisted flow, not a link-only parsing flow; if you cannot open the Figma file or related browser page, ask the user for a screenshot first.
- Preserve layout and hierarchy; do not invent missing modules to make the page look cleaner.
- Represent important interaction states as separate ASCII blocks when they affect implementation.
- Cross-check the generated ASCII against the source input before you hand it off.

## References

- [Workflow](references/workflow.md)
- [Step 1: Route input](references/step-01-route-input.md)
- [Step 2: Generate ASCII](references/step-02-generate-ascii.md)
- [Step 3: Cross-check](references/step-03-cross-check.md)
- [Step 4: Output implementation-ready spec](references/step-04-output-spec.md)
