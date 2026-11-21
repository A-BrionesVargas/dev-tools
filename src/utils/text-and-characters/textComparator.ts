export interface TextDiffLine {
  kind: "added" | "removed" | "unchanged";
  text: string;
}

const MAX_CELLS = 1_000_000;

export function compareText(before: string, after: string): TextDiffLine[] {
  const split = (text: string): string[] =>
    text === ""
      ? []
      : (text.match(/[^\r\n]*(?:\r\n|\r|\n|$)/g) ?? []).filter(Boolean);
  const a = split(before);
  const b = split(after);
  if (before === after) return a.map((text) => ({ kind: "unchanged", text }));
  if ((a.length + 1) * (b.length + 1) > MAX_CELLS)
    throw new Error(
      "Los textos tienen demasiadas líneas para compararlos. Reducí su tamaño e intentá de nuevo.",
    );
  const width = b.length + 1;
  const table = new Uint32Array((a.length + 1) * width);
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--)
      table[i * width + j] =
        a[i] === b[j]
          ? table[(i + 1) * width + j + 1] + 1
          : Math.max(table[(i + 1) * width + j], table[i * width + j + 1]);
  const result: TextDiffLine[] = [];
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) {
      result.push({ kind: "unchanged", text: a[i++] });
      j++;
    } else if (
      i < a.length &&
      (j === b.length || table[(i + 1) * width + j] >= table[i * width + j + 1])
    ) {
      result.push({ kind: "removed", text: a[i++] });
    } else {
      result.push({ kind: "added", text: b[j++] });
    }
  }
  return result;
}

export function formatTextDiff(lines: TextDiffLine[]): string {
  return lines
    .map(
      ({ kind, text }) =>
        `${kind === "added" ? "+" : kind === "removed" ? "−" : " "} ${text.replace(/(?:\r\n|\r|\n)$/, "")}`,
    )
    .join("\n");
}
