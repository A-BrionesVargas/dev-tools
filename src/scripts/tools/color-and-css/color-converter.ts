import { convertColor } from "../../../utils/color-and-css/colorConverter";
const input = document.querySelector<HTMLTextAreaElement>("#color-input");
const output = document.querySelector<HTMLTextAreaElement>("#color-output");
const preview = document.querySelector<HTMLElement>("[data-color-preview]");
const previewContainer = document.querySelector<HTMLElement>(
  "[data-color-preview-container]",
);
const status = document.querySelector<HTMLElement>("[data-color-status]");
const run = document.querySelector<HTMLButtonElement>("[data-color-run]");
const clear = document.querySelector<HTMLButtonElement>("[data-color-clear]");
if (
  !input ||
  !output ||
  !preview ||
  !previewContainer ||
  !status ||
  !run ||
  !clear
)
  throw new Error("Color converter elements not found");
const reset = () => {
  output.value = "";
  previewContainer.dataset.visible = "false";
  previewContainer.setAttribute("aria-hidden", "true");
  status.textContent = "";
  delete status.dataset.error;
};
run.addEventListener("click", () => {
  reset();
  try {
    const result = convertColor(input.value);
    output.value = `HEX: ${result.hex}\nRGB: ${result.rgb}\nHSL: ${result.hsl}`;
    preview.style.background = result.hex;
    previewContainer.dataset.visible = "true";
    previewContainer.setAttribute("aria-hidden", "false");
    status.textContent = "Color convertido";
  } catch {
    status.textContent = "Ingresá un color HEX, RGB o HSL válido.";
    status.dataset.error = "true";
  }
});
input.addEventListener("input", reset);
clear.addEventListener("click", () => {
  input.value = "";
  reset();
  input.focus();
});
