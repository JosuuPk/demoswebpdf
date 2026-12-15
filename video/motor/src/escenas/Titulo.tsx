import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, F, sombra } from "../estilo";
import { Medio } from "../partes/Medio";

// Título de capítulo sobre tu toma (refs. 6 y 2): "DÍA 2" grande + línea chica + fecha.
export const Titulo: React.FC<{ titulo: string; sub?: string; fecha?: string; src?: string; foto?: boolean; desde?: number; grabar?: string; numero?: number }> = ({ titulo, sub, fecha, numero, ...m }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fondo = !m.src && !m.grabar;
  const letras = titulo.split("");
  const subIn = spring({ frame: frame - 10, fps, config: { damping: 200 } });
  return (
    <AbsoluteFill style={{ backgroundColor: C.negro }}>
      {fondo ? null : <Medio {...m} numero={numero} zoom="lento" />}
      <AbsoluteFill style={{ backgroundColor: m.src ? "rgba(0,0,0,0.25)" : "rgba(0,0,0,0.7)" }} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div style={{ display: "flex" }}>
          {letras.map((l, i) => {
            const a = interpolate(frame, [i * 1.5, i * 1.5 + 7], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return (
              <span key={i} style={{ fontFamily: F.titulo, fontSize: 240, color: C.blanco, textShadow: sombra, opacity: a, filter: `blur(${(1 - a) * 12}px)`, whiteSpace: "pre" }}>{l}</span>
            );
          })}
        </div>
        {sub ? <div style={{ fontFamily: F.fuerte, fontWeight: 500, fontSize: 46, color: C.blanco, textShadow: sombra, opacity: subIn, marginTop: -10 }}>{sub}</div> : null}
        {fecha ? <div style={{ fontFamily: F.dato, fontSize: 32, color: C.acento, opacity: subIn, marginTop: 14, letterSpacing: 2 }}>{fecha}</div> : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
