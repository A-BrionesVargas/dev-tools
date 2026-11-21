import { openSidebar } from "./sidebar";

const inputs =
  document.querySelectorAll<HTMLInputElement>("[data-tool-search]");
const items = document.querySelectorAll<HTMLElement>("[data-tool-item]");
const categories = document.querySelectorAll<HTMLElement>(
  "[data-tool-category]",
);
const noResults = document.querySelector<HTMLElement>("[data-no-results]");

inputs.forEach((input) =>
  input.addEventListener("input", () => {
    const query = input.value.trim().toLocaleLowerCase();
    inputs.forEach((other) => {
      if (other !== input) other.value = input.value;
    });
    items.forEach((item) => {
      item.hidden = !(item.dataset.search ?? "").includes(query);
    });
    categories.forEach((category) => {
      category.hidden = !category.querySelector(
        "[data-tool-item]:not([hidden])",
      );
    });
    if (noResults)
      noResults.hidden = Array.from(items).some((item) => !item.hidden);
  }),
);

window.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    const home = document.querySelector<HTMLElement>("[data-home-view]");
    const isHome = home && !home.hidden;
    if (!isHome) openSidebar();
    const input = document.querySelector<HTMLInputElement>(
      isHome
        ? ".hero-container [data-tool-search]"
        : "#sidebar [data-tool-search]",
    );
    input?.focus();
    input?.select();
  }
});
