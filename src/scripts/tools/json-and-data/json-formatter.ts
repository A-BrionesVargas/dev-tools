import { formatJson } from "../../../utils/json-and-data/jsonFormatter";

const input = document.querySelector<HTMLTextAreaElement>("#json-input");
const output = document.querySelector<HTMLTextAreaElement>("#json-output");
const status = document.querySelector<HTMLElement>("[data-json-status]");
const clear = document.querySelector<HTMLButtonElement>("[data-json-clear]");
const actions =
  document.querySelectorAll<HTMLButtonElement>("[data-json-action]");

if (!input || !output || !status || !clear) {
  throw new Error("JSON formatter elements not found");
}

actions.forEach((button) => {
  button.addEventListener("click", () => {
    const result = formatJson(
      input.value,
      button.dataset.jsonAction === "minify" ? 0 : 2,
    );
    status.dataset.error = String(!result.ok);
    if (result.ok) {
      output.value = result.value;
      status.textContent = "JSON válido";
    } else {
      output.value = "";
      status.textContent = `JSON inválido: ${result.error}`;
    }
  });
});

clear.addEventListener("click", () => {
  input.value = "";
  output.value = "";
  status.textContent = "";
  delete status.dataset.error;
  input.focus();
});
