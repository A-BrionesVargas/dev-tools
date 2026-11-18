import { generateGradient } from "../../../utils/color-and-css/gradientGenerator";
const start = document.querySelector<HTMLInputElement>("#gradient-start");
const end = document.querySelector<HTMLInputElement>("#gradient-end");
const angle = document.querySelector<HTMLInputElement>("#gradient-angle");
const preview = document.querySelector<HTMLElement>("[data-gradient-preview]");
const output = document.querySelector<HTMLTextAreaElement>("#gradient-output");
const status = document.querySelector<HTMLElement>("[data-gradient-status]");
if (!start || !end || !angle || !preview || !output || !status)
  throw new Error("Gradient generator elements not found");
const update = () => {
  try {
    const gradient = generateGradient(
      start.value,
      end.value,
      angle.valueAsNumber,
    );
    preview.style.background = gradient;
    output.value = `background: ${gradient};`;
    status.textContent = "";
    delete status.dataset.error;
  } catch {
    preview.style.background = "";
    output.value = "";
    status.textContent = "Ingresá un ángulo entre 0 y 360.";
    status.dataset.error = "true";
  }
};
for (const element of [start, end, angle])
  element.addEventListener("input", update);
update();
