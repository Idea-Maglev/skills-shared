# Design Principles

## Portable skill packages

Each skill should be usable as an independent package. A reader should understand the trigger, role, workflow, inputs, outputs, and references without access to a private workspace.

## Clear operating boundaries

A skill should say what it does, what it does not do, and when another skill or tool should take over. Boundaries make skills easier to combine, safer to adapt, and suitable for public distribution.

## Coordinated skillsets

Some skills are designed to work as a group. `skillsets/` captures those relationships explicitly so orchestration is part of the public artifact rather than hidden in a private catalog.

## Progressive disclosure

The top-level `SKILL.md` explains when and how to use a skill. Detailed procedures live under `references/` and are loaded only when the relevant workflow needs them.

## Evidence before automation

A skill or channel should not claim automated publishing, metrics, or registry support until the path has been verified. Draft artifacts may describe intended use, but they must not overstate readiness.
