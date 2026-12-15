// El "plan de edición": un JSON que describe el video escena por escena.
export type Transicion = "corte" | "golpe" | "barras" | "desenfoque" | "subir";
export type ModoSub = "palabra" | "frase" | "combo" | "pila" | "detras" | "no";

type Base = {
  dur: number;
  transicion?: Transicion;
  subtitulo?: ModoSub; // cómo se ven los subtítulos en ESTA escena
  dice?: string; // lo que narras aquí (solo guía del borrador)
};

type Medio = { src?: string; foto?: boolean; desde?: number; grabar?: string };

export type Escena = Base &
  (
    | ({ tipo: "toma"; zoom?: "lento" | "golpe" | "no"; persona?: string; circulo?: Medio; ubicacion?: string } & Medio)
    | ({ tipo: "marco"; palabras: string[] } & Medio)
    | { tipo: "dividida"; arriba: Medio; abajo: Medio }
    | ({ tipo: "titulo"; titulo: string; sub?: string; fecha?: string } & Medio)
    | { tipo: "lugar"; ciudad: string; region: string; pais: string; coords: string }
    | { tipo: "muro"; titulo: string; imagenes?: string[]; grabar?: string[] }
    | { tipo: "contador"; desde: number; hasta: number; prefijo?: string; sufijo?: string; etiqueta: string; ojo?: boolean }
    | { tipo: "texto"; lineas: { t: string; estilo?: "pequeno" | "grande" | "serif" | "acento" }[]; oscuro?: boolean }
    | { tipo: "telefono"; src?: string; grabar?: string; chip?: string }
    | { tipo: "lista"; titulo: string; items: { t: string; ok?: boolean }[] }
    | { tipo: "cierre"; linea: string }
  );

export type Palabra = { p: string; i: number; f: number }; // palabra, inicio(s), fin(s)

export type Plan = {
  titulo: string;
  voz?: string;
  subtitulos?: Palabra[]; // tiempos REALES de la transcripción
  subtitulo?: ModoSub; // modo por defecto
  claves?: string[]; // palabras que se agrandan / van en acento
  borrador?: boolean;
  escenas: Escena[];
};
