import {
  compareJson,
  formatComparison,
} from "../../../utils/json-and-data/jsonComparator";

const first = document.querySelector<HTMLTextAreaElement>("#compare-first");
const second = document.querySelector<HTMLTextAreaElement>("#compare-second");
const status = document.querySelector<HTMLElement>("[data-compare-status]");
const compare = document.querySelector<HTMLButtonElement>(
  "[data-compare-action]",
);
const diff = document.querySelector<HTMLElement>("[data-compare-diff]");
const lines = document.querySelector<HTMLElement>("[data-compare-lines]");
const copy = document.querySelector<HTMLButtonElement>("[data-compare-copy]");
const edit = document.querySelector<HTMLButtonElement>("[data-compare-edit]");
const resultClear = document.querySelector<HTMLButtonElement>(
  "[data-compare-result-clear]",
);
const secondWrapper = second?.closest<HTMLElement>(".textarea-wrapper");
const firstClear = document.querySelector<HTMLButtonElement>(
  "[data-compare-first-clear]",
);
const secondClear = document.querySelector<HTMLButtonElement>(
  "[data-compare-second-clear]",
);
if (
  !first ||
  !second ||
  !status ||
  !compare ||
  !diff ||
  !lines ||
  !copy ||
  !edit ||
  !resultClear ||
  !secondWrapper ||
  !firstClear ||
  !secondClear
)
  throw new Error("JSON comparator elements not found");

let copyText = "";
const reset = () => {
  copyText = "";
  diff.hidden = true;
  secondWrapper.inert = false;
  lines.replaceChildren();
  status.textContent = "";
  delete status.dataset.error;
};

compare.addEventListener("click", () => {
  reset();
  const result = compareJson(first.value, second.value);
  status.dataset.error = String(!result.ok);
  if (!result.ok) {
    status.textContent = [
      result.errors.first && `JSON original inválido: ${result.errors.first}`,
      result.errors.second && `JSON nuevo inválido: ${result.errors.second}`,
    ]
      .filter(Boolean)
      .join("\n");
    return;
  }
  copyText = formatComparison(result.differences);
  status.textContent = result.differences.length
    ? `Se encontraron ${result.differences.length} diferencias.`
    : "Los documentos son equivalentes.";
  const changes = new Map(
    result.differences.map((difference) => [difference.path, difference]),
  );
  const original: unknown = JSON.parse(first.value);
  const updated: unknown = JSON.parse(second.value);
  const addLine = (text: string, type?: "added" | "removed", path?: string) => {
    const line = document.createElement("div");
    line.className = `diff-line${type ? ` ${type}` : ""}`;
    line.textContent = `${type === "added" ? "+ " : type === "removed" ? "− " : "  "}${text}${path ? `  // ${path}` : ""}`;
    lines.append(line);
  };
  const render = (
    before: unknown,
    after: unknown,
    path: string,
    depth: number,
    key = "",
  ) => {
    const indent = "  ".repeat(depth);
    const change = changes.get(path);
    if (change) {
      if (change.kind !== "Añadido")
        addLine(
          `${indent}${key}${JSON.stringify(change.before)}`,
          "removed",
          path,
        );
      if (change.kind !== "Eliminado")
        addLine(
          `${indent}${key}${JSON.stringify(change.after)}`,
          "added",
          path,
        );
      return;
    }
    if (after !== null && typeof after === "object") {
      const array = Array.isArray(after);
      addLine(`${indent}${key}${array ? "[" : "{"}`);
      if (array && Array.isArray(before)) {
        for (let i = 0; i < Math.max(before.length, after.length); i++)
          render(before[i], after[i], `${path}[${i}]`, depth + 1);
      } else if (
        !array &&
        before !== null &&
        typeof before === "object" &&
        !Array.isArray(before)
      ) {
        const a = before as Record<string, unknown>;
        const b = after as Record<string, unknown>;
        for (const name of new Set([...Object.keys(b), ...Object.keys(a)]))
          render(
            a[name],
            b[name],
            `${path}[${JSON.stringify(name)}]`,
            depth + 1,
            `${JSON.stringify(name)}: `,
          );
      }
      addLine(`${indent}${array ? "]" : "}"}`);
    } else addLine(`${indent}${key}${JSON.stringify(after)}`);
  };
  render(original, updated, "$", 0);
  secondWrapper.inert = true;
  diff.hidden = false;
});
for (const input of [first, second]) input.addEventListener("input", reset);
for (const [button, input] of [
  [firstClear, first],
  [secondClear, second],
] as const) {
  button.addEventListener("click", () => {
    input.value = "";
    reset();
    input.focus();
  });
}
resultClear.addEventListener("click", () => {
  second.value = "";
  reset();
  second.focus();
});
edit.addEventListener("click", () => {
  reset();
  second.focus();
});
copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(copyText);
    status.textContent = "Comparación copiada";
    delete status.dataset.error;
  } catch {
    status.textContent = "No se pudo copiar la comparación";
    status.dataset.error = "true";
  }
});
