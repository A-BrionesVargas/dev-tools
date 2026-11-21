import { findMatches } from "../../../utils/text-and-characters/regexTester";

self.onmessage = (
  event: MessageEvent<{ pattern: string; flags: string; text: string }>,
) => {
  try {
    const { pattern, flags, text } = event.data;
    self.postMessage({ result: findMatches(pattern, flags, text) });
  } catch (error) {
    self.postMessage({
      error: error instanceof Error ? error.message : "Error desconocido",
    });
  }
};
