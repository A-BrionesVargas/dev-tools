import { generateLoremIpsum } from "../../../utils/text-and-characters/loremIpsum";
const count = document.querySelector<HTMLInputElement>("#lorem-count");
const output = document.querySelector<HTMLTextAreaElement>("#lorem-output");
const status = document.querySelector<HTMLElement>("[data-lorem-status]");
const run = document.querySelector<HTMLButtonElement>("[data-lorem-run]");
if (!count || !output || !status || !run)
  throw new Error("Lorem Ipsum elements not found");
run.addEventListener("click", () => {
  try {
    output.value = generateLoremIpsum(count.valueAsNumber);
    status.textContent = "Texto generado";
    delete status.dataset.error;
  } catch {
    output.value = "";
    status.textContent = "Ingresá una cantidad entera entre 1 y 100.";
    status.dataset.error = "true";
  }
});
