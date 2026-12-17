import { lessons, sequence } from "./typing.ts";

export interface RandomTarget {
  layer: number;
  key: string;
}

export const randomLessons = [
  ...["Base", "Keypad", "Symbol", "Magic"].flatMap((name, layer) =>
    lessons[layer].map(([title, pool]) => ({
      title: name + " · " + title,
      layers: [layer],
      pools: [pool],
    })),
  ),
  {
    title: "Todas las capas",
    layers: [0, 1, 2, 3],
    pools: lessons
      .slice(0, 4)
      .map((entries) => [...new Set(entries.flatMap(([, pool]) => pool))]),
  },
];

export function randomTargets(index: number, length = 32): RandomTarget[] {
  const lesson = randomLessons[index];
  const result: RandomTarget[] = [];
  while (result.length < length) {
    const order = sequence(lesson.layers.map(String), lesson.layers.length);
    for (const layer of order.map(Number)) {
      const pool = lesson.pools[lesson.layers.indexOf(layer)];
      result.push({ layer, key: sequence(pool, 1)[0] });
      if (result.length === length) break;
    }
  }
  return result;
}
