import {
  capFor,
  layouts,
  lessons,
  position,
  readMagicKey,
  readKey,
  sequence,
  shifted,
} from "../../../utils/text-and-characters/typing";
import "./typing-hardcore";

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
  buttons = layouts[layer].map((key, i) => {
    const interactive = layer >= 3 && key !== "·";
    const el = document.createElement(interactive ? "button" : "div");
    const { x, y, angle } = position(i);
    el.style.setProperty("--x", String(x));
    el.style.setProperty("--y", String(y));
    el.style.rotate = angle + "deg";
    el.className = "cap";
    if (i % 12 >= 6) el.classList.add("right");
    if (key === "·") el.classList.add("empty");
    else {
      if (
        ["Magic", "Keypad", "Symbol", "Base", "Enter", "Factory"].includes(
          key,
        ) ||
        (layer === 3 && i >= 12 && !key.startsWith("BT"))
      )
        el.classList.add("system");
      if (key.length >= 3) el.classList.add("compact");
      if (key.length >= 7) el.classList.add("long");
      const upper =
        layer === 0
          ? shifted[key]
          : layer === 1 && key === "="
            ? "+"
            : layer === 2 && ["[", "]"].includes(key)
              ? shifted[key]
              : null;
      if (upper || key === "Enter") {
        const small = document.createElement("small");
        small.textContent = upper ?? "AltGr";
        el.append(small);
      }
      el.append(
        key.length === 1 ? key.toUpperCase() : key.replace("Num", "Num "),
      );
      if (interactive) el.addEventListener("click", () => attempt(key));
    }
    return el;
  });
  caps.replaceChildren(...buttons);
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
  const size = layer >= 3 ? 3 : layer !== 0 ? 5 : 12;
  prompt.replaceChildren(
    ...targets.slice(start, start + size).map((key, i) => {
      const span = document.createElement("span");
      span.textContent = key === " " ? "␣" : key;
      span.className =
        i + start < correct ? "past" : i + start === correct ? "current" : "";
      return span;
    }),
  );
  const cap = capFor(next, layer);
  buttons.forEach((el, i) => {
    const key = layouts[layer][i];
    el.classList.toggle(
      "target",
      key === cap || (key === "Shift" && next !== cap && next !== " "),
    );
  });
  hint.textContent =
    layer >= 3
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
  const pool = lessons[layer][lesson.selectedIndex][1];
  targets = sequence(
    pool,
    layer === 4 ? pool.length : Math.max(24, pool.length),
  );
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
  const cap = capFor(key, layer);
  window.clearTimeout(flash);
  buttons.forEach((el, i) => {
    el.classList.remove("hit", "error");
    if (layouts[layer][i] === cap) el.classList.add(hit ? "hit" : "error");
  });
  flash = window.setTimeout(
    () => buttons.forEach((el) => el.classList.remove("hit", "error")),
    180,
  );
  if (hit) {
    correct++;
    if (duration && targets.length - correct < 12)
      targets.push(...sequence(lessons[layer][lesson.selectedIndex][1], 32));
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
  if (layer === 3) {
    const mediaKey = readMagicKey(event.key, event.code);
    if (mediaKey) {
      event.preventDefault();
      if (!event.repeat) attempt(mediaKey);
    }
    return;
  }
  if (layer >= 4) return;
  const target = event.target;
  if (
    target instanceof HTMLElement &&
    (target.matches("input,textarea,select") ||
      target.isContentEditable ||
      target.closest("aside,header"))
  )
    return;
  const key = readKey(event.key, event.code, layer, event.shiftKey);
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
