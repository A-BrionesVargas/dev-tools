export type Language = "typescript" | "python";
type Shape =
  | {
      kind: "primitive";
      name: "string" | "number" | "boolean" | "null" | "unknown";
    }
  | { kind: "array"; item: Shape }
  | { kind: "object"; fields: Map<string, { shape: Shape; optional: boolean }> }
  | { kind: "union"; options: Shape[] };

const unknown = (): Shape => ({ kind: "primitive", name: "unknown" });

function merge(a: Shape, b: Shape): Shape {
  if (a.kind === "object" && b.kind === "object") {
    const fields = new Map(a.fields);
    for (const [key, field] of fields) {
      const other = b.fields.get(key);
      fields.set(
        key,
        other
          ? {
              shape: merge(field.shape, other.shape),
              optional: field.optional || other.optional,
            }
          : { ...field, optional: true },
      );
    }
    for (const [key, field] of b.fields)
      if (!fields.has(key)) fields.set(key, { ...field, optional: true });
    return { kind: "object", fields };
  }
  if (a.kind === "array" && b.kind === "array")
    return { kind: "array", item: merge(a.item, b.item) };
  if (a.kind === "primitive" && a.name === "unknown") return b;
  if (b.kind === "primitive" && b.name === "unknown") return a;
  const options = [
    ...(a.kind === "union" ? a.options : [a]),
    ...(b.kind === "union" ? b.options : [b]),
  ];
  const result: Shape[] = [];
  for (const option of options) {
    const index = result.findIndex(
      (existing) =>
        existing.kind === option.kind &&
        (existing.kind !== "primitive" ||
          (option.kind === "primitive" && existing.name === option.name)),
    );
    if (index < 0) result.push(option);
    else if (option.kind === "object" || option.kind === "array")
      result[index] = merge(result[index], option);
  }
  return result.length === 1 ? result[0] : { kind: "union", options: result };
}

function infer(value: unknown): Shape {
  if (value === null) return { kind: "primitive", name: "null" };
  if (Array.isArray(value))
    return { kind: "array", item: value.map(infer).reduce(merge, unknown()) };
  if (typeof value === "object")
    return {
      kind: "object",
      fields: new Map(
        Object.entries(value).map(([key, item]) => [
          key,
          { shape: infer(item), optional: false },
        ]),
      ),
    };
  return {
    kind: "primitive",
    name: typeof value as "string" | "number" | "boolean",
  };
}

export function jsonToTypes(
  input: string,
  language: Language,
): { ok: true; value: string } | { ok: false; error: string } {
  try {
    let parsed: unknown = JSON.parse(input);
    let arrayDepth = 0;
    while (Array.isArray(parsed) && parsed.length === 1) {
      arrayDepth++;
      parsed = parsed[0];
    }
    const shape = infer(parsed);
    const declarations: string[] = [];
    let counter = 0;
    function render(node: Shape, depth: number): string {
      if (node.kind === "primitive") {
        if (language === "typescript") return node.name;
        return {
          string: "str",
          number: "float",
          boolean: "bool",
          null: "None",
          unknown: "Any",
        }[node.name];
      }
      if (node.kind === "union")
        return node.options.map((option) => render(option, depth)).join(" | ");
      if (node.kind === "array") {
        const item = render(node.item, depth);
        return language === "typescript" ? `Array<${item}>` : `list[${item}]`;
      }
      if (language === "typescript") {
        if (!node.fields.size) return "Record<string, unknown>";
        const indent = "  ".repeat(depth + 1);
        return `{\n${[...node.fields].map(([key, field]) => `${indent}${JSON.stringify(key)}${field.optional ? "?" : ""}: ${render(field.shape, depth + 1)};`).join("\n")}\n${"  ".repeat(depth)}}`;
      }
      const name = `Object${++counter}`;
      const fields = [...node.fields]
        .map(
          ([key, field]) =>
            `    ${JSON.stringify(key)}: ${field.optional ? `NotRequired[${render(field.shape, depth + 1)}]` : render(field.shape, depth + 1)},`,
        )
        .join("\n");
      declarations.push(
        `${name} = TypedDict(${JSON.stringify(name)}, {${fields ? `\n${fields}\n` : ""}})`,
      );
      return name;
    }
    let root = render(shape, 0);
    for (let i = 0; i < arrayDepth; i++)
      root = language === "typescript" ? `Array<${root}>` : `list[${root}]`;
    return {
      ok: true,
      value:
        language === "typescript"
          ? `export type Root = ${root};`
          : `from typing import Any, NotRequired, TypedDict\n\n${declarations.length ? `${declarations.join("\n\n")}\n\n` : ""}Root = ${root}`,
    };
  } catch (error: unknown) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "JSON inválido",
    };
  }
}
