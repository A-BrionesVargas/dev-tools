import { encodeBase64, decodeBase64 } from "../../../utils/url-and-web/base64";

const input = document.querySelector<HTMLTextAreaElement>("#base64-input");
const output = document.querySelector<HTMLTextAreaElement>("#base64-output");
const status = document.querySelector<HTMLElement>("[data-base64-status]");
const encode = document.querySelector<HTMLButtonElement>(
  "[data-base64-encode]",
);
const decode = document.querySelector<HTMLButtonElement>(
  "[data-base64-decode]",
);
const clear = document.querySelector<HTMLButtonElement>("[data-base64-clear]");
if (!input || !output || !status || !encode || !decode || !clear)
  throw new Error("Base64 encoder elements not found");
for (const [button, transform] of [
  [encode, encodeBase64],
  [decode, decodeBase64],
] as const) {
  button.addEventListener("click", () => {
    try {
      output.value = transform(input.value);
      status.textContent = "Conversión completada";
      delete status.dataset.error;
    } catch {
      output.value = "";
      status.textContent =
        "La entrada contiene caracteres o secuencias inválidas";
      status.dataset.error = "true";
    }
  });
}
input.addEventListener("input", () => {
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
