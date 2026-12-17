// Four rows of twelve, followed by the two lower rows including the thumbs.
const base = [
  "= 1 2 3 4 5 6 7 8 9 0 -",
  "Tab q w e r t y u i o p \\",
  "Esc a s d f g h j k l ; '",
  "Magic z x c v b n m , . / Keypad",
  "` Delete Backspace Symbol Shift Ctrl Alt Space Enter Win [ ]",
]
  .join(" ")
  .split(" ");

const functions = "F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11";
export const layouts = [
  base,
  [
    "· " + functions,
    "Tab · Home ↑ End PgUp Num7 Num8 Num9 Num− Num/ F12",
    "Esc Ctrl+Y ← ↓ → PgDn Num4 Num5 Num6 Num+ Num* NumLk",
    "Magic Ctrl+Z Ctrl+X Ctrl+C Ctrl+V Ctrl+Shift+V Num1 Num2 Num3 NumEnter = Base",
    "· Delete Backspace Symbol Shift Ctrl Alt Space Num0 Num0 Num. Backspace",
  ]
    .join(" ")
    .split(" "),
  [
    "Insert " + functions,
    "ScrLk ! Home ↑ End PgUp ( ) ↑ % Menu F12",
    "Caps @ ← ↓ → PgDn $ ← ↓ → Pause PrtSc",
    "Magic # [ ] { } & * _ + Shift Ctrl",
    "^ Delete Backspace Base Shift Ctrl Alt Space Enter Win Ctrl+Shift+Tab Ctrl+Tab",
  ]
    .join(" ")
    .split(" "),
  [
    "BT Brillo− Brillo+ ⏮ ⏭ ⏯ Mute Vol− Vol+ · · BT×",
    "Chip Efecto↑ Tono↑ Sat↑ Luz↑ RGB · · · · · Chip",
    "Reset Efecto↓ Tono↓ Sat↓ Luz↓ Velocidad · · · · · Reset",
    "· · BT0 BT1 BT2 BT3 · · · · · Factory",
    "USB · · · · · · · · · · ·",
  ]
    .join(" ")
    .split(" "),
  base.map((_, i) => String(i + 1).padStart(2, "0")),
];
export const shifted: Record<string, string> = Object.fromEntries(
  Array.from("=1234567890-\\;'`,./[]", (key, i) => [
    key,
    '+!@#$%^&*()_|:"~<>?{}'[i],
  ]),
);
export function position(i: number) {
  const row = Math.floor(i / 12),
    col = i % 12;
  const right = col >= 6;
  const finger = right ? 11 - col : col;
  const thumb = row === 4 && finger >= 3;
  const x = thumb
    ? [0, 0, 0, 5.06, 6.16, 7.13][finger]
    : finger + (row === 4 ? 2 : 0);
  const y = thumb
    ? [0, 0, 0, 4.19, 4.56, 5.14][finger]
    : row + (finger < 2 && row < 4 ? 0.5 : 0);
  return {
    x: right ? 16.5 - x : x,
    y,
    angle: thumb ? [0, 0, 0, 13, 25, 37][finger] * (right ? -1 : 1) : 0,
  };
}

