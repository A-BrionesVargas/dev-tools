import {
  regexFromSelection,
  type MatchResult,
} from "../../../utils/text-and-characters/regexTester";

const pattern = document.querySelector<HTMLInputElement>("#regex-pattern")!;
const text = document.querySelector<HTMLTextAreaElement>("#regex-text")!;
const flags = [
  ...document.querySelectorAll<HTMLInputElement>("[data-regex-flag]"),
];
const status = document.querySelector<HTMLElement>("[data-regex-status]")!;
const highlight = document.querySelector<HTMLElement>(
  "[data-regex-highlight]",
)!;
const clear = document.querySelector<HTMLButtonElement>("[data-regex-clear]")!;
const exact = document.querySelector<HTMLButtonElement>("[data-regex-exact]")!;
const similar = document.querySelector<HTMLButtonElement>(
  "[data-regex-similar]",
)!;
function updateSelection() {
  const selected = text.selectionEnd > text.selectionStart;
  exact.disabled = !selected;
  similar.disabled = !selected;
}
function generate(mode: "exact" | "similar") {
  const selection = text.value.slice(text.selectionStart, text.selectionEnd);
  if (!selection) {
    updateSelection();
    return;
  }
  if (selection.length > 10000) {
    message("Seleccioná hasta 10 000 unidades UTF-16.", true);
    return;
  }
  const generated = regexFromSelection(selection, mode);
  if (generated.length > 10000) {
    message(
      "La expresión generada supera el límite de 10 000 unidades UTF-16. Seleccioná menos texto.",
      true,
    );
    return;
  }
  pattern.value = generated;
  update();
}
exact.addEventListener("click", () => generate("exact"));
similar.addEventListener("click", () => generate("similar"));
text.addEventListener("select", updateSelection);
let worker: Worker | undefined;
let timer: ReturnType<typeof setTimeout> | undefined;
let debounce: ReturnType<typeof setTimeout> | undefined;
function stop() {
  worker?.terminate();
  worker = undefined;
  clearTimeout(timer);
  clearTimeout(debounce);
}
function message(value: string, error = false) {
  status.textContent = value;
  status.dataset.error = String(error);
}
function scrollHighlight() {
  highlight.scrollTop = text.scrollTop;
  highlight.scrollLeft = text.scrollLeft;
}
function render(input: string, matches: MatchResult[] = []) {
  highlight.replaceChildren();
  let cursor = 0;
  for (const match of matches) {
    if (match.start === match.end) continue;
    highlight.append(document.createTextNode(input.slice(cursor, match.start)));
    const mark = document.createElement("mark");
    mark.textContent = match.value;
    highlight.append(mark);
    cursor = match.end;
  }
  highlight.append(document.createTextNode(input.slice(cursor) + "\n"));
  scrollHighlight();
}
for (const flag of flags) {
  try {
    new RegExp("", flag.value);
  } catch {
    flag.disabled = true;
    flag.parentElement?.setAttribute(
      "title",
      "No compatible con este navegador",
    );
  }
}
function update() {
  stop();
  const input = text.value;
  render(input);
  if (!pattern.value) {
    message("Ingresá una expresión para comenzar.");
    return;
  }
  if (pattern.value.length > 10000 || input.length > 100000) {
    message(
      "La expresión admite hasta 10 000 unidades UTF-16 y el texto hasta 100 000.",
      true,
    );
    return;
  }
  message("Buscando coincidencias…");
  debounce = setTimeout(() => {
    try {
      worker = new Worker(new URL("./regex-worker.ts", import.meta.url), {
        type: "module",
      });
    } catch {
      message("No se pudo iniciar el procesador de expresiones.", true);
      return;
    }
    timer = setTimeout(() => {
      stop();
      message(
        "La búsqueda tardó demasiado y se detuvo. Probá una expresión o texto más simple.",
        true,
      );
    }, 1000);
    worker.onerror = () => {
      stop();
      message("No se pudo procesar la expresión.", true);
    };
    worker.onmessage = (
      event: MessageEvent<{
        error?: string;
        result?: { matches: MatchResult[]; limited: boolean };
      }>,
    ) => {
      stop();
      if (event.data.error || !event.data.result) {
        message(
          `Expresión o banderas inválidas: ${event.data.error ?? "error desconocido"}`,
          true,
        );
        return;
      }
      const { matches, limited } = event.data.result;
      render(input, matches);
      if (!matches.length) {
        message("No se encontraron coincidencias.");
        return;
      }
      const empty = matches.some((match) => match.start === match.end);
      message(
        `${matches.length} coincidencia${matches.length === 1 ? "" : "s"}.${limited ? " Se alcanzó el límite de 1000 resultados." : ""}${empty ? " Las coincidencias vacías no se resaltan." : ""}`,
      );
    };
    worker.postMessage({
      pattern: pattern.value,
      flags: flags
        .filter((flag) => flag.checked && !flag.disabled)
        .map((flag) => flag.value)
        .join(""),
      text: input,
    });
  }, 200);
}
pattern.addEventListener("input", update);
text.addEventListener("input", () => {
  updateSelection();
  update();
});
text.addEventListener("scroll", scrollHighlight);
flags.forEach((flag) => flag.addEventListener("change", update));
clear.addEventListener("click", () => {
  text.value = "";
  updateSelection();
  update();
  text.focus();
});
