export type JsonResult =
  { ok: true; value: string } | { ok: false; error: string };

export const formatJson = (input: string, indent: number): JsonResult => {
  try {
    const value: unknown = JSON.parse(input);
    return { ok: true, value: JSON.stringify(value, null, indent) };
  } catch (error: unknown) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "JSON inválido",
    };
  }
};
