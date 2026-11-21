import {
  generatePassword,
  type PasswordOptions,
} from "../../../utils/crypto-and-security/passwordGenerator";
const length = document.querySelector<HTMLInputElement>("#password-length");
const output = document.querySelector<HTMLTextAreaElement>("#password-output");
const status = document.querySelector<HTMLElement>("[data-password-status]");
const run = document.querySelector<HTMLButtonElement>("[data-password-run]");
const clear = document.querySelector<HTMLButtonElement>(
  "[data-password-clear]",
);
const sets = document.querySelectorAll<HTMLInputElement>("[data-password-set]");
if (!length || !output || !status || !run || !clear || sets.length !== 4)
  throw new Error("Password generator elements not found");
run.addEventListener("click", () => {
  try {
    const options: PasswordOptions = {
      length: length.valueAsNumber,
      lowercase: false,
      uppercase: false,
      numbers: false,
      symbols: false,
    };
    sets.forEach((set) => {
      const key = set.dataset.passwordSet as keyof Omit<
        PasswordOptions,
        "length"
      >;
      options[key] = set.checked;
    });
    output.value = generatePassword(options);
    status.textContent = "Contraseña generada";
    delete status.dataset.error;
  } catch {
    output.value = "";
    status.textContent =
      "Seleccioná al menos un grupo y una longitud válida entre 1 y 256.";
    status.dataset.error = "true";
  }
});

clear.addEventListener("click", () => {
  output.value = "";
  status.textContent = "";
  delete status.dataset.error;
  output.focus();
});
