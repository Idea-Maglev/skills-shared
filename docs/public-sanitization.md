# Public Sanitization Rules

Public skill artifacts are rewritten for a general audience. They must be self-contained and must not depend on private workspace state.

## Remove or rewrite

- Private filesystem paths and workstation-specific names.
- Internal repository aliases, package registry configuration, credentials, tokens, and auth instructions.
- Private catalog data, private issue references, private build outputs, and unpublished operating notes.
- Company-specific workflow assumptions that a public user cannot reproduce.
- Claims that a package, marketplace listing, or automation path exists before it has been verified.

## Preserve as public concepts

- Skill purpose and workflow logic.
- Public metadata such as name, description, role, input modes, and output expectations.
- Relationship semantics such as delegation, grouping, impact analysis, and evidence gates.
- Examples that are authored for public use and do not expose private context.
