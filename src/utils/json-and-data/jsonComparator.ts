import {
  JsonNumber,
  normalizeJsonNumber,
  parseJsonNumbers,
} from "./jsonNumbers.ts";
export type Difference = {
  path: string;
  kind: "Añadido" | "Eliminado" | "Modificado";
  before?: unknown;
  after?: unknown;
};
export type Comparison =
  | { ok: false; errors: { first?: string; second?: string } }
  | { ok: true; differences: Difference[] };

export function compareJson(first: string, second: string): Comparison {
  const errors: { first?: string; second?: string } = {};
  let left: unknown;
  let right: unknown;
  try {
    left = parseJsonNumbers(first);
  } catch (error) {
    errors.first = error instanceof Error ? error.message : "JSON inválido";
  }
  try {
    right = parseJsonNumbers(second);
  } catch (error) {
    errors.second = error instanceof Error ? error.message : "JSON inválido";
  }
  if (errors.first || errors.second) return { ok: false, errors };

  const differences: Difference[] = [];
  const pending = [{ left, right, path: "$" }];
  while (pending.length) {
    const item = pending.pop()!;
    const a = item.left;
    const b = item.right;
    if (a === b) continue;
    if (a instanceof JsonNumber || b instanceof JsonNumber) {
      if (
        a instanceof JsonNumber &&
        b instanceof JsonNumber &&
        normalizeJsonNumber(a.raw) === normalizeJsonNumber(b.raw)
      )
        continue;
      differences.push({
        path: item.path,
        kind: "Modificado",
        before: a instanceof JsonNumber ? a.toJSON() : a,
        after: b instanceof JsonNumber ? b.toJSON() : b,
      });
      continue;
    }
    if (Array.isArray(a) && Array.isArray(b)) {
      for (let i = Math.max(a.length, b.length) - 1; i >= 0; i--) {
        const path = `${item.path}[${i}]`;
        if (i >= a.length)
          differences.push({ path, kind: "Añadido", after: b[i] });
        else if (i >= b.length)
          differences.push({ path, kind: "Eliminado", before: a[i] });
        else pending.push({ left: a[i], right: b[i], path });
      }
    } else if (
      a !== null &&
      b !== null &&
      typeof a === "object" &&
      typeof b === "object" &&
      !Array.isArray(a) &&
      !Array.isArray(b)
    ) {
      const firstObject = a as Record<string, unknown>;
      const secondObject = b as Record<string, unknown>;
      const keys = [
        ...new Set([...Object.keys(firstObject), ...Object.keys(secondObject)]),
      ].sort();
      for (const key of keys) {
        const path = `${item.path}[${JSON.stringify(key)}]`;
        if (!Object.hasOwn(firstObject, key))
          differences.push({ path, kind: "Añadido", after: secondObject[key] });
        else if (!Object.hasOwn(secondObject, key))
          differences.push({
            path,
            kind: "Eliminado",
            before: firstObject[key],
          });
        else
          pending.push({
            left: firstObject[key],
            right: secondObject[key],
            path,
          });
      }
    } else
      differences.push({
        path: item.path,
        kind: "Modificado",
        before: a,
        after: b,
      });
  }
  differences.sort((a, b) => a.path.localeCompare(b.path));
  return { ok: true, differences };
}

export function formatComparison(differences: Difference[]): string {
  if (!differences.length) return "Los documentos son equivalentes.";
  return differences
    .map((difference) => {
      const values =
        difference.kind === "Añadido"
          ? `Nuevo: ${JSON.stringify(difference.after)}`
          : difference.kind === "Eliminado"
            ? `Anterior: ${JSON.stringify(difference.before)}`
            : `Anterior: ${JSON.stringify(difference.before)} → Nuevo: ${JSON.stringify(difference.after)}`;
      return `${difference.kind} ${difference.path}\n${values}`;
    })
    .join("\n\n");
}
