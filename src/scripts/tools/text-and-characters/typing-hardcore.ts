import { hardcoreLessons } from "../../../utils/text-and-characters/hardcore";

const view = document.querySelector<HTMLElement>("[data-typing-view]")!;
const panel = view.querySelector<HTMLElement>("#hardcore")!;
const get = <T extends HTMLElement = HTMLElement>(selector: string) =>
  panel.querySelector<T>(selector)!;
const editor = get<HTMLTextAreaElement>("#hardcore-editor");
const select = get<HTMLSelectElement>("#hardcore-lesson");
const next = get<HTMLButtonElement>("#hardcore-next");
const check = get<HTMLButtonElement>("#hardcore-check");
const status = get("#hardcore-status");
let started: number | null = null;
let interval: number | undefined;
let finished = false;
let navigated = false;
let typed = 0;
let previousSelection = 0;
let navigationPending = false;
let selected = false;
let undone = false;
let copied = false;
let pasted = false;

hardcoreLessons.forEach((lesson, index) =>
  select.add(new Option(index + 1 + " · " + lesson.title, String(index))),
);

function updateStats() {
  const elapsed =
    started === null ? 0 : Math.floor((performance.now() - started) / 1000);
  get("#hardcore-time").textContent =
    Math.floor(elapsed / 60) + ":" + String(elapsed % 60).padStart(2, "0");
  get("#hardcore-rate").textContent =
    elapsed >= 1 ? Math.round((typed * 60) / elapsed) + " car/min" : "—";
  const before = editor.value.slice(0, editor.selectionStart).split("\n");
  get("#hardcore-cursor").textContent =
    before.length + ":" + (before.at(-1)!.length + 1);
}

function start() {
  if (started !== null || finished) return;
  started = performance.now();
  interval = window.setInterval(updateStats, 250);
}

function reset() {
  window.clearInterval(interval);
  started = null;
  finished = navigated = navigationPending = false;
  selected = undone = copied = pasted = false;
  typed = previousSelection = 0;
  const lesson = hardcoreLessons[Number(select.value)];
  get("#hardcore-title").textContent = lesson.title;
  get("#hardcore-steps").replaceChildren(
    ...lesson.steps.map((step) => {
      const item = document.createElement("li");
      item.textContent = step;
      return item;
    }),
  );
  get("#hardcore-goal").textContent = lesson.goal;
  editor.value = lesson.initial;
  editor.readOnly = false;
  editor.setSelectionRange(0, 0);
  next.hidden = true;
  check.disabled = false;
  status.textContent = "Empezá a editar para iniciar el cronómetro.";
  updateStats();
}

editor.addEventListener("keydown", (event) => {
  if (finished) return;
  navigationPending = [
    "ArrowLeft",
    "ArrowRight",
    "ArrowUp",
    "ArrowDown",
    "Home",
    "End",
    "PageUp",
    "PageDown",
  ].includes(event.key);
  previousSelection = editor.selectionStart;
  if (navigationPending) start();
});
editor.addEventListener("keyup", () => {
  if (editor.selectionStart !== editor.selectionEnd) selected = true;
  if (navigationPending && editor.selectionStart !== previousSelection)
    navigated = true;
  navigationPending = false;
  updateStats();
});
editor.addEventListener("input", (event) => {
  start();
  if (event instanceof InputEvent) {
    typed += event.data?.length ?? 0;
    if (event.inputType === "historyUndo") undone = true;
    if (event.inputType === "insertFromPaste") pasted = true;
  }
  status.textContent = "Editando documento.";
  updateStats();
});
editor.addEventListener("copy", () => {
  if (editor.selectionStart !== editor.selectionEnd) copied = true;
});
editor.addEventListener("click", updateStats);
check.addEventListener("click", () => {
  if (finished) return;
  const lesson = hardcoreLessons[Number(select.value)];
  if (editor.value !== lesson.goal) {
    status.textContent =
      "El documento todavía tiene diferencias con el resultado esperado.";
    return;
  }
  if (lesson.actions.includes("navigation") && !navigated) {
    status.textContent =
      "Mové el cursor con las flechas, Inicio o Fin para completar el desafío.";
    return;
  }
  if (lesson.actions.includes("selection") && !selected) {
    status.textContent =
      "Seleccioná texto con Shift y las flechas para completar el desafío.";
    return;
  }
  if (lesson.actions.includes("undo") && !undone) {
    status.textContent = "Usá Deshacer en el editor para completar el desafío.";
    return;
  }
  if (
    (lesson.actions.includes("copy") && !copied) ||
    (lesson.actions.includes("paste") && !pasted)
  ) {
    status.textContent =
      "Copiá la referencia seleccionada y pegala en Destino.";
    return;
  }
  finished = true;
  window.clearInterval(interval);
  updateStats();
  editor.readOnly = true;
  check.disabled = true;
  next.hidden = Number(select.value) === hardcoreLessons.length - 1;
  status.textContent = "¡Desafío completado!";
});
next.addEventListener("click", () => {
  select.value = String(
    Math.min(Number(select.value) + 1, hardcoreLessons.length - 1),
  );
  reset();
  editor.focus();
});
select.addEventListener("change", reset);
get("#hardcore-reset").addEventListener("click", () => {
  reset();
  editor.focus();
});
view.addEventListener("hardcore-open", reset);
window.addEventListener("hashchange", () => {
  if (view.hidden) reset();
});
reset();
