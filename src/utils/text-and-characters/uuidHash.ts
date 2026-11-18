export function generateUuid(): string {
  return globalThis.crypto.randomUUID();
}
export async function generateHash(
  text: string,
  algorithm: "SHA-256" | "SHA-384" | "SHA-512",
): Promise<string> {
  const digest = await globalThis.crypto.subtle.digest(
    algorithm,
    new TextEncoder().encode(text),
  );
  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
}
