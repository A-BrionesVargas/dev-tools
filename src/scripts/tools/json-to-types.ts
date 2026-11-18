import { jsonToTypes, type Language } from "../../utils/jsonToTypes";

const input = document.querySelector<HTMLTextAreaElement>("#types-input");
const output = document.querySelector<HTMLTextAreaElement>("#types-output");
const language = document.querySelector<HTMLSelectElement>("#types-language");
const status = document.querySelector<HTMLElement>("[data-types-status]");
const clear = document.querySelector<HTMLButtonElement>("[data-types-clear]");
const convert = document.querySelector<HTMLButtonElement>(
  "[data-types-convert]",
);
const copy = document.querySelector<HTMLButtonElement>("[data-types-copy]");
if (!input || !output || !language || !status || !clear || !convert || !copy)
  throw new Error("JSON to types elements not found");

convert.addEventListener("click", () => {
  const result = jsonToTypes(input.value, language.value as Language);
  status.dataset.error = String(!result.ok);
  output.value = result.ok ? result.value : "";
  status.textContent = result.ok
    ? "Tipos generados"
    : `JSON inválido: ${result.error}`;
});
for (const element of [input, language])
  element.addEventListener("input", () => {
    output.value = "";
    status.textContent = "";
    delete status.dataset.error;
  });
clear.addEventListener("click", () => {
  input.value = "";
  output.value = "";
  status.textContent = "";
  delete status.dataset.error;
  input.focus();
});
copy.addEventListener("click", async () => {
  if (!output.value) return;
  try {
    await navigator.clipboard.writeText(output.value);
    status.textContent = "Resultado copiado";
    delete status.dataset.error;
  } catch {
    status.textContent = "No se pudo copiar el resultado";
    status.dataset.error = "true";
  }
});
