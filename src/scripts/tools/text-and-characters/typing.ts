import {
  capFor,
  layouts,
  lessons,
  readMagicKey,
  readKey,
  sequence,
} from "../../../utils/text-and-characters/typing";
import "./typing-hardcore";
import { renderBoard } from "./typing-board";
import {
  randomLessons,
  randomTargets,
  type RandomTarget,
} from "../../../utils/text-and-characters/random-practice";

const view = document.querySelector<HTMLElement>("[data-typing-view]")!;
const get = <T extends HTMLElement = HTMLElement>(selector: string) =>
  view.querySelector<T>(selector)!;
const layers = view.querySelectorAll<HTMLButtonElement>(".layers button");
const lesson = get<HTMLSelectElement>("#lesson");
const mode = get<HTMLSelectElement>("#mode");
const prompt = get("#prompt");
const hint = get("#hint");
const caps = get("#caps");
const practice = get("#practice");
const progress = get<HTMLProgressElement>("progress");
const notes = [
  "Usá la distribución inglesa (EE. UU.) para que los signos coincidan. ␣ indica espacio.",
  "Activá Keypad en tu Go60 y encendé Bloq Num para los dígitos. Las dos teclas Num 0 son válidas.",
  "Usá Symbol con el pulgar izquierdo. Las flechas repetidas producen la misma señal.",
  "Simulación de Magic. Elegí las teclas en pantalla sin activar los controles físicos del teclado.",
  "Simulación de Factory. Localizá las posiciones numeradas en pantalla. Este ejercicio no diagnostica los interruptores.",
];
let layer = 0;
let boardLayer = 0;
let mixedTargets: RandomTarget[] = [];
let targets: string[] = [];
let correct = 0,
  errors = 0,
  duration = 0;
let started: number | null = null;
let done = false;
let timer: number;
let flash: number;
let buttons: HTMLElement[] = [];

function drawBoard() {
  buttons = renderBoard(boardLayer, caps, attempt);
}
function stats(elapsed: number) {
  get("#count").textContent = duration
    ? correct + (correct === 1 ? " acierto" : " aciertos")
    : correct + " / " + targets.length;
  get("#accuracy").textContent =
    correct + errors
      ? Math.round((100 * correct) / (correct + errors)) + " %"
      : "—";
  get("#rate").textContent =
    elapsed >= 1 ? String(Math.round((correct * 60) / elapsed)) : "—";
  const seconds = duration
    ? Math.ceil(duration - elapsed)
    : Math.floor(elapsed);
  get("#time").textContent =
    Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
  progress.max = duration || targets.length;
  progress.value = duration ? elapsed : correct;
}

function tick() {
  const elapsed = started === null ? 0 : (performance.now() - started) / 1000;
  stats(duration ? Math.min(duration, elapsed) : elapsed);
  if (duration ? elapsed >= duration : correct === targets.length) {
    done = true;
    window.clearInterval(timer);
    prompt.textContent = "¡Prueba completa!";
    hint.textContent =
      correct +
      (correct === 1 ? " acierto · " : " aciertos · ") +
      errors +
      (errors === 1 ? " error. " : " errores. ") +
      "Reiniciá para practicar otra secuencia.";
    buttons.forEach((el) => el.classList.remove("target"));
  }
}

function guide() {
  const next = targets[correct];
  const start = Math.max(0, correct - 1);
  const size =
    layer === 6 ? 1 : boardLayer >= 3 ? 3 : boardLayer !== 0 ? 5 : 12;
  prompt.replaceChildren(
    ...targets.slice(start, start + size).map((key, i) => {
      const span = document.createElement("span");
      span.textContent = key === " " ? "␣" : key;
      span.className =
        i + start < correct ? "past" : i + start === correct ? "current" : "";
      return span;
    }),
  );
  const cap = capFor(next, boardLayer);
  buttons.forEach((el, i) => {
    const key = layouts[boardLayer][i];
    el.classList.toggle(
      "target",
      key === cap || (key === "Shift" && next !== cap && next !== " "),
    );
  });
  hint.textContent =
    boardLayer >= 3
      ? "Seleccioná la tecla indicada en el teclado virtual."
      : started === null
        ? "Empezá a escribir para iniciar la prueba."
        : next === " "
          ? "Presioná Espacio."
          : next !== cap
            ? "Mantené Shift y presioná " + cap.toUpperCase() + "."
            : "Seguí la secuencia resaltada.";
}

