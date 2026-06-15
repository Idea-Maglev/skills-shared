# Authoring Guidelines

## Write for the user of the skill

A skill package should explain the capability in terms of user intent, operating context, and expected outcome. Avoid process notes that only make sense to the author.

## Keep skills self-contained

A public skill should include the references, examples, and metadata needed to understand its behavior. If a workflow depends on another skill or external tool, name that dependency explicitly.

## Prefer stable names and paths

Use stable skill IDs, filenames, and reference paths. This lets other repositories, catalogs, and skillsets point to the package without relying on conversational context.

## Separate skill logic from release management

The repository should describe skills and skillsets. Release checks, publication approval, and repository administration belong to the maintainers' release workflow rather than to individual skill packages.
