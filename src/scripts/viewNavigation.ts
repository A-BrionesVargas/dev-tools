const home = document.querySelector<HTMLElement>("[data-home-view]");
const json = document.querySelector<HTMLElement>("[data-json-view]");
const types = document.querySelector<HTMLElement>("[data-types-view]");
const csv = document.querySelector<HTMLElement>("[data-csv-view]");

if (!home || !json || !types || !csv) throw new Error("Page views not found");

const updateView = (): void => {
  const hash = window.location.hash;
  const showJson = hash === "#json-formatter-validator";
  const showTypes = hash === "#json-a-tipos" || hash === "#json-to-typescript";
  const showCsv = hash === "#parser-csv-a-json";
  home.hidden = showJson || showTypes || showCsv;
  json.hidden = !showJson;
  types.hidden = !showTypes;
  csv.hidden = !showCsv;
};

window.addEventListener("hashchange", updateView);
updateView();
