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
