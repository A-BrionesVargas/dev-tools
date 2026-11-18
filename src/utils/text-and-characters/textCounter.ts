export function countText(text: string) {
  return {
    characters: [...text].length,
    charactersWithoutSpaces: [...text].filter(
      (character) => !/\s/u.test(character),
    ).length,
    words: text.trim() ? text.trim().split(/\s+/u).length : 0,
    lines: text ? text.split(/\r\n|\r|\n/u).length : 0,
  };
}
