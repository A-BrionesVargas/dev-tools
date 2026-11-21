import { openSidebar } from "./sidebar";
import { initCategorySearch } from "./categorySearch";

initCategorySearch(document);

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
