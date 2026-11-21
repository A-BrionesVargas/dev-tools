export type JsonResult =
  { ok: true; value: string } | { ok: false; error: string };

export const formatJson = (input: string, indent: number): JsonResult => {
  try {
    JSON.parse(input);
    const spacing = " ".repeat(
      Math.min(10, Math.max(0, Math.trunc(indent) || 0)),
    );
    let result = "",
      depth = 0,
      inString = false,
      escaped = false;
    for (let i = 0; i < input.length; i++) {
      const char = input[i];
      if (inString) {
        result += char;
        if (escaped) escaped = false;
        else if (char === "\\") escaped = true;
        else if (char === '"') inString = false;
      } else if (char === '"') {
        inString = true;
        result += char;
      } else if (/\s/.test(char)) continue;
      else if (char === "{" || char === "[") {
        result += char;
        depth++;
        const next = input.slice(i + 1).match(/\S/)?.[0];
        if (spacing && next !== "}" && next !== "]")
          result += "\n" + spacing.repeat(depth);
      } else if (char === "}" || char === "]") {
        depth--;
        if (spacing && result.at(-1) !== "{" && result.at(-1) !== "[")
          result += "\n" + spacing.repeat(depth);
        result += char;
      } else if (char === ",")
        result += spacing ? ",\n" + spacing.repeat(depth) : ",";
      else if (char === ":") result += spacing ? ": " : ":";
      else result += char;
    }
    return { ok: true, value: result };
  } catch (error: unknown) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "JSON inválido",
    };
  }
};
