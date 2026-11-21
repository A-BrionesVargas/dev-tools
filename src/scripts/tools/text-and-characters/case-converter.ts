import {
  convertCase,
  type TextCase,
} from "../../../utils/text-and-characters/caseConverter";
const input = document.querySelector<HTMLTextAreaElement>("#case-input");
const output = document.querySelector<HTMLTextAreaElement>("#case-output");
const status = document.querySelector<HTMLElement>("[data-case-status]");
const clear = document.querySelector<HTMLButtonElement>("[data-case-clear]");
if (!input || !output || !status || !clear)
  throw new Error("Case converter elements not found");
document.querySelectorAll<HTMLButtonElement>("[data-case]").forEach((button) =>
  button.addEventListener("click", () => {
    output.value = convertCase(input.value, button.dataset.case as TextCase);
    status.textContent = "Texto convertido";
  }),
);
input.addEventListener("input", () => {
  output.value = "";
  status.textContent = "";
});
clear.addEventListener("click", () => {
  input.value = "";
  output.value = "";
  status.textContent = "";
  input.focus();
});
