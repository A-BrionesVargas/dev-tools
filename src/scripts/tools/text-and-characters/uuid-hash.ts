import {
  generateHash,
  generateUuid,
} from "../../../utils/text-and-characters/uuidHash";
const input = document.querySelector<HTMLTextAreaElement>("#uuid-input");
const output = document.querySelector<HTMLTextAreaElement>("#uuid-output");
const algorithm = document.querySelector<HTMLSelectElement>("#hash-algorithm");
const status = document.querySelector<HTMLElement>("[data-uuid-status]");
const uuid = document.querySelector<HTMLButtonElement>("[data-uuid-run]");
const hash = document.querySelector<HTMLButtonElement>("[data-hash-run]");
const clear = document.querySelector<HTMLButtonElement>("[data-uuid-clear]");
if (!input || !output || !algorithm || !status || !uuid || !hash || !clear)
  throw new Error("UUID and hash elements not found");
let revision = 0;
const reset = () => {
  revision++;
  output.value = "";
  status.textContent = "";
  delete status.dataset.error;
};
uuid.addEventListener("click", () => {
  reset();
  try {
    output.value = generateUuid();
    status.textContent = "UUID generado";
  } catch {
    status.textContent = "No se pudo generar el UUID.";
    status.dataset.error = "true";
  }
});
hash.addEventListener("click", async () => {
  reset();
  const current = revision;
  try {
    const result = await generateHash(
      input.value,
      algorithm.value as "SHA-256" | "SHA-384" | "SHA-512",
    );
    if (current !== revision) return;
    output.value = result;
    status.textContent = "Hash calculado";
  } catch {
    if (current !== revision) return;
    status.textContent = "No se pudo calcular el hash.";
    status.dataset.error = "true";
  }
});
input.addEventListener("input", reset);
algorithm.addEventListener("change", reset);
clear.addEventListener("click", () => {
  input.value = "";
  reset();
  input.focus();
});
