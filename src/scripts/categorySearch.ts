export function initCategorySearch(root: Document): void {
  const inputs = root.querySelectorAll<HTMLInputElement>("[data-tool-search]");
  const items = root.querySelectorAll<HTMLElement>("[data-tool-item]");
  const categories = root.querySelectorAll<HTMLElement>("[data-tool-category]");
  const expansion = new Map<HTMLElement, boolean>();
  let searching = false;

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
        item.classList.toggle("search-match", Boolean(query) && !item.hidden);
      });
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
