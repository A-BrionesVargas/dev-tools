import type { MatchResult } from "../../../utils/text-and-characters/regexTester";

const pattern = document.querySelector<HTMLInputElement>("#regex-pattern")!;
const text = document.querySelector<HTMLTextAreaElement>("#regex-text")!;
const flags = [
  ...document.querySelectorAll<HTMLInputElement>("[data-regex-flag]"),
];
const status = document.querySelector<HTMLElement>("[data-regex-status]")!;
const highlight = document.querySelector<HTMLElement>(
  "[data-regex-highlight]",
)!;
const results = document.querySelector<HTMLElement>("[data-regex-results]")!;
const run = document.querySelector<HTMLButtonElement>("[data-regex-run]")!;
const clear = document.querySelector<HTMLButtonElement>("[data-regex-clear]")!;
const copy = document.querySelector<HTMLButtonElement>("[data-regex-copy]")!;
let worker: Worker | undefined;
let timer: ReturnType<typeof setTimeout> | undefined;
function stop() {
  worker?.terminate();
  worker = undefined;
  clearTimeout(timer);
}
function reset() {
  stop();
  highlight.replaceChildren();
  results.textContent = "";
  copy.disabled = true;
}
function message(value: string, error = false) {
  status.textContent = value;
  status.dataset.error = String(error);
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
function invalidate() {
  reset();
  message(
    "Las entradas cambiaron. Probá la expresión para actualizar el resultado.",
  );
}
pattern.addEventListener("input", invalidate);
text.addEventListener("input", invalidate);
flags.forEach((flag) => flag.addEventListener("change", invalidate));
clear.addEventListener("click", () => {
  reset();
  pattern.value = "";
  text.value = "";
  flags.forEach((flag) => {
    flag.checked = flag.value === "g";
  });
  message("Ingresá una expresión y texto para comenzar.");
  pattern.focus();
});
run.addEventListener("click", () => {
  reset();
  if (pattern.value.length > 10000 || text.value.length > 100000) {
    message(
      "La expresión admite hasta 10 000 unidades UTF-16 y el texto hasta 100 000.",
      true,
    );
    return;
  }
  message("Buscando coincidencias…");
  const input = text.value;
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
    if (!matches.length) {
      highlight.textContent = input;
      message("No se encontraron coincidencias.");
      return;
    }
    let cursor = 0;
    for (const match of matches) {
      highlight.append(
        document.createTextNode(input.slice(cursor, match.start)),
      );
      const mark = document.createElement("mark");
      mark.textContent = match.value || "│";
      highlight.append(mark);
      cursor = match.end;
    }
    highlight.append(document.createTextNode(input.slice(cursor)));
    results.textContent = JSON.stringify(
      matches,
      (_key, value) => (value === undefined ? null : value),
      2,
    );
    copy.disabled = false;
    message(
      `${matches.length} coincidencia${matches.length === 1 ? "" : "s"}.${limited ? " Se alcanzó el límite de 1000 resultados." : ""}`,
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
});
copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(results.textContent ?? "");
    message("Resultado copiado.");
  } catch {
    message(
      "No se pudo copiar el resultado. Seleccionalo y copialo manualmente.",
      true,
    );
  }
});
