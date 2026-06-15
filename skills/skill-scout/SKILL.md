---
name: skill-scout
description: Discover, evaluate, adapt, and continuously improve agent skills from public sources.
metadata:
  formal_action_name: Skill Discovery
  top_level_capability: Capability Evolution
  system_layer: Evolution and Governance
  lifecycle_chain: governance_loop
  runtime_name_status: active_legacy_name
  distribution_scope: public
  author: feiyu.gao
  version: 0.1.0-public-draft
  last_updated: 2026-06-15
---

# Skill Scout

Skill Scout helps an agent find useful public skill or workflow patterns, evaluate them, adapt them into a local capability, and keep existing skills current.

It has two modes:

- **Scout mode**: Start from a user need, search public sources, evaluate candidates, adapt the best pattern, and produce a registration-ready capability draft.
- **Patrol mode**: Start from an existing skill catalog, look for stronger public alternatives or improvements, compare differences, and report upgrade opportunities.

## When to use

- A user needs a new skill but does not want to design it from scratch.
- A team wants to compare an existing skill against public examples.
- A skillset needs single-skill patrol as part of a larger grouped review.
- A repository wants a repeatable way to document search evidence before adopting a capability.

## Public workflow

1. Parse the request and define the intended capability.
2. Search public sources and record actual evidence links.
3. Evaluate candidates against the local need and operating constraints.
4. Adapt the selected pattern into a public-safe skill or workflow draft.
5. Register the result in a public catalog or return a registration-ready entry.

## Evidence gate

Do not generate or rewrite a core skill from public inspiration unless the search step records actual source evidence. A source list alone is not enough.

## References

- [Workflow](references/workflow.md)
- [Evaluation rubric](references/evaluation-rubric.md)
- [Public source registry](references/source-registry.yaml)
- [Example request](examples/new-skill-request.md)
