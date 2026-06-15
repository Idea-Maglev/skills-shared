# Relation Model

A relation connects two public skill ids.

```yaml
- source: skill-squadron
  target: skill-scout
  type: delegates_to
  description: Skill Squadron delegates single-skill patrol work to Skill Scout.
```

Allowed relation types:

- `delegates_to`
- `informs`
- `complements`
- `sequences_after`

Impact analysis should consider:

- Interface compatibility.
- Shared data shape.
- Behavioral ordering.
- Evidence quality.
