import {
  contrastCompliance,
  contrastRatio,
} from "../../../utils/color-and-css/contrastChecker";
import { convertColor } from "../../../utils/color-and-css/colorConverter";

const text = document.querySelector<HTMLTextAreaElement>("#contrast-text")!;
const background = document.querySelector<HTMLTextAreaElement>(
  "#contrast-background",
)!;
const textPicker = document.querySelector<HTMLInputElement>(
  "#contrast-text-picker",
)!;
const backgroundPicker = document.querySelector<HTMLInputElement>(
  "#contrast-background-picker",
)!;
const status = document.querySelector<HTMLElement>("[data-contrast-status]")!;
const results = document.querySelector<HTMLElement>("[data-contrast-results]")!;
const preview = document.querySelector<HTMLElement>("[data-contrast-preview]")!;
const ratioOutput = document.querySelector<HTMLElement>(
  "[data-contrast-ratio]",
)!;
const levels = document.querySelector<HTMLElement>("[data-contrast-levels]")!;

function update() {
  let foreground: string;
  let backdrop: string;
  try {
    foreground = convertColor(text.value).hex;
    text.removeAttribute("aria-invalid");
  } catch {
    foreground = "";
    text.setAttribute("aria-invalid", "true");
  }
  try {
    backdrop = convertColor(background.value).hex;
    background.removeAttribute("aria-invalid");
  } catch {
    backdrop = "";
    background.setAttribute("aria-invalid", "true");
  }
  results.hidden = !foreground || !backdrop;
  if (!foreground || !backdrop) {
    status.textContent =
      "Ingresá dos colores opacos válidos en formato HEX, RGB o HSL.";
    status.dataset.error = "true";
    return;
  }
  textPicker.value = foreground;
  backgroundPicker.value = backdrop;
  const ratio = contrastRatio(foreground, backdrop);
  const compliance = contrastCompliance(ratio);
  preview.style.color = foreground;
  preview.style.backgroundColor = backdrop;
  ratioOutput.textContent = `${ratio.toFixed(2)}:1`;
  const items: [string, boolean][] = [
    ["Texto normal · AA", compliance.normalAA],
    ["Texto normal · AAA", compliance.normalAAA],
    ["Texto grande · AA", compliance.largeAA],
    ["Texto grande · AAA", compliance.largeAAA],
  ];
  levels.replaceChildren(
    ...items.map(([label, passes]) => {
      const p = document.createElement("p");
      p.textContent = `${label}: ${passes ? "Cumple" : "No cumple"}`;
      return p;
    }),
  );
  status.textContent = "";
  delete status.dataset.error;
}
text.value = "#000000";
background.value = "#ffffff";
for (const [field, picker] of [
  [text, textPicker],
  [background, backgroundPicker],
] as const) {
  field.addEventListener("input", update);
  picker.addEventListener("input", () => {
    field.value = picker.value;
    update();
  });
}
document
  .querySelector<HTMLButtonElement>("[data-contrast-swap]")!
  .addEventListener("click", () => {
    [text.value, background.value] = [background.value, text.value];
    update();
  });
for (const [selector, field] of [
  ["[data-contrast-text-clear]", text],
  ["[data-contrast-background-clear]", background],
] as const) {
  document
    .querySelector<HTMLButtonElement>(selector)!
    .addEventListener("click", () => {
      field.value = "";
      update();
      field.focus();
    });
}
update();
