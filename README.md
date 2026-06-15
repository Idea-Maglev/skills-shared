# Skills Shared

Skills Shared is a public collection of portable agent skills and skillsets. It is designed for people who want reusable capability modules that can be read, adapted, and composed across agent workflows.

The repository starts with a small capability-evolution suite and will grow over time as the skill model, metadata, documentation, and usage patterns mature.

## What is included

| Path | Purpose |
|:---|:---|
| `skills/` | Self-contained skill packages. |
| `skillsets/` | Coordinated groups that describe how skills work together. |
| `catalog.yaml` | Index for skills and skillsets in this repository. |
| `schemas/` | Lightweight contracts for catalog and skillset metadata. |
| `docs/` | Design notes for skill authors and users. |

## First skillset

`capability-evolution-suite` is the first coordinated set in this repository. It combines:

- `skill-scout` for discovering, evaluating, and adapting capability objects.
- `skill-squadron` for grouping related skills and analyzing cross-skill impact.
- `competitive-analysis` for evidence-based product and ecosystem research.

## How to read this repository

Start with `catalog.yaml` to see the available skills and skillsets. Then open a skill folder and read its `SKILL.md` for the trigger, role, workflow, and supporting references.

Use `skillsets/` when you want to understand how multiple skills should cooperate rather than treating each skill as an isolated folder.

## Status

This repository is an early public draft. Expect the skill package shape, catalog fields, and skillset conventions to evolve as more skills are added and used in real workflows.
