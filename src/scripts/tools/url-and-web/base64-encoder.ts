import { encodeBase64, decodeBase64 } from "../../../utils/url-and-web/base64";
import { setupEncoder } from "./setup-encoder";

const input = document.querySelector<HTMLTextAreaElement>("#base64-input");
const output = document.querySelector<HTMLTextAreaElement>("#base64-output");
const status = document.querySelector<HTMLElement>("[data-base64-status]");
const encode = document.querySelector<HTMLButtonElement>(
  "[data-base64-encode]",
);
const decode = document.querySelector<HTMLButtonElement>(
  "[data-base64-decode]",
);
const clear = document.querySelector<HTMLButtonElement>("[data-base64-clear]");
if (!input || !output || !status || !encode || !decode || !clear)
  throw new Error("Base64 encoder elements not found");
setupEncoder(
  input,
  output,
  status,
  encode,
  decode,
  clear,
  encodeBase64,
  decodeBase64,
);
