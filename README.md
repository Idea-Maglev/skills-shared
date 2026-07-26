# Skills Shared

Public, portable agent skills curated from the Maglev operating system.

This repository is not a mirror of a private `.agents/skills` tree. Each skill here is rewritten as a public artifact with stable paths, public-facing assumptions, and explicit boundaries. The repository also includes `skillsets/` so related skills can be distributed as coordinated groups rather than isolated folders.

## What is included

| Path | Purpose |
|:---|:---|
| `skills/` | Self-contained public skill packages. |
| `skillsets/` | Coordinated groups that describe how skills work together. |
| `catalog.yaml` | Public index for skills and skillsets. |
| `schemas/` | Lightweight contracts for the catalog and skillset files. |
| `docs/` | Design principles and public sanitization rules. |

## First skillset

`capability-evolution-suite` is the first coordinated set in this repository. It combines:

- `skill-scout` for discovering and adapting capability objects.
- `skill-squadron` for grouping related skills and analyzing cross-skill impact.
- `competitive-analysis` for evidence-based product and ecosystem research.

## How to read this repository

Start with `catalog.yaml` to see the available skills and skillsets. Then open a skill folder and read its `SKILL.md` for the trigger, role, workflow, and supporting references.

Use `skillsets/` when you want to understand how multiple skills should cooperate rather than treating each skill as an isolated folder.

## Boundaries

Public artifacts in this repository must not include private workspace paths, internal repository names, private catalog contents, company-specific workflow assumptions, credentials, or package publishing claims that have not been verified.

Run local checks with:

```bash
node scripts/check-public-boundary.mjs
node scripts/validate-catalog.mjs
```
