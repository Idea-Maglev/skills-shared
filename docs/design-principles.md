# Design Principles

## Portable skill packages

Each skill should be understandable on its own. A reader should be able to identify the trigger, role, workflow, inputs, outputs, and references from the package content.

## Clear operating boundaries

A skill should say what it does, what it does not do, and when another skill or tool should take over. Boundaries make skills easier to combine and safer to adapt.

## Coordinated skillsets

Some capabilities are larger than a single `SKILL.md`. `skillsets/` captures relationships between skills so users can understand lead roles, support roles, sequencing, and impact paths.

## Progressive disclosure

The top-level `SKILL.md` explains when and how to use a skill. Detailed procedures live under `references/` and are loaded only when the relevant workflow needs them.

## Evidence before automation

A skill or channel should not claim automated publishing, metrics, marketplace support, or registry support until that path has been verified. Draft artifacts may describe intended use, but they should not overstate readiness.
