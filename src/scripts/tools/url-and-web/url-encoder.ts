import { encodeUrl, decodeUrl } from "../../../utils/url-and-web/urlEncoder";
import { setupEncoder } from "./setup-encoder";

const input = document.querySelector<HTMLTextAreaElement>("#url-input");
const output = document.querySelector<HTMLTextAreaElement>("#url-output");
const status = document.querySelector<HTMLElement>("[data-url-status]");
const encode = document.querySelector<HTMLButtonElement>("[data-url-encode]");
const decode = document.querySelector<HTMLButtonElement>("[data-url-decode]");
const clear = document.querySelector<HTMLButtonElement>("[data-url-clear]");
if (!input || !output || !status || !encode || !decode || !clear)
  throw new Error("URL encoder elements not found");
setupEncoder(
  input,
  output,
  status,
  encode,
  decode,
  clear,
  encodeUrl,
  decodeUrl,
);
