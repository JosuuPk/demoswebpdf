import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, F } from "../estilo";
import { Palabra } from "../plan";

// Subtítulos de 1–3 palabras, ABAJO (nunca sobre la cara). Solo con tiempos reales de transcripción.
export const Subtitulos: React.FC<{ palabras: Palabra[]; claves: string[]; ocultos: [number, number][] }> = ({ palabras, claves, ocultos }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  if (ocultos.some(([a, b]) => t >= a && t < b)) return null;
  const idx = palabras.findIndex((w) => t >= w.i && t < w.f + 0.25);
  if (idx < 0) return null;
  // agrupa en bloques de hasta 3 palabras
  const inicioGrupo = idx - (idx % 3);
  const grupo = palabras.slice(inicioGrupo, inicioGrupo + 3).filter((w) => w.i <= t + 0.01);
  const limpia = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 380 }}>
      <div style={{ display: "flex", gap: 18, flexWrap: "wrap", justifyContent: "center", maxWidth: 900 }}>
        {grupo.map((w, k) => {
          const clave = claves.map(limpia).includes(limpia(w.p));
          const aparece = interpolate(t, [w.i, w.i + 0.08], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <span
              key={k}
              style={{
                fontFamily: clave ? F.serif : F.texto, fontStyle: clave ? "italic" : "normal", fontWeight: clave ? 400 : 800,
                fontSize: clave ? 84 : 60, color: clave ? C.naranja : C.blanco, opacity: aparece,
                transform: `translateY(${(1 - aparece) * 12}px)`, textShadow: "0 3px 18px rgba(0,0,0,0.65)",
              }}
            >
              {w.p}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
