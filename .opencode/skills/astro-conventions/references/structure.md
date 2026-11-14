# Project structure

```text
/
├── public/                  # Static assets served as-is (favicon, fonts)
├── src/
│   ├── assets/              # Images processed by Astro
│   ├── components/          # Reusable .astro components (ToolCard, BaseLayout...)
│   ├── layouts/             # BaseLayout.astro (html skeleton, header, footer, SEO)
│   ├── pages/
│   │   ├── index.astro      # Home: list of tools
│   │   ├── about.astro
│   │   └── tools/
│   │       ├── json-formatter.astro
│   │       ├── char-generator.astro
│   │       └── <tool-name>.astro
│   ├── scripts/             # Client-side TypeScript (tool logic), imported by pages
│   │   └── tools/
│   │       ├── json-formatter.ts
│   │       └── char-generator.ts
│   ├── styles/              # Global CSS (only what is truly global)
│   └── utils/               # Shared pure TypeScript helpers (no DOM)
├── astro.config.mjs
├── tsconfig.json
└── package.json
```

## Rules

### Pages (`src/pages`)

- File name = URL slug, lowercase kebab-case: `json-formatter.astro` → `/tools/json-formatter`.
- Every page uses `BaseLayout` and sets `title` and `description` (SEO).
- Tool pages follow this skeleton:

```astro
---
import BaseLayout from "../../layouts/BaseLayout.astro";
---

<BaseLayout title="JSON Formatter" description="Format and validate JSON.">
  <main class="tool-page">
    <!-- tool UI -->
  </main>
</BaseLayout>

<script>
  import "../../scripts/tools/json-formatter.ts";
</script>
```

### Components (`src/components`)

- PascalCase file names: `ToolCard.astro`.
- Typed props:

```astro
---
interface Props {
  title: string;
  description: string;
  href: string;
}
const { title, description, href } = Astro.props;
---
```

- Keep components presentational; state and logic belong in `src/scripts`.

### Client scripts (`src/scripts`)

- One file per tool, same name as the page.
- Query DOM elements with strict null checks, fail fast:

```ts
const input = document.querySelector<HTMLTextAreaElement>("#json-input");
if (!input) throw new Error("#json-input not found");
```

- No libraries unless strictly necessary; the site should stay lightweight.

### Utilities (`src/utils`)

- Pure functions (no DOM access), typed, unit-testable.
- Tool logic goes here when you want to test it; `src/scripts` stays as the thin DOM wiring layer.

## Naming

| Element         | Convention      | Example            |
|-----------------|-----------------|--------------------|
| Pages           | kebab-case      | `char-generator.astro` |
| Components      | PascalCase      | `ToolCard.astro`   |
| Scripts/utils   | camelCase       | `jsonFormatter.ts` |
| CSS classes     | kebab-case      | `.tool-page`       |
| IDs             | kebab-case      | `#json-output`     |
