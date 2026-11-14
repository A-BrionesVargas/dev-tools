# TypeScript rules

## Compiler

```json
// tsconfig.json (extends astro/tsconfigs/strict)
{
  "extends": "astro/tsconfigs/strict",
  "compilerOptions": {
    "noUncheckedIndexedAccess": true
  }
}
```

## Forbidden

| Avoid                       | Use instead                                        |
|-----------------------------|----------------------------------------------------|
| `any`                       | `unknown` + type narrowing                         |
| `x as SomeType` (abusive)   | Type guards (`is`), or fix the actual type          |
| `x!` (non-null assertion)   | Null check + early return/throw                     |
| `@ts-ignore` / `@ts-expect-error` without comment | Fix the type error        |
| `var`, `function` decls in scripts | `const`, arrow functions                     |
| String enums                | String literal unions (`type Mode = "a" \| "b"`)    |

## Patterns

### Props / options objects

```ts
interface Options {
  indent: number;
  sortKeys?: boolean;
}
```

### Result-style errors instead of throwing deep in the stack

```ts
type Result<T> = { ok: true; value: T } | { ok: false; error: string };

function parseJson(input: string): Result<unknown> {
  try {
    return { ok: true, value: JSON.parse(input) };
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
}
```

### Type guards

```ts
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
```

### DOM access

```ts
const el = document.querySelector<HTMLTextAreaElement>("#input");
if (!el) throw new Error("#input not found");
```

### Type-only imports

```ts
import type { Tool } from "../types";
```

## Exports

- Named exports only; no default exports in `src/utils` and `src/scripts`.
- Explicit return types on all exported functions.
- Order within a file: types → constants → functions → export statements if grouped at the end.
