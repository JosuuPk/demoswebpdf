// El "plan de edición": un JSON que describe el video escena por escena.
export type Transicion = "corte" | "cinta" | "golpe" | "subir";

type Base = { dur: number; transicion?: Transicion; subtitulos?: boolean; dice?: string /* lo que narras aquí (solo guía) */ };

export type Escena = Base &
  (
    | { tipo: "toma"; src?: string; foto?: boolean; desde?: number; grabar?: string; zoom?: "lento" | "golpe" | "no"; volumen?: number }
    | { tipo: "marco"; src?: string; foto?: boolean; desde?: number; grabar?: string; palabras: string[] }
    | { tipo: "etiqueta"; codigo: string; titulo: string; sub?: string }
    | { tipo: "lugar"; ciudad: string; region: string; pais: string; coords: string }
    | { tipo: "muro"; titulo: string; imagenes?: string[]; grabar?: string[] }
    | { tipo: "contador"; desde: number; hasta: number; prefijo?: string; sufijo?: string; etiqueta: string; alerta?: boolean }
    | { tipo: "texto"; lineas: { t: string; estilo?: "grande" | "serif" | "mono" | "naranja" }[]; oscuro?: boolean }
    | { tipo: "telefono"; src?: string; grabar?: string; chip?: string }
    | { tipo: "lista"; titulo: string; items: string[] }
    | { tipo: "cierre"; linea: string; firma?: string }
  );

export type Palabra = { p: string; i: number; f: number }; // palabra, inicio(s), fin(s)

export type Plan = {
  titulo: string;
  voz?: string; // archivo en public/ (tu narración)
  subtitulos?: Palabra[]; // timestamps REALES de la transcripción
  claves?: string[]; // palabras que se pintan en naranja
  borrador?: boolean; // muestra guías de qué grabar
  escenas: Escena[];
};