const navigation = "← ↑ ↓ → Home End PgUp PgDn".split(" ");
const numbers = Array.from("0123456789", (d) => "Num" + d);
const operators = ["Num+", "Num−", "Num*", "Num/", "Num.", "NumEnter"];
const symbols = Array.from("!@#$%&*()[]{}^_+");
const media = layouts[3].slice(1, 9);
const lights = [...layouts[3].slice(13, 18), ...layouts[3].slice(25, 30)];
const connections = ["BT", "BT0", "BT1", "BT2", "BT3", "USB"];
export const lessons: [string, string[]][][] = [
  [
    ["Fila central", Array.from("asdfghjkl;")],
    ["Todas las letras", Array.from("abcdefghijklmnopqrstuvwxyz ")],
    ["Números y signos", Array.from("1234567890-=,./;[]\\'`")],
    [
      "Mayúsculas y símbolos",
      Array.from(
        "ABCDEFGHIJKLMNOPQRSTUVWXYZ" + Object.values(shifted).join(""),
      ),
    ],
  ],
  [
    ["Dígitos", numbers],
    ["Operaciones", [...numbers, ...operators]],
    ["Navegación", navigation],
  ],
  [
    ["Pares", Array.from("()[]{}")],
    ["Símbolos", symbols],
    ["Navegación", navigation],
    ["Combinado", [...symbols, ...navigation]],
  ],
  [
    ["Multimedia", media],
    ["Iluminación", lights],
    ["Conexiones", connections],
    ["Combinado", [...media, ...lights, ...connections]],
  ],
  [
    ["Mitad izquierda", layouts[4].filter((_, i) => i % 12 < 6)],
    ["Mitad derecha", layouts[4].filter((_, i) => i % 12 >= 6)],
    ["Todo el teclado", layouts[4]],
  ],
];

export function sequence(pool: string[], length: number) {
  const result: string[] = [];
  while (result.length < length) {
    const bag = [...pool];
    while (bag.length && result.length < length) {
      let index = Math.floor(Math.random() * bag.length);
      if (bag.length > 1 && bag[index] === result.at(-1))
        index = (index + 1) % bag.length;
      result.push(...bag.splice(index, 1));
    }
  }
  return result;
}

const aliases: Record<string, string> = {
  ArrowLeft: "←",
  ArrowRight: "→",
  ArrowDown: "↓",
  ArrowUp: "↑",
  PageUp: "PgUp",
  PageDown: "PgDn",
  Escape: "Esc",
  Control: "Ctrl",
  Meta: "Win",
  " ": " ",
};
const numpad: Record<string, string> = {
  Add: "+",
  Subtract: "−",
  Multiply: "*",
  Divide: "/",
  Decimal: ".",
  Enter: "Enter",
};
export function readKey(
  key: string,
  code: string,
  layer: number,
  shift = false,
) {
  if (layer === 1 && code.startsWith("Numpad")) {
    const suffix = code.slice(6);
    return "Num" + (numpad[suffix] ?? suffix);
  }
  if (layer === 0) {
    if (code === "Backslash" && key === "|") return "|";
    if (code === "Comma" && key === "<") return "<";
    if (code === "Period" && key === ">") return ">";
    if (code === "Semicolon" && key === ":") return ":";
    if (code === "Quote" && key === '"') return '"';
    if (code === "BracketLeft" && key === "{") return "{";
    if (code === "BracketRight" && key === "}") return "}";
    if (code === "Backquote" && key === "~") return "~";
    const physical: Record<string, string> = {
      Semicolon: ";",
      Quote: "'",
      Backquote: "`",
      Comma: ",",
      Period: ".",
      Slash: "/",
      Backslash: "\\",
      BracketLeft: "[",
      BracketRight: "]",
      Minus: "-",
      Equal: "=",
    };
    if (physical[code]) {
      const baseKey = physical[code];
      if (shift && shifted[baseKey]) return shifted[baseKey];
      return baseKey;
    }
  }
  return aliases[key] ?? key;
}
export function readMagicKey(key: string, code: string) {
  const mediaCodes: Record<string, string> = {
    AudioTrackNext: "⏭",
    MediaTrackNext: "⏭",
    AudioTrackPrevious: "⏮",
    MediaTrackPrevious: "⏮",
    AudioPlay: "⏯",
    MediaPlayPause: "⏯",
    AudioVolumeMute: "Mute",
    AudioVolumeDown: "Vol−",
    AudioVolumeUp: "Vol+",
  };
  return mediaCodes[code] ?? mediaCodes[key] ?? null;
}
export function capFor(key: string, layer: number) {
  if (layer === 0) {
    if (key === " ") return "Space";
    return (
      Object.keys(shifted).find((k) => shifted[k] === key) ??
      (key.length === 1 ? key.toLowerCase() : key)
    );
  }
  return key;
}
