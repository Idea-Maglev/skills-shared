# Squadron Report Format

```yaml
squadron_report:
  summary: string
  groups:
    - group_id: string
      label: string
      members:
        - string
      relations_summary: string
      impact_analysis:
        - target_skill: string
          affected_skill: string
          level: safe | caution | breaking
          description: string
      recommended_order:
        - skill: string
          reason: string
  isolated_nodes:
    - string
```

Reports should separate facts from recommendations and should not claim that an automated scan ran unless evidence exists.
