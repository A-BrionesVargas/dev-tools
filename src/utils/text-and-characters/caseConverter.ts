export type TextCase = "upper" | "lower" | "title" | "sentence";
export function convertCase(text: string, mode: TextCase): string {
  if (mode === "upper") return text.toLocaleUpperCase("es");
  if (mode === "lower") return text.toLocaleLowerCase("es");
  const lower = text.toLocaleLowerCase("es");
  if (mode === "title")
    return lower.replace(
      /(^|[^\p{L}\p{M}\p{N}])(\p{L})/gu,
      (_, prefix: string, letter: string) =>
        prefix + letter.toLocaleUpperCase("es"),
    );
  return lower.replace(
    /(^|[.!?…])([\s¿¡"“«]*)(\p{L})/gu,
    (_, prefix: string, opening: string, letter: string) =>
      prefix + opening + letter.toLocaleUpperCase("es"),
  );
}