function reset() {
  window.clearInterval(timer);
  window.clearTimeout(flash);
  started = null;
  done = false;
  correct = errors = 0;
  duration = Number(mode.value);
  if (layer === 6) {
    mixedTargets = randomTargets(lesson.selectedIndex, 32);
    targets = mixedTargets.map((target) => target.key);
    boardLayer = mixedTargets[0].layer;
  } else {
    boardLayer = layer;
    const pool = lessons[layer][lesson.selectedIndex][1];
    targets = sequence(
      pool,
      layer === 4 ? pool.length : Math.max(24, pool.length),
    );
  }
  drawBoard();
  guide();
  tick();
}

function attempt(key: string) {
  if (done) return;
  if (started === null) {
    started = performance.now();
    timer = window.setInterval(tick, 100);
  }
  tick();
  if (done) return;
  const hit = key === targets[correct];
  const cap = capFor(key, boardLayer);
  window.clearTimeout(flash);
  buttons.forEach((el, i) => {
    el.classList.remove("hit", "error");
    if (layouts[boardLayer][i] === cap) el.classList.add(hit ? "hit" : "error");
  });
  flash = window.setTimeout(
    () => buttons.forEach((el) => el.classList.remove("hit", "error")),
    180,
  );
  if (hit) {
    correct++;
    if (duration && targets.length - correct < 12) {
      if (layer === 6) {
        const extra = randomTargets(lesson.selectedIndex, 32);
        mixedTargets.push(...extra);
        targets.push(...extra.map((target) => target.key));
      } else {
        targets.push(...sequence(lessons[layer][lesson.selectedIndex][1], 32));
      }
    }
    if (
      layer === 6 &&
      correct < targets.length &&
      boardLayer !== mixedTargets[correct].layer
    ) {
      boardLayer = mixedTargets[correct].layer;
      drawBoard();
    }
    if (correct < targets.length) guide();
  } else {
    errors++;
    prompt.querySelector(".current")?.classList.add("miss");
    hint.textContent =
      "Recibido " + (key === " " ? "␣" : key) + ". Intentá de nuevo.";
  }
  tick();
}

function selectLayer(index: number) {
  layer = index;
  layers.forEach((el, i) =>
    el.setAttribute("aria-pressed", String(i === layer)),
  );
  get("#standard-practice").hidden = index === 5;
  get("#hardcore").hidden = index !== 5;
  if (index === 5) {
    window.clearInterval(timer);
    window.clearTimeout(flash);
    view.dispatchEvent(new Event("hardcore-open"));
    return;
  }
  if (index === 6) {
    lesson.replaceChildren(
      ...randomLessons.map((entry, i) => new Option(entry.title, String(i))),
    );
    get("#layer-note").textContent =
      "Elegí una categoría o todas las capas. Magic permite seleccionar controles en pantalla.";
    reset();
    return;
  }
  lesson.replaceChildren(
    ...lessons[layer].map(
      ([name], i) => new Option(i + 1 + " · " + name, String(i)),
    ),
  );
  get("#layer-note").textContent = notes[layer];
  reset();
}
layers.forEach((el, i) => el.addEventListener("click", () => selectLayer(i)));
for (const control of [lesson, mode])
  control.addEventListener("change", () => {
    reset();
    practice.focus({ preventScroll: true });
  });
get("#restart").addEventListener("click", () => {
  reset();
  practice.focus({ preventScroll: true });
});
window.addEventListener("keydown", (event) => {
  if (
    view.hidden ||
    done ||
    event.defaultPrevented ||
    event.ctrlKey ||
    event.metaKey ||
    event.altKey ||
    event.isComposing
  )
    return;
  if (boardLayer === 3 && layer !== 5) {
    const mediaKey = readMagicKey(event.key, event.code);
    if (mediaKey) {
      event.preventDefault();
      if (!event.repeat) attempt(mediaKey);
    }
    return;
  }
  if (layer === 5 || boardLayer >= 4) return;
  const target = event.target;
  if (
    target instanceof HTMLElement &&
    (target.matches("input,textarea,select") ||
      target.isContentEditable ||
      target.closest("aside,header"))
  )
    return;
  const key = readKey(event.key, event.code, boardLayer, event.shiftKey);
  if (
    event.key.length !== 1 &&
    ![
      "Home",
      "End",
      "PgUp",
      "PgDn",
      "↑",
      "↓",
      "←",
      "→",
      "Backspace",
      "Delete",
      "Enter",
    ].includes(key) &&
    !key.startsWith("Num")
  )
    return;
  if (
    target instanceof HTMLButtonElement &&
    (event.key === " " ||
      event.key === "Enter" ||
      event.key.startsWith("Arrow"))
  )
    return;
  event.preventDefault();
  if (event.repeat) return;
  practice.focus({ preventScroll: true });
  attempt(key);
});
window.addEventListener("hashchange", () => {
  if (view.hidden) reset();
});
selectLayer(0);
