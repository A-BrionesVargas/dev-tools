---
description: Create a new Astro component following project conventions
---

Create a new Astro component named $ARGUMENTS.

## Steps

1. Load the `astro-conventions` skill and follow `references/structure.md`.
2. Create the component in `src/components/` with PascalCase naming.
3. Define typed props with an `interface Props` and destructure `Astro.props`.
4. Use a scoped `<style>` block; kebab-case class names.
5. Ask the user which props the component needs before writing it, unless $ARGUMENTS already specifies them.
6. Do not create test files for components; components must be presentational.
