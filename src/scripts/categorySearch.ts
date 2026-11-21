export function initCategorySearch(root: Document): void {
  const inputs = root.querySelectorAll<HTMLInputElement>("[data-tool-search]");
  const items = root.querySelectorAll<HTMLElement>("[data-tool-item]");
  const categories = root.querySelectorAll<HTMLElement>("[data-tool-category]");
  const expansion = new Map<HTMLElement, boolean>();
  let searching = false;
  const labels = Array.from(items, (item) => ({
    item,
    label: item.querySelector<HTMLElement>(".sidebar-label"),
    text: item.querySelector<HTMLElement>(".sidebar-label")?.textContent ?? "",
  }));
  const view = root.defaultView;

  function highlightMatches(query: string): void {
    const ranges: Range[] = [];
    const supportsHighlights = Boolean(view?.CSS?.highlights && view.Highlight);
    view?.CSS?.highlights?.delete("sidebar-search");
    for (const { item, label, text } of labels) {
      if (!label) continue;
      label.textContent = text;
      if (!query || item.hidden) continue;
      const expression = new RegExp(
        query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        "giu",
      );
      const matches = Array.from(text.matchAll(expression));
      if (supportsHighlights) {
        const node = label.firstChild;
        if (!node) continue;
        for (const match of matches) {
          const range = root.createRange();
          range.setStart(node, match.index);
          range.setEnd(node, match.index + match[0].length);
          ranges.push(range);
        }
      } else {
        const fragment = root.createDocumentFragment();
        let offset = 0;
        for (const match of matches) {
          fragment.append(text.slice(offset, match.index));
          const mark = root.createElement("mark");
          mark.className = "search-match";
          mark.textContent = match[0];
          fragment.append(mark);
          offset = match.index + match[0].length;
        }
        fragment.append(text.slice(offset));
        label.replaceChildren(fragment);
      }
    }
    if (supportsHighlights && view) {
      view.CSS.highlights.set("sidebar-search", new view.Highlight(...ranges));
    }
  }

  categories.forEach((category) => {
    const button = category.querySelector<HTMLButtonElement>(
      "[data-category-toggle]",
    );
    const list = category.querySelector<HTMLUListElement>("ul");
    if (!button || !list) return;
    button.addEventListener("click", () => {
      const expanded = button.getAttribute("aria-expanded") !== "true";
      button.setAttribute("aria-expanded", String(expanded));
      list.hidden = !expanded;
    });
  });

  const noResults = root.querySelector<HTMLElement>("[data-no-results]");

  inputs.forEach((input) =>
    input.addEventListener("input", () => {
      const query = input.value.trim().toLocaleLowerCase();
      inputs.forEach((other) => {
        if (other !== input) other.value = input.value;
      });
      if (query && !searching) {
        categories.forEach((category) => {
          const button = category.querySelector<HTMLButtonElement>(
            "[data-category-toggle]",
          );
          expansion.set(
            category,
            button?.getAttribute("aria-expanded") === "true",
          );
        });
      }
      items.forEach((item) => {
        item.hidden = !(item.dataset.search ?? "").includes(query);
      });
      highlightMatches(query);
      categories.forEach((category) => {
        const hasMatches = Boolean(
          category.querySelector("[data-tool-item]:not([hidden])"),
        );
        category.hidden = !hasMatches;
        const button = category.querySelector<HTMLButtonElement>(
          "[data-category-toggle]",
        );
        const list = category.querySelector<HTMLUListElement>("ul");
        if (!button || !list) return;
        const expanded = query
          ? hasMatches
          : searching
            ? (expansion.get(category) ?? false)
            : button.getAttribute("aria-expanded") === "true";
        button.setAttribute("aria-expanded", String(expanded));
        list.hidden = !expanded;
      });
      searching = Boolean(query);
      if (noResults)
        noResults.hidden = Array.from(items).some((item) => !item.hidden);
    }),
  );
}
