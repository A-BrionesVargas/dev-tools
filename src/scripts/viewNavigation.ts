const home = document.querySelector<HTMLElement>("[data-home-view]");
const json = document.querySelector<HTMLElement>("[data-json-view]");

if (!home || !json) throw new Error("Page views not found");

const updateView = (): void => {
  const showJson = window.location.hash === "#json-formatter-validator";
  home.hidden = showJson;
  json.hidden = !showJson;
};

window.addEventListener("hashchange", updateView);
updateView();
