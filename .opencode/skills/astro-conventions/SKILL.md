---
name: Astro Conventions
description: Project conventions for the Astro + TypeScript static tools site (structure, components, pages, styling)
---

## Workflow

1. Read `references/structure.md` before creating or modifying any file.
2. Follow the component and page conventions exactly; do not invent new folders or patterns.
3. This is a **static** site (`output: "static"`). Never suggest server-side rendering, SSR adapters, or database usage.

## Key rules (summary)

- Components in `src/components`, pages in `src/pages`, layouts in `src/layouts`.
- All client-side logic lives in TypeScript modules in `src/scripts`, imported by components. Keep `.astro` frontmatter minimal.
- Each tool (JSON formatter, character generator, etc.) is one self-contained page under `src/pages/tools/` plus its components/scripts.
- Prefer scoped `<style>` blocks in components; no global CSS unless defined in `src/styles`.
- Use TypeScript everywhere: type all props with `Astro.props<Props>()` or `interface Props`.
