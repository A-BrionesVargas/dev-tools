import {
  dateToTimestamp,
  timestampToDate,
  type TimestampUnit,
} from "../../../utils/date-and-time/dateConverter";

const date = document.querySelector<HTMLTextAreaElement>("#date-input")!;
const timestamp =
  document.querySelector<HTMLTextAreaElement>("#timestamp-input")!;
const zone = document.querySelector<HTMLSelectElement>("[data-date-zone]")!;
const unit = document.querySelector<HTMLSelectElement>("[data-date-unit]")!;
const status = document.querySelector<HTMLElement>("[data-date-status]")!;
const zones =
  typeof Intl.supportedValuesOf === "function"
    ? Intl.supportedValuesOf("timeZone")
    : [];
const localZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
for (const name of [...new Set([localZone, ...zones])].filter(
  (name) => name && name !== "UTC",
))
  zone.add(new Option(name, name));
if (localZone) zone.value = localZone;
const run = (action: () => void) => {
  try {
    action();
    status.textContent = "Conversión completada";
    delete status.dataset.error;
  } catch (error) {
    status.textContent =
      error instanceof Error ? error.message : "No se pudo convertir.";
    status.dataset.error = "true";
  }
};
const selectedUnit = () => unit.value as TimestampUnit;
document
  .querySelector("[data-date-to-timestamp]")!
  .addEventListener("click", () =>
    run(() => {
      timestamp.value = "";
      timestamp.value = dateToTimestamp(date.value, zone.value, selectedUnit());
    }),
  );
document
  .querySelector("[data-timestamp-to-date]")!
  .addEventListener("click", () =>
    run(() => {
      date.value = "";
      date.value = timestampToDate(timestamp.value, zone.value, selectedUnit());
    }),
  );
document.querySelector("[data-date-now]")!.addEventListener("click", () =>
  run(() => {
    const now = Date.now();
    timestamp.value = String(selectedUnit() === "seconds" ? now / 1000 : now);
    date.value = timestampToDate(timestamp.value, zone.value, selectedUnit());
  }),
);
for (const [selector, field] of [
  ["[data-date-clear]", date],
  ["[data-timestamp-clear]", timestamp],
] as const)
  document.querySelector(selector)!.addEventListener("click", () => {
    field.value = "";
    status.textContent = "";
    delete status.dataset.error;
    field.focus();
  });
for (const field of [date, timestamp, zone, unit])
  field.addEventListener("input", () => {
    status.textContent = "";
    delete status.dataset.error;
  });
