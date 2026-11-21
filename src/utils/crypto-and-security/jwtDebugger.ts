import { JsonNumber, parseJsonNumbers } from "../json-and-data/jsonNumbers.ts";
function decodePart(part: string): unknown {
  if (!part || !/^[A-Za-z0-9_-]+$/.test(part) || part.length % 4 === 1)
    throw new Error("El JWT contiene una sección Base64URL inválida.");
  try {
    const raw = atob(
      part
        .replace(/-/g, "+")
        .replace(/_/g, "/")
        .padEnd(Math.ceil(part.length / 4) * 4, "="),
    );
    const bytes = Uint8Array.from(raw, (character) => character.charCodeAt(0));
    const parsed = parseJsonNumbers(
      new TextDecoder("utf-8", { fatal: true }).decode(bytes),
    );
    const convert = (value: unknown): unknown => {
      if (value instanceof JsonNumber) return value.toJSON();
      if (Array.isArray(value)) return value.map(convert);
      if (value !== null && typeof value === "object") {
        for (const [key, item] of Object.entries(value))
          Object.defineProperty(value, key, {
            value: convert(item),
            enumerable: true,
            writable: true,
            configurable: true,
          });
      }
      return value;
    };
    return convert(parsed);
  } catch {
    throw new Error("El encabezado o el contenido no es JSON UTF-8 válido.");
  }
}
export function decodeJwt(token: string): {
  header: unknown;
  payload: unknown;
  signature: string;
} {
  const parts = token.trim().split(".");
  if (
    parts.length !== 3 ||
    !/^[A-Za-z0-9_-]*$/.test(parts[2]) ||
    parts[2].length % 4 === 1
  )
    throw new Error("El JWT debe contener tres secciones Base64URL.");
  return {
    header: decodePart(parts[0]),
    payload: decodePart(parts[1]),
    signature: parts[2],
  };
}
