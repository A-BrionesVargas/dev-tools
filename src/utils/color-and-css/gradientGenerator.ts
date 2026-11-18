export function generateGradient(
  start: string,
  end: string,
  angle: number,
): string {
  if (
    !/^#[0-9a-f]{6}$/i.test(start) ||
    !/^#[0-9a-f]{6}$/i.test(end) ||
    !Number.isFinite(angle) ||
    angle < 0 ||
    angle > 360
  )
    throw new Error("Ingresá colores válidos y un ángulo entre 0 y 360.");
  return `linear-gradient(${angle}deg, ${start.toLowerCase()}, ${end.toLowerCase()})`;
}
