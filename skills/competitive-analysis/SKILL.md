---
name: competitive-analysis
description: Run evidence-based product or competitor analysis from natural language, folders, or both.
metadata:
  formal_action_name: Product Observation
  top_level_capability: Capability Evolution
  system_layer: Evolution and Governance
  lifecycle_chain: analysis_loop
  runtime_name_status: canonical_name_active
  distribution_scope: public
  author: feiyu.gao
  version: 0.1.0-public-draft
  last_updated: 2026-06-15
  input_modes:
    - natural_language
    - folder
  default_input_preference: folder
---

# Competitive Analysis

Competitive Analysis turns a product, framework, repository, or product folder into a structured observation report.

It favors folder-based evidence when available, because local documentation, specs, release notes, and configuration files usually produce stronger conclusions than a product name alone.

## When to use

- A user gives a product name or description and asks for competitor analysis.
- A user gives a folder or repository and wants an evidence-based product observation.
- A team wants reusable insights, new comparison targets, and next-step recommendations.
- A skillset needs research evidence before adapting or improving a capability.

## Workflow

1. Anchor the input and confirm the analysis object.
2. Define scope, dimensions, and comparison candidates.
3. Review prior observations when available.
4. Read primary evidence and separate facts from inference.
5. Identify new adjacent products or alternatives.
6. Produce a report and run the self-check.

## References

- [Workflow](references/workflow.md)
- [Dimensions](references/dimensions.md)
- [Insight lifecycle](references/insight-lifecycle.md)
- [Output template](references/output-template.md)
- [Self-check](references/self-check.md)
