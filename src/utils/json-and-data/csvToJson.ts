export function csvToJson(
  input: string,
  delimiter: string,
): { ok: true; value: string } | { ok: false; error: string } {
  try {
    if (![",", ";", "\t"].includes(delimiter))
      throw new Error("Separador no válido.");

    const text = input.replace(/^\uFEFF/, "");
    if (!text.trim()) throw new Error("Ingresá contenido CSV.");

    const rows: string[][] = [];
    let row: string[] = [];
    let field = "";
    let state: "start" | "unquoted" | "quoted" | "closed" = "start";
    let endedRow = false;
    const endField = () => {
      row.push(field);
      field = "";
      state = "start";
    };

    const endRow = () => {
      endField();
      rows.push(row);
      row = [];
      endedRow = true;
    };

    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      endedRow = false;
      if (state === "quoted") {
        if (char === '"') {
          if (text[i + 1] === '"') {
            field += '"';
            i++;
          } else state = "closed";
        } else field += char;
      } else if (char === delimiter) endField();
      else if (char === "\r" || char === "\n") {
        if (char === "\r" && text[i + 1] === "\n") i++;
        endRow();
      } else if (state === "closed")
        throw new Error(
          "Hay caracteres después de cerrar un campo entre comillas.",
        );
      else if (char === '"') {
        if (state !== "start")
          throw new Error("Hay comillas inesperadas en un campo.");
        state = "quoted";
      } else {
        field += char;
        state = "unquoted";
      }
    }

    if (state === "quoted")
      throw new Error("Hay un campo entre comillas sin cerrar.");
    if (!endedRow) endRow();
    const headers = rows[0];
    if (headers.some((header) => !header.trim()))
      throw new Error("Los encabezados no pueden estar vacíos.");
    if (new Set(headers).size !== headers.length)
      throw new Error("Los encabezados no pueden estar repetidos.");
    const records = rows.slice(1).map((fields, index) => {
      if (fields.length !== headers.length)
        throw new Error(
          `La fila ${index + 2} tiene ${fields.length} campos; se esperaban ${headers.length}.`,
        );
      return Object.fromEntries(
        headers.map((header, column) => [header, fields[column]]),
      );
    });
    return { ok: true, value: JSON.stringify(records, null, 2) };
  } catch (error: unknown) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "CSV inválido.",
    };
  }
}
