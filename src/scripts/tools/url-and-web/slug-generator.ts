import { generateSlug } from "../../../utils/url-and-web/slugGenerator";
const input = document.querySelector<HTMLTextAreaElement>("#slug-input");
const output = document.querySelector<HTMLTextAreaElement>("#slug-output");
const status = document.querySelector<HTMLElement>("[data-slug-status]");
const run = document.querySelector<HTMLButtonElement>("[data-slug-run]");
const clear = document.querySelector<HTMLButtonElement>("[data-slug-clear]");
if (!input || !output || !status || !run || !clear)
  throw new Error("Slug generator elements not found");
run.addEventListener("click", () => {
  output.value = generateSlug(input.value);
  status.textContent = "Slug generado";
});
input.addEventListener("input", () => {
  output.value = "";
  status.textContent = "";
});

clear.addEventListener("click", () => {
  input.value = "";
  output.value = "";
  status.textContent = "";
  delete status.dataset.error;
  input.focus();
});
