import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, F } from "../estilo";

// Pantalla de texto (ref. 4): línea chica que prepara + línea fuerte que remata, entrando una por una.
export const Texto: React.FC<{ lineas: { t: string; estilo?: "pequeno" | "grande" | "serif" | "acento" }[]; oscuro?: boolean }> = ({ lineas, oscuro }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const paso = Math.max(6, Math.floor((durationInFrames * 0.55) / lineas.length));
  const tinta = oscuro ? C.blanco : C.negro;
  return (
    <AbsoluteFill style={{ backgroundColor: oscuro ? C.negro : C.crema, justifyContent: "center", alignItems: "center", textAlign: "center", padding: "0 90px" }}>
      {lineas.map((l, i) => {
        const s = spring({ frame: frame - i * paso, fps, config: { damping: 200 }, durationInFrames: 12 });
        const est: React.CSSProperties =
          l.estilo === "pequeno" ? { fontFamily: F.fuerte, fontWeight: 500, fontSize: 48, color: C.gris }
          : l.estilo === "serif" ? { fontFamily: F.serif, fontStyle: "italic", fontSize: 150, color: tinta, lineHeight: 1 }
          : l.estilo === "acento" ? { fontFamily: F.fuerte, fontWeight: 800, fontSize: 112, color: C.acento, letterSpacing: -3, lineHeight: 1.02 }
          : { fontFamily: F.fuerte, fontWeight: 800, fontSize: 112, color: tinta, letterSpacing: -3, lineHeight: 1.02 };
        return <div key={i} style={{ ...est, opacity: s, transform: `translateY(${(1 - s) * 30}px)`, filter: `blur(${(1 - s) * 10}px)`, marginBottom: 12 }}>{l.t}</div>;
      })}
    </AbsoluteFill>
  );
};
