const home = document.querySelector<HTMLElement>("[data-home-view]");
const json = document.querySelector<HTMLElement>("[data-json-view]");
const types = document.querySelector<HTMLElement>("[data-types-view]");
const csv = document.querySelector<HTMLElement>("[data-csv-view]");

const url = document.querySelector<HTMLElement>("[data-url-view]");

if (!home || !json || !types || !csv || !url)
  throw new Error("Page views not found");

const updateView = (): void => {
  const hash = window.location.hash;
  const showJson = hash === "#json-formatter-validator";
  const showTypes = hash === "#json-a-tipos" || hash === "#json-to-typescript";
  const showCsv = hash === "#parser-csv-a-json";
  const showUrl = hash === "#url-encoder-decoder";
  home.hidden = showJson || showTypes || showCsv || showUrl;
  json.hidden = !showJson;
  types.hidden = !showTypes;
  csv.hidden = !showCsv;
  url.hidden = !showUrl;
};

window.addEventListener("hashchange", updateView);
updateView();
