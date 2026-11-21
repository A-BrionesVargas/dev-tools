export function normalizeJsonNumber(raw: string): string {
  const match = /^(-?)(\d+)(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/.exec(raw)!;
  const digits = (match[2] + (match[3] || "")).replace(/^0+/, "");
  if (!digits) return "0";
  const significant = digits.replace(/0+$/, "");
  const exponent =
    BigInt(match[4] || "0") -
    BigInt((match[3] || "").length) +
    BigInt(digits.length - significant.length);
  return `${match[1]}${significant}e${exponent}`;
}

export class JsonNumber {
  raw: string;
  constructor(raw: string) {
    this.raw = raw;
  }
  toJSON(): number | string {
    const number = Number(this.raw);
    return Number.isFinite(number) &&
      normalizeJsonNumber(String(number)) === normalizeJsonNumber(this.raw)
      ? number
      : this.raw;
  }
}

export function parseJsonNumbers(input: string): unknown {
  return JSON.parse(
    input,
    (_key: string, value: unknown, context?: { source?: string }) => {
      if (typeof value !== "number") return value;
      if (!context?.source)
        throw new Error(
          "El navegador no permite analizar números JSON sin pérdida de precisión.",
        );
      return new JsonNumber(context.source);
    },
  );
}
