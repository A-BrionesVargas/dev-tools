export interface HardcoreLesson {
  title: string;
  initial: string;
  goal: string;
  steps: string[];
  actions: string[];
}

export const hardcoreLessons: HardcoreLesson[] = [
  {
    title: "Corregir un mensaje",
    initial: "Hola, manana revisaremos la reunion a las 10.",
    goal: "Hola, mañana revisaremos la reunión a las 10.",
    steps: [
      "Mové el cursor con las flechas hasta las palabras que faltan corregir.",
      "Escribí mañana y reunión con sus signos.",
    ],
    actions: ["navigation"],
  },
  {
    title: "Editar un informe",
    initial: "Estado: pendiente\nResponsable: Ana\nTotal: 120",
    goal: "Estado: aprobado\nResponsable: Ana\nTotal: 145",
    steps: [
      "Navegá entre líneas con las flechas o Inicio y Fin.",
      "Reemplazá pendiente por aprobado y 120 por 145.",
    ],
    actions: ["navigation"],
  },
  {
    title: "Preparar código",
    initial: "const precio = 20;\nconst total = precio * 2;",
    goal: 'const precio = 20;\nconst total = precio * 3;\nconsole.log("Total:", total);',
    steps: [
      "Cambiá el multiplicador a 3 usando la navegación del teclado.",
      'Agregá la línea console.log("Total:", total); con sus símbolos.',
    ],
    actions: ["navigation"],
  },
  {
    title: "Publicar una nota",
    initial: "titulo: reunion\nHorario: 9:00\nNotas: traer cafe.",
    goal: "Título: Reunión\nHorario: 9:30\nNotas: traer café. ¿Todo listo?",
    steps: [
      "Usá las flechas o Inicio y Fin para recorrer el documento.",
      "Corregí las mayúsculas, tildes y horario.",
      "Completá la última línea con la pregunta y sus signos.",
    ],
    actions: ["navigation"],
  },
  {
    title: "Reordenar y reemplazar",
    initial: "Prioridad: baja\nTarea: revisar borrador\nPlazo: viernes",
    goal: "Prioridad: alta\nTarea: revisar propuesta\nPlazo: lunes",
    steps: [
      "Usá las flechas para desplazarte y Shift con las flechas para seleccionar texto.",
      "Reemplazá baja, borrador y viernes por los valores del resultado.",
    ],
    actions: ["navigation", "selection"],
  },
  {
    title: "Deshacer una edición",
    initial: "Monto: 25 €\nReferencia: pedido 18",
    goal: "Monto: 30 €\nReferencia: pedido 18",
    steps: [
      "Navegá al monto y hacé una edición de prueba.",
      "Deshacela con Ctrl+Z (Cmd+Z en Mac). Después escribí el monto correcto.",
    ],
    actions: ["navigation", "undo"],
  },
  {
    title: "Copiar una referencia",
    initial: "Proyecto: Aurora\nReferencia: CR-204\nDestino: ",
    goal: "Proyecto: Aurora\nReferencia: CR-204\nDestino: CR-204",
    steps: [
      "Navegá a la referencia CR-204 y seleccionala.",
      "Copiá con Ctrl+C, movete al final y pegá con Ctrl+V (Cmd en Mac).",
    ],
    actions: ["navigation", "selection", "copy", "paste"],
  },
];
