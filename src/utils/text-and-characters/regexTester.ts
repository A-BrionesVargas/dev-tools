export interface MatchResult {
  start: number;
  end: number;
  value: string;
  groups: (string | undefined)[];
  namedGroups: Record<string, string | undefined> | undefined;
}

export function findMatches(
  pattern: string,
  flags: string,
  text: string,
  limit = 1000,
) {
  const expression = new RegExp(pattern, flags);
  const matches: MatchResult[] = [];
  let match: RegExpExecArray | null;
  while ((match = expression.exec(text)) !== null) {
    matches.push({
      start: match.index,
      end: match.index + match[0].length,
      value: match[0],
      groups: match.slice(1),
      namedGroups: match.groups ? { ...match.groups } : undefined,
    });
    if (!expression.global || matches.length >= limit) break;
    if (match[0].length === 0) {
      const index = expression.lastIndex;
      const codePoint = text.codePointAt(index);
      expression.lastIndex =
        index +
        ((expression.unicode || flags.includes("v")) &&
        codePoint !== undefined &&
        codePoint > 0xffff
          ? 2
          : 1);
    }
  }
  return { matches, limited: expression.global && matches.length >= limit };
}

/** Escapes selected text for use as a JavaScript RegExp constructor pattern. */
export function escapeRegexLiteral(text: string): string {
  return text.replace(/[\\^$.*+?()[\]{}|/\n\r\u2028\u2029]/g, (character) => {
    switch (character) {
      case "\n":
        return "\\n";
      case "\r":
        return "\\r";
      case "\u2028":
        return "\\u2028";
      case "\u2029":
        return "\\u2029";
      default:
        return `\\${character}`;
    }
  });
}

/** Proposes a shape, not a semantic validator, based on the selection. */
export function regexFromSelection(
  text: string,
  mode: "exact" | "similar",
): string {
  if (mode === "exact") return escapeRegexLiteral(text);
  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return "\\d{4}-\\d{2}-\\d{2}";
  if (/^(?:\d{1,3}\.){3}\d{1,3}$/.test(text))
    return "(?:\\d{1,3}\\.){3}\\d{1,3}";
  return text
    .split(/(\d+)/)
    .map((part) =>
      /^\d+$/.test(part) ? `\\d{${part.length}}` : escapeRegexLiteral(part),
    )
    .join("");
}
