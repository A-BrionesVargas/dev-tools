import { encodeUrl, decodeUrl } from "../../../utils/url-and-web/urlEncoder";

const input = document.querySelector<HTMLTextAreaElement>("#url-input");
const output = document.querySelector<HTMLTextAreaElement>("#url-output");
const status = document.querySelector<HTMLElement>("[data-url-status]");
const encode = document.querySelector<HTMLButtonElement>("[data-url-encode]");
const decode = document.querySelector<HTMLButtonElement>("[data-url-decode]");
const clear = document.querySelector<HTMLButtonElement>("[data-url-clear]");
if (!input || !output || !status || !encode || !decode || !clear)
  throw new Error("URL encoder elements not found");
for (const [button, transform] of [
  [encode, encodeUrl],
  [decode, decodeUrl],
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
