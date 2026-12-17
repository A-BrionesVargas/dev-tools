export interface Tool {
  name: string;
  icon: string;
  path: string;
}

export interface ToolCategory {
  name: string;
  tools: Tool[];
}

export const categories: ToolCategory[] = [
  {
    name: "Fecha & Hora",
    tools: [
      {
        name: "Conversor de fechas y timestamps",
        icon: "schedule",
        path: "conversor-fechas-timestamps",
      },
    ],
  },
  {
    name: "JSON & Datos",
    tools: [
      {
        name: "JSON Formatter & Validator",
        icon: "data_object",
        path: "json-formatter-validator",
      },
      {
        name: "Comparador de JSON",
        icon: "compare_arrows",
        path: "comparador-json",
      },
      {
        name: "JSON a tipos",
        icon: "code_blocks",
        path: "json-a-tipos",
      },
      {
        name: "Parser CSV a JSON",
        icon: "table_chart",
        path: "parser-csv-a-json",
      },
    ],
  },
  {
    name: "URL & Web",
    tools: [
      {
        name: "URL Encoder/Decoder",
        icon: "link",
        path: "url-encoder-decoder",
      },
      {
        name: "URL & Query Inspector",
        icon: "troubleshoot",
        path: "url-parser-query-inspector",
      },
      { name: "Slug Generator", icon: "link_off", path: "slug-generator" },
      {
        name: "Base64 Encoder",
        icon: "find_replace",
        path: "base64-string-encoder",
      },
    ],
  },
  {
    name: "Texto & Caracteres",
    tools: [
      {
        name: "Comparador de texto y código",
        icon: "difference",
        path: "comparador-texto-codigo",
      },
      {
        name: "Generador Lorem Ipsum",
        icon: "notes",
        path: "generador-lorem-ipsum",
      },
      {
        name: "Contador de caracteres",
        icon: "pin",
        path: "contador-de-caracteres-y-palabras",
      },
      {
        name: "Probador de expresiones regulares",
        icon: "regular_expression",
        path: "probador-expresiones-regulares",
      },
      { name: "Conversor Case", icon: "text_fields", path: "conversor-case" },
      {
        name: "Mecanografía Go60",
        icon: "keyboard",
        path: "mecanografia-go60",
      },
      {
        name: "Generador UUID/Hash",
        icon: "fingerprint",
        path: "generador-de-uuid-hash",
      },
    ],
  },
  {
    name: "Cripto & Seguridad",
    tools: [
      {
        name: "Bcrypt Hash Checker",
        icon: "lock_reset",
        path: "bcrypt-hash-checker",
      },
      {
        name: "Contraseñas Seguras",
        icon: "password",
        path: "generador-de-contrasenas-seguras",
      },
      { name: "JWT Debugger", icon: "token", path: "jwt-debugger" },
    ],
  },
  {
    name: "Color & CSS",
    tools: [
      {
        name: "Comprobador de contraste",
        icon: "contrast",
        path: "comprobador-de-contraste",
      },
      {
        name: "CSS Gradient Generator",
        icon: "gradient",
        path: "css-gradient-generator",
      },
      {
        name: "Conversor HEX/RGB/HSL",
        icon: "palette",
        path: "conversor-hex-rgb-hsl",
      },
    ],
  },
];
