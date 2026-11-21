type Rgb = [number, number, number];
function parseColor(input: string): Rgb {
  const value = input.trim();
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(value);
  if (hex) {
    const digits =
      hex[1].length === 3 ? [...hex[1]].map((c) => c + c).join("") : hex[1];
    return [0, 2, 4].map((i) => parseInt(digits.slice(i, i + 2), 16)) as Rgb;
  }
  const rgb = /^rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/i.exec(value);
  if (rgb) {
    const values = rgb.slice(1).map(Number);
    if (values.every((n) => n <= 255)) return values as Rgb;
  }
  const hsl =
    /^hsl\(\s*(-?\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)%\s*,\s*(\d+(?:\.\d+)?)%\s*\)$/i.exec(
      value,
    );
  if (hsl) {
    const [h, s, l] = hsl.slice(1).map(Number);
    if (Number.isFinite(h) && s <= 100 && l <= 100) {
      const hue = (((h % 360) + 360) % 360) / 30;
      const saturation = s / 100;
      const light = l / 100;
      const a = saturation * Math.min(light, 1 - light);
      const f = (n: number) => {
        const k = (n + hue) % 12;
        return Math.round(
          255 * (light - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))),
        );
      };
      return [f(0), f(8), f(4)];
    }
  }
  throw new Error("Ingresá un color HEX, RGB o HSL válido.");
}
export function convertColor(input: string): {
  hex: string;
  rgb: string;
  hsl: string;
} {
  const [r, g, b] = parseColor(input);
  const [red, green, blue] = [r, g, b].map((n) => n / 255);
  const max = Math.max(red, green, blue),
    min = Math.min(red, green, blue),
    delta = max - min;
  const light = (max + min) / 2;
  let hue = 0;
  if (delta) {
    if (max === red) hue = ((green - blue) / delta) % 6;
    else if (max === green) hue = (blue - red) / delta + 2;
    else hue = (red - green) / delta + 4;
    hue = (hue * 60 + 360) % 360;
  }
  const saturation = delta ? delta / (1 - Math.abs(2 * light - 1)) : 0;
  const round = (n: number) => Math.round(n * 100) / 100;
  return {
    hex: "#" + [r, g, b].map((n) => n.toString(16).padStart(2, "0")).join(""),
    rgb: `rgb(${r}, ${g}, ${b})`,
    hsl: `hsl(${round(hue)}, ${round(saturation * 100)}%, ${round(light * 100)}%)`,
  };
}
