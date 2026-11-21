import { decodeJwt } from "../../../utils/crypto-and-security/jwtDebugger";
const input = document.querySelector<HTMLTextAreaElement>("#jwt-input");
const output = document.querySelector<HTMLTextAreaElement>("#jwt-output");
const status = document.querySelector<HTMLElement>("[data-jwt-status]");
const run = document.querySelector<HTMLButtonElement>("[data-jwt-run]");
const clear = document.querySelector<HTMLButtonElement>("[data-jwt-clear]");
if (!input || !output || !status || !run || !clear)
  throw new Error("JWT debugger elements not found");
const reset = () => {
  output.value = "";
  status.textContent = "";
  delete status.dataset.error;
};
run.addEventListener("click", () => {
  reset();
  try {
    const result = decodeJwt(input.value);
    output.value = JSON.stringify(
      {
        encabezado: result.header,
        contenido: result.payload,
        firma: result.signature,
      },
      null,
      2,
    );
    status.textContent = "Token decodificado; firma sin verificar.";
  } catch (error) {
    status.textContent =
      error instanceof Error
        ? error.message
        : "No se pudo decodificar el token.";
    status.dataset.error = "true";
  }
});
input.addEventListener("input", reset);
clear.addEventListener("click", () => {
  input.value = "";
  reset();
  input.focus();
});
