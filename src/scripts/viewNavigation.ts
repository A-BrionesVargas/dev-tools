const dateView = document.querySelector<HTMLElement>("[data-date-view]");
const textComparator = document.querySelector<HTMLElement>(
  "[data-text-compare-view]",
);
const home = document.querySelector<HTMLElement>("[data-home-view]");
const comparator = document.querySelector<HTMLElement>("[data-compare-view]");
const json = document.querySelector<HTMLElement>("[data-json-view]");
const types = document.querySelector<HTMLElement>("[data-types-view]");
const csv = document.querySelector<HTMLElement>("[data-csv-view]");

const url = document.querySelector<HTMLElement>("[data-url-view]");

const inspector = document.querySelector<HTMLElement>("[data-inspector-view]");

const slug = document.querySelector<HTMLElement>("[data-slug-view]");

const base64 = document.querySelector<HTMLElement>("[data-base64-view]");

const lorem = document.querySelector<HTMLElement>("[data-lorem-view]");

const regex = document.querySelector<HTMLElement>("[data-regex-view]");

const counter = document.querySelector<HTMLElement>("[data-counter-view]");

const caseView = document.querySelector<HTMLElement>("[data-case-view]");
const typing = document.querySelector<HTMLElement>("[data-typing-view]");

const uuid = document.querySelector<HTMLElement>("[data-uuid-view]");

const password = document.querySelector<HTMLElement>("[data-password-view]");

const bcrypt = document.querySelector<HTMLElement>("[data-bcrypt-view]");

const jwt = document.querySelector<HTMLElement>("[data-jwt-view]");

const gradient = document.querySelector<HTMLElement>("[data-gradient-view]");

const contrast = document.querySelector<HTMLElement>("[data-contrast-view]");

const color = document.querySelector<HTMLElement>("[data-color-view]");

if (
  !dateView ||
  !contrast ||
  !regex ||
  !textComparator ||
  !color ||
  !gradient ||
  !jwt ||
  !bcrypt ||
  !password ||
  !uuid ||
  !caseView ||
  !typing ||
  !counter ||
  !lorem ||
  !home ||
  !json ||
  !comparator ||
  !types ||
  !csv ||
  !url ||
  !inspector ||
  !slug ||
  !base64
)
  throw new Error("Page views not found");

const initialTitle = document.title;

const updateView = (moveFocus = false): void => {
  const hash = window.location.hash;
  const showDate = hash === "#conversor-fechas-timestamps";
  const showTextComparator = hash === "#comparador-texto-codigo";
  const showComparator = hash === "#comparador-json";
  const showJson = hash === "#json-formatter-validator";
  const showTypes = hash === "#json-a-tipos" || hash === "#json-to-typescript";
  const showCsv = hash === "#parser-csv-a-json";
  const showUrl = hash === "#url-encoder-decoder";
  const showInspector = hash === "#url-parser-query-inspector";
  const showSlug = hash === "#slug-generator";
  const showContrast = hash === "#comprobador-de-contraste";
  const showColor = hash === "#conversor-hex-rgb-hsl";
  const showGradient = hash === "#css-gradient-generator";
  const showJwt = hash === "#jwt-debugger";
  const showBcrypt = hash === "#bcrypt-hash-checker";
  const showPassword = hash === "#generador-de-contrasenas-seguras";
  const showUuid = hash === "#generador-de-uuid-hash";
  const showCase = hash === "#conversor-case";
  const showTyping = hash === "#mecanografia-go60";
  const showRegex = hash === "#probador-expresiones-regulares";
  const showCounter = hash === "#contador-de-caracteres-y-palabras";
  const showLorem = hash === "#generador-lorem-ipsum";
  const showBase64 = hash === "#base64-string-encoder";
  home.hidden =
    showDate ||
    showTextComparator ||
    showComparator ||
    showJson ||
    showTypes ||
    showCsv ||
    showUrl ||
    showInspector ||
    showSlug ||
    showBase64 ||
    showLorem ||
    showCounter ||
    showRegex ||
    showCase ||
    showTyping ||
    showUuid ||
    showPassword ||
    showBcrypt ||
    showJwt ||
    showGradient ||
    showColor ||
    showContrast;
  dateView.hidden = !showDate;
  textComparator.hidden = !showTextComparator;
  comparator.hidden = !showComparator;
  json.hidden = !showJson;
  types.hidden = !showTypes;
  csv.hidden = !showCsv;
  url.hidden = !showUrl;
  inspector.hidden = !showInspector;
  slug.hidden = !showSlug;
  base64.hidden = !showBase64;
  lorem.hidden = !showLorem;
  regex.hidden = !showRegex;
  counter.hidden = !showCounter;
  caseView.hidden = !showCase;
  typing.hidden = !showTyping;
  uuid.hidden = !showUuid;
  password.hidden = !showPassword;
  bcrypt.hidden = !showBcrypt;
  jwt.hidden = !showJwt;
  gradient.hidden = !showGradient;
  color.hidden = !showColor;
  contrast.hidden = !showContrast;

  const activeView = document.querySelector<HTMLElement>(
    "main > div:not([hidden])",
  );
  const heading = activeView?.querySelector<HTMLElement>("h1");
  document.title =
    activeView === home || !heading
      ? initialTitle
      : `${heading.textContent?.trim()} | DevTOOLS`;
  if (moveFocus && heading) {
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({ block: "start" });
  }
};

window.addEventListener("hashchange", () => updateView(true));
updateView();
