import {
  layouts,
  position,
  shifted,
} from "../../../utils/text-and-characters/typing";

export function renderBoard(
  boardLayer: number,
  caps: HTMLElement,
  attempt: (key: string) => void,
) {
  const buttons = layouts[boardLayer].map((key, i) => {
    const interactive = boardLayer >= 3 && key !== "·";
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
        (boardLayer === 3 && i >= 12 && !key.startsWith("BT"))
      )
        el.classList.add("system");
      if (key.length >= 3) el.classList.add("compact");
      if (key.length >= 7) el.classList.add("long");
      const upper =
        boardLayer === 0
          ? shifted[key]
          : boardLayer === 1 && key === "="
            ? "+"
            : boardLayer === 2 && ["[", "]"].includes(key)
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
  return buttons;
}
