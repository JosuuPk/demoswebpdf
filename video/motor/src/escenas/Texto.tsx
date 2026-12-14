import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, F } from "../estilo";

// Pantalla solo de texto: las líneas entran una por una. Para cuando no hay toma que mostrar.
export const Texto: React.FC<{ lineas: { t: string; estilo?: "grande" | "serif" | "mono" | "naranja" }[]; oscuro?: boolean }> = ({ lineas, oscuro }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const paso = Math.max(6, Math.floor((durationInFrames * 0.6) / lineas.length));
  const fondo = oscuro ? C.tinta : C.papel;
  const tinta = oscuro ? C.blanco : C.tinta;
  return (
    <AbsoluteFill style={{ backgroundColor: fondo, justifyContent: "center", padding: "0 90px" }}>
      {lineas.map((l, i) => {
        const s = spring({ frame: frame - i * paso, fps, config: { damping: 200 }, durationInFrames: 12 });
        const est: React.CSSProperties =
          l.estilo === "serif" ? { fontFamily: F.serif, fontStyle: "italic", fontSize: 130, color: C.naranja }
          : l.estilo === "mono" ? { fontFamily: F.mono, fontSize: 40, color: C.gris, letterSpacing: 3 }
          : l.estilo === "naranja" ? { fontFamily: F.impacto, fontSize: 150, color: C.naranja, lineHeight: 1 }
          : l.estilo === "grande" ? { fontFamily: F.impacto, fontSize: 150, color: tinta, lineHeight: 1 }
          : { fontFamily: F.texto, fontWeight: 800, fontSize: 70, color: tinta };
        return (
          <div key={i} style={{ ...est, opacity: s, transform: `translateY(${(1 - s) * 50}px)`, filter: `blur(${(1 - s) * 10}px)`, marginBottom: 14 }}>
            {l.t}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
