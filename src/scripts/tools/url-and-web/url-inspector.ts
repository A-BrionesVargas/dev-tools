import { inspectUrl } from "../../../utils/url-and-web/urlInspector";
const input = document.querySelector<HTMLTextAreaElement>("#inspector-input");
const output = document.querySelector<HTMLTextAreaElement>("#inspector-output");
const status = document.querySelector<HTMLElement>("[data-inspector-status]");
const run = document.querySelector<HTMLButtonElement>("[data-inspector-run]");
if (!input || !output || !status || !run)
  throw new Error("URL inspector elements not found");
run.addEventListener("click", () => {
  try {
    output.value = JSON.stringify(inspectUrl(input.value), null, 2);
    status.textContent = "URL analizada";
    delete status.dataset.error;
  } catch {
    output.value = "";
    status.textContent = "Ingresá una URL absoluta válida";
    status.dataset.error = "true";
  }
});
input.addEventListener("input", () => {
  output.value = "";
  status.textContent = "";
  delete status.dataset.error;
});
