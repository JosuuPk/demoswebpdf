import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, F, sombra } from "../estilo";
import { ModoSub, Palabra } from "../plan";

const limpia = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
export const esClave = (p: string, claves: string[]) => claves.map(limpia).includes(limpia(p));

// Índice de la palabra que suena en el segundo t (o -1 si hay silencio largo).
export const palabraEn = (palabras: Palabra[], t: number) => {
  for (let k = palabras.length - 1; k >= 0; k--) {
    if (palabras[k].i <= t) return t < palabras[k].f + 0.4 ? k : -1;
  }
  return -1;
};

// Bloque actual: desde la última clave (o cada 4 palabras) hasta la palabra que suena.
export const bloque = (palabras: Palabra[], claves: string[], idx: number, max = 4) => {
  let ini = idx;
  while (ini > 0 && idx - ini < max - 1 && !esClave(palabras[ini - 1].p, claves) && palabras[ini].i - palabras[ini - 1].f < 0.6) ini--;
  return palabras.slice(ini, idx + 1);
};

const entra = (t: number, i: number) => interpolate(t, [i, i + 0.09], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

export const Subtitulos: React.FC<{ palabras: Palabra[]; claves: string[]; modoEn: (t: number) => ModoSub }> = ({ palabras, claves, modoEn }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const modo = modoEn(t);
  const idx = palabraEn(palabras, t);
  if (modo === "no" || idx < 0) return null;
  const w = palabras[idx];

  // Ref. 1 y 7: una palabra a la vez, que "salta".
  if (modo === "palabra") {
    const a = entra(t, w.i);
    const k = esClave(w.p, claves);
    return (
      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 560 }}>
        <span style={{ fontFamily: k ? F.serif : F.fuerte, fontStyle: k ? "italic" : "normal", fontWeight: k ? 400 : 800, fontSize: k ? 120 : 88, color: k ? C.acento : C.blanco, textShadow: sombra, transform: `scale(${0.85 + 0.15 * a})`, opacity: a, letterSpacing: k ? 0 : -1 }}>
          {k ? w.p : w.p.toLowerCase()}
        </span>
      </AbsoluteFill>
    );
  }

  const b = bloque(palabras, claves, idx, modo === "pila" ? 4 : modo === "frase" ? 8 : 5);

  // Ref. 3: frase corta, limpia, que se va escribiendo.
  if (modo === "frase") {
    return (
      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 520 }}>
        <div style={{ maxWidth: 860, textAlign: "center" }}>
          {b.map((x, k) => (
            <span key={k} style={{ fontFamily: F.fuerte, fontWeight: 500, fontSize: 58, color: esClave(x.p, claves) ? C.acento : C.blanco, textShadow: sombra, opacity: entra(t, x.i), filter: `blur(${(1 - entra(t, x.i)) * 6}px)` }}>
              {x.p}{" "}
            </span>
          ))}
        </div>
      </AbsoluteFill>
    );
  }

  // Ref. 8: palabras apiladas, una por línea; la clave en acento.
  if (modo === "pila") {
    return (
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 330 }}>
        {b.map((x, k) => {
          const a = entra(t, x.i);
          return (
            <div key={k} style={{ fontFamily: F.fuerte, fontWeight: 800, fontSize: 104, lineHeight: 0.98, letterSpacing: -3, color: esClave(x.p, claves) ? C.acento : C.blanco, textShadow: sombra, opacity: a, transform: `translateY(${(1 - a) * 20}px)` }}>
              {x.p.toLowerCase()}
            </div>
          );
        })}
      </AbsoluteFill>
    );
  }

  // Ref. 5: palabras chicas que llevan a UNA palabra gigante. En "detras" la gigante la pinta la escena, detrás de la persona.
  const chicas = b.filter((x) => !esClave(x.p, claves));
  const grande = b.find((x) => esClave(x.p, claves));
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingTop: 260 }}>
      <div style={{ display: "flex", gap: 14 }}>
        {chicas.map((x, k) => (
          <span key={k} style={{ fontFamily: F.fuerte, fontWeight: 500, fontSize: 46, color: C.blanco, opacity: 0.85 * entra(t, x.i), textShadow: sombra }}>{x.p.toLowerCase()}</span>
        ))}
      </div>
      {grande && modo === "combo" ? <PalabraGigante w={grande} t={t} /> : null}
    </AbsoluteFill>
  );
};

export const PalabraGigante: React.FC<{ w: Palabra; t: number; tam?: number }> = ({ w, t, tam = 220 }) => {
  const a = entra(t, w.i);
  return (
    <div style={{ fontFamily: F.serif, fontStyle: "italic", fontSize: tam, lineHeight: 0.9, color: C.blanco, textShadow: sombra, opacity: a, transform: `scale(${1.15 - 0.15 * a})`, filter: `blur(${(1 - a) * 14}px)` }}>
      {w.p.replace(/[.,!?¿¡…]/g, "")}
    </div>
  );
};
