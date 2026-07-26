# Step 2: Generate ASCII

For screenshot mode:

- Read the visible modules from top to bottom.
- Preserve horizontal grouping within the same row.
- Use separate ASCII blocks for distinct interaction states when needed.

For Figma URL mode:

- Obtain the target screen or an equivalent image representation from an accessible Figma file or already-open browser page first.
- If that access is unavailable, ask the user to provide a screenshot and switch to screenshot mode.
- Then follow the screenshot-mode generation rules.

For intent mode:

- Translate the described modules, hierarchy, and state changes into an ASCII layout.
- Prefer structural fidelity over visual flourish.
