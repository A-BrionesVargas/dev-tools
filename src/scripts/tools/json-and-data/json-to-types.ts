import {
  jsonToTypes,
  type Language,
} from "../../../utils/json-and-data/jsonToTypes";

const input = document.querySelector<HTMLTextAreaElement>("#types-input");
const output = document.querySelector<HTMLTextAreaElement>("#types-output");
const language = document.querySelector<HTMLSelectElement>("#types-language");
const status = document.querySelector<HTMLElement>("[data-types-status]");
const clear = document.querySelector<HTMLButtonElement>("[data-types-clear]");
const convert = document.querySelector<HTMLButtonElement>(
  "[data-types-convert]",
);

if (!input || !output || !language || !status || !clear || !convert)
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
