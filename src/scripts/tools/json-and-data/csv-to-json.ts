import { csvToJson } from "../../../utils/json-and-data/csvToJson";

const input = document.querySelector<HTMLTextAreaElement>("#csv-input");
const output = document.querySelector<HTMLTextAreaElement>("#csv-output");
const delimiter = document.querySelector<HTMLSelectElement>("#csv-delimiter");
const status = document.querySelector<HTMLElement>("[data-csv-status]");
const clear = document.querySelector<HTMLButtonElement>("[data-csv-clear]");
const convert = document.querySelector<HTMLButtonElement>("[data-csv-convert]");

if (!input || !output || !delimiter || !status || !clear || !convert)
  throw new Error("CSV to JSON elements not found");
convert.addEventListener("click", () => {
  const result = csvToJson(
    input.value,
    delimiter.value === "tab" ? "\t" : delimiter.value,
  );
  output.value = result.ok ? result.value : "";
  status.dataset.error = String(!result.ok);
  status.textContent = result.ok
    ? "CSV convertido a JSON"
    : `CSV inválido: ${result.error}`;
});

for (const element of [input, delimiter])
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
