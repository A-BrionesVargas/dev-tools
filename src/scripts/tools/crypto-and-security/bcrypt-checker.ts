import { checkBcrypt } from "../../../utils/crypto-and-security/bcryptChecker";
const password = document.querySelector<HTMLInputElement>("#bcrypt-password");
const hash = document.querySelector<HTMLTextAreaElement>("#bcrypt-hash");
const status = document.querySelector<HTMLElement>("[data-bcrypt-status]");
const run = document.querySelector<HTMLButtonElement>("[data-bcrypt-run]");
const clear = document.querySelector<HTMLButtonElement>("[data-bcrypt-clear]");
if (!password || !hash || !status || !run || !clear)
  throw new Error("Bcrypt checker elements not found");
let revision = 0;
const reset = () => {
  revision++;
  status.textContent = "";
  delete status.dataset.error;
};
run.addEventListener("click", async () => {
  reset();
  const current = revision;
  run.disabled = true;
  status.textContent = "Verificando…";
  try {
    const matches = await checkBcrypt(password.value, hash.value.trim());
    if (current === revision)
      status.textContent = matches
        ? "La contraseña coincide con el hash."
        : "La contraseña no coincide con el hash.";
  } catch (error) {
    if (current === revision) {
      status.textContent =
        error instanceof Error
          ? error.message
          : "No se pudo verificar el hash.";
      status.dataset.error = "true";
    }
  } finally {
    run.disabled = false;
  }
});
password.addEventListener("input", reset);
hash.addEventListener("input", reset);
clear.addEventListener("click", () => {
  password.value = "";
  hash.value = "";
  reset();
  hash.focus();
});
