---
name: skill-squadron
description: Analyze groups of related skills, run coordinated patrols, and report cross-skill impact.
metadata:
  formal_action_name: Skill Squadron
  top_level_capability: Capability Evolution
  system_layer: Evolution and Governance
  lifecycle_chain: governance_loop
  runtime_name_status: active_legacy_name
  distribution_scope: public
  author: feiyu.gao
  version: 0.1.0-public-draft
  last_updated: 2026-06-15
---

# Skill Squadron

Skill Squadron is the coordination layer for related skills. It turns a flat skill catalog into relationship-aware groups, then runs grouped review, delegated patrol, and cross-skill impact analysis.

## When to use

- A repository has multiple skills that call, complement, or influence each other.
- A maintainer wants to understand which skills should be reviewed together.
- A change to one skill may affect another skill's interface, data flow, or behavior.
- A public skillset needs a readable group-level report.

## Public workflow

1. Read `catalog.yaml` and `skillsets/*.yaml`.
2. Build a relation graph from public skillset relations.
3. Group connected skills and identify isolated nodes.
4. Delegate single-skill review to Skill Scout when deeper patrol is needed.
5. Analyze interface, data-flow, and behavior impact across related skills.
6. Produce a group-level Squadron report.

## References

- [Workflow](references/workflow.md)
- [Relation model](references/relation-model.md)
- [Report format](references/report-format.md)
- [Example group review](examples/capability-evolution-review.md)
