export interface PasswordOptions {
  length: number;
  lowercase: boolean;
  uppercase: boolean;
  numbers: boolean;
  symbols: boolean;
}
const sets = {
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  numbers: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{}?",
};
function randomIndex(max: number): number {
  const limit = Math.floor(0x100000000 / max) * max;
  const value = new Uint32Array(1);
  do {
    crypto.getRandomValues(value);
  } while (value[0] >= limit);
  return value[0] % max;
}
export function generatePassword(options: PasswordOptions): string {
  if (
    !Number.isInteger(options.length) ||
    options.length < 1 ||
    options.length > 256
  )
    throw new RangeError("La longitud debe estar entre 1 y 256.");
  const selected = (Object.keys(sets) as (keyof typeof sets)[])
    .filter((key) => options[key])
    .map((key) => sets[key]);
  if (!selected.length || options.length < selected.length)
    throw new RangeError(
      "Seleccioná al menos un grupo y una longitud suficiente.",
    );
  const all = selected.join("");
  const result = selected.map((set) => set[randomIndex(set.length)]);
  while (result.length < options.length)
    result.push(all[randomIndex(all.length)]);
  for (let i = result.length - 1; i > 0; i--) {
    const j = randomIndex(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result.join("");
}
