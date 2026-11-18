import { countText } from "../../../utils/text-and-characters/textCounter";
const input = document.querySelector<HTMLTextAreaElement>("#counter-input");
const status = document.querySelector<HTMLElement>("[data-counter-status]");
const clear = document.querySelector<HTMLButtonElement>("[data-counter-clear]");
if (!input || !status || !clear)
  throw new Error("Text counter elements not found");
const update = () => {
  const count = countText(input.value);
  status.textContent = `Caracteres: ${count.characters} · Sin espacios: ${count.charactersWithoutSpaces} · Palabras: ${count.words} · Líneas: ${count.lines}`;
};
input.addEventListener("input", update);
clear.addEventListener("click", () => {
  input.value = "";
  update();
  input.focus();
});
