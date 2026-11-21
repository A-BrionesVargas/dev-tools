import {
  compareText,
  formatTextDiff,
} from "../../../utils/text-and-characters/textComparator";

const first = document.querySelector<HTMLTextAreaElement>(
  "#text-compare-first",
);
const second = document.querySelector<HTMLTextAreaElement>(
  "#text-compare-second",
);
const action = document.querySelector<HTMLButtonElement>(
  "[data-text-compare-action]",
);
const copy = document.querySelector<HTMLButtonElement>(
  "[data-text-compare-copy]",
);
const status = document.querySelector<HTMLElement>(
  "[data-text-compare-status]",
);
const result = document.querySelector<HTMLElement>(
  "[data-text-compare-result]",
);
const linesContainer = document.querySelector<HTMLElement>(
  "[data-text-compare-lines]",
);
const edit = document.querySelector<HTMLButtonElement>(
  "[data-text-compare-edit]",
);
const resultClear = document.querySelector<HTMLButtonElement>(
  "[data-text-compare-result-clear]",
);
const secondWrapper = second?.closest<HTMLElement>(".textarea-wrapper");
const firstClear = document.querySelector<HTMLButtonElement>(
  "[data-text-compare-first-clear]",
);
const secondClear = document.querySelector<HTMLButtonElement>(
  "[data-text-compare-second-clear]",
);
if (
  !first ||
  !second ||
  !action ||
  !copy ||
  !status ||
  !result ||
  !linesContainer ||
  !edit ||
  !resultClear ||
  !secondWrapper ||
  !firstClear ||
  !secondClear
)
  throw new Error("Text comparator elements not found");
let output = "";
const reset = () => {
  output = "";
  linesContainer.replaceChildren();
  result.hidden = true;
  secondWrapper.inert = false;
  status.textContent = "";
  delete status.dataset.error;
};
action.addEventListener("click", () => {
  reset();
  try {
    const lines = compareText(first.value, second.value);
    output = formatTextDiff(lines);
    const differences = lines.filter(
      (line) => line.kind !== "unchanged",
    ).length;
    status.textContent = differences
      ? `Se encontraron ${differences} diferencias.`
      : "Los documentos son equivalentes.";
    if (lines.length) {
      const fragment = document.createDocumentFragment();
      for (const line of lines) {
        const element = document.createElement("div");
        element.className = `diff-line ${line.kind}`;
        element.textContent = formatTextDiff([line]);
        fragment.append(element);
      }
      linesContainer.append(fragment);
      secondWrapper.inert = true;
      result.hidden = false;
    }
  } catch (error) {
    status.dataset.error = "true";
    status.textContent =
      error instanceof Error
        ? error.message
        : "No se pudieron comparar los textos.";
  }
});
for (const input of [first, second]) input.addEventListener("input", reset);
for (const [button, input] of [
  [firstClear, first],
  [secondClear, second],
] as const)
  button.addEventListener("click", () => {
    input.value = "";
    reset();
    input.focus();
  });
edit.addEventListener("click", () => {
  reset();
  second.focus();
});
resultClear.addEventListener("click", () => {
  second.value = "";
  reset();
  second.focus();
});
copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(output);
    status.textContent = "Comparación copiada.";
    delete status.dataset.error;
  } catch {
    status.textContent = "No se pudo copiar la comparación.";
    status.dataset.error = "true";
  }
});
