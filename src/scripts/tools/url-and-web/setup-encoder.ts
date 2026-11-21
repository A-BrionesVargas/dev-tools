export function setupEncoder(
  input: HTMLTextAreaElement,
  output: HTMLTextAreaElement,
  status: HTMLElement,
  encode: HTMLButtonElement,
  decode: HTMLButtonElement,
  clear: HTMLButtonElement,
  encodeValue: (value: string) => string,
  decodeValue: (value: string) => string,
): void {
  for (const [button, transform] of [
    [encode, encodeValue],
    [decode, decodeValue],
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

  const reset = () => {
    output.value = "";
    status.textContent = "";
    delete status.dataset.error;
  };
  input.addEventListener("input", reset);
  clear.addEventListener("click", () => {
    input.value = "";
    reset();
    input.focus();
  });
}
