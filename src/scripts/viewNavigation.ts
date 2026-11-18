const home = document.querySelector<HTMLElement>("[data-home-view]");
const json = document.querySelector<HTMLElement>("[data-json-view]");
const types = document.querySelector<HTMLElement>("[data-types-view]");

if (!home || !json || !types) throw new Error("Page views not found");

const updateView = (): void => {
  const hash = window.location.hash;
  const showJson = hash === "#json-formatter-validator";
  const showTypes = hash === "#json-a-tipos" || hash === "#json-to-typescript";
  home.hidden = showJson || showTypes;
  json.hidden = !showJson;
  types.hidden = !showTypes;
};

window.addEventListener("hashchange", updateView);
updateView();
