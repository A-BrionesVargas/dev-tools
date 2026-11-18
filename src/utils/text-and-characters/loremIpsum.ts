const paragraph =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

export function generateLoremIpsum(count: number): string {
  if (!Number.isInteger(count) || count < 1 || count > 100)
    throw new RangeError("La cantidad debe ser un entero entre 1 y 100.");
  return Array(count).fill(paragraph).join("\n\n");
}
