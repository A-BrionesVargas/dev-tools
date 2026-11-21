export type TimestampUnit = "seconds" | "milliseconds";

function formatter(zone: string): Intl.DateTimeFormat {
  try {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: zone,
      calendar: "gregory",
      numberingSystem: "latn",
      era: "short",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    });
  } catch {
    throw new Error("Zona horaria inválida o no compatible.");
  }
}

function parts(ms: number, format: Intl.DateTimeFormat): number[] {
  const values = Object.fromEntries(
    format.formatToParts(new Date(ms)).map((p) => [p.type, p.value]),
  );
  const result = ["year", "month", "day", "hour", "minute", "second"].map(
    (key) => Number(values[key]),
  );
  if (values.era === "BC") result[0] = 1 - result[0];
  return result;
}

function utc(values: number[]): number {
  const d = new Date(0);
  d.setUTCFullYear(values[0], values[1] - 1, values[2]);
  d.setUTCHours(values[3], values[4], values[5], 0);
  return d.getTime();
}

export function dateToTimestamp(
  input: string,
  zone: string,
  unit: TimestampUnit,
): string {
  const format = formatter(zone);
  const match =
    /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?$/.exec(
      input.trim(),
    );
  if (!match) throw new Error("Usá el formato AAAA-MM-DD HH:mm:ss.sss.");
  const values = match.slice(1, 7).map((v) => Number(v || 0));
  const milli = Number((match[7] || "").padEnd(3, "0"));
  const local = utc(values);
  const d = new Date(local);
  if (
    values[0] < 1 ||
    values[1] < 1 ||
    values[1] > 12 ||
    values[2] < 1 ||
    values[2] > 31 ||
    values[3] > 23 ||
    values[4] > 59 ||
    values[5] > 59 ||
    d.getUTCFullYear() !== values[0] ||
    d.getUTCMonth() + 1 !== values[1] ||
    d.getUTCDate() !== values[2]
  )
    throw new Error("Fecha u hora inválida.");
  const offsets = new Set<number>();
  for (let h = -48; h <= 48; h += 6) {
    const probe = local + h * 3600000;
    offsets.add(utc(parts(probe, format)) - probe);
  }
  const candidates = [...offsets]
    .map((offset) => local - offset)
    .filter((candidate) =>
      parts(candidate, format).every((v, i) => v === values[i]),
    );
  if (!candidates.length)
    throw new Error(
      "Esta hora no existe en la zona seleccionada por un cambio horario.",
    );
  if (candidates.length > 1)
    throw new Error(
      "Esta hora es ambigua en la zona seleccionada por un cambio horario.",
    );
  const result = candidates[0] + milli;
  return String(unit === "seconds" ? result / 1000 : result);
}

export function timestampToDate(
  input: string,
  zone: string,
  unit: TimestampUnit,
): string {
  const format = formatter(zone);
  const value = input.trim();
  if (!(unit === "seconds" ? /^-?\d+(?:\.\d{1,3})?$/ : /^-?\d+$/).test(value))
    throw new Error("Timestamp inválido para la unidad seleccionada.");
  const negative = value.startsWith("-");
  const [whole, fraction = ""] = value.replace(/^-/, "").split(".");
  const magnitude =
    BigInt(whole) * BigInt(unit === "seconds" ? 1000 : 1) +
    BigInt(fraction.padEnd(3, "0") || "0");
  const ms = Number(negative ? -magnitude : magnitude);
  if (!Number.isSafeInteger(ms) || Math.abs(ms) > 8640000000000000)
    throw new Error("Timestamp fuera de rango.");
  const v = parts(ms, format);
  if (v[0] < 1 || v[0] > 9999)
    throw new Error("Fecha fuera del rango compatible (años 0001 a 9999).");
  const pad = (n: number, length = 2) => String(n).padStart(length, "0");
  const milli = ((ms % 1000) + 1000) % 1000;
  return `${pad(v[0], 4)}-${pad(v[1])}-${pad(v[2])} ${pad(v[3])}:${pad(v[4])}:${pad(v[5])}.${pad(milli, 3)}`;
}
