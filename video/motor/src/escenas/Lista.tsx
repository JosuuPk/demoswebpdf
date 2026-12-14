import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, F } from "../estilo";

// Lista tipo inventario: cada ítem entra con su número de estante.
export const Lista: React.FC<{ titulo: string; items: string[] }> = ({ titulo, items }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const paso = Math.max(5, Math.floor((durationInFrames * 0.7) / items.length));
  return (
    <AbsoluteFill style={{ backgroundColor: C.papel, padding: "300px 90px" }}>
      <div style={{ fontFamily: F.mono, fontSize: 34, color: C.gris, letterSpacing: 4 }}>INVENTARIO</div>
      <div style={{ fontFamily: F.impacto, fontSize: 110, color: C.tinta, lineHeight: 1.05, marginBottom: 40 }}>{titulo}</div>
      {items.map((it, i) => {
        const s = spring({ frame: frame - i * paso, fps, config: { damping: 200 }, durationInFrames: 10 });
        const actual = frame >= i * paso && (i === items.length - 1 || frame < (i + 1) * paso);
        return (
          <div key={i} style={{ display: "flex", gap: 30, alignItems: "baseline", padding: "22px 0", borderBottom: `2px solid rgba(0,0,0,0.12)`, opacity: s, transform: `translateX(${(1 - s) * 80}px)` }}>
            <span style={{ fontFamily: F.mono, fontSize: 34, color: actual ? C.naranja : C.gris }}>A-{String(i + 1).padStart(2, "0")}</span>
            <span style={{ fontFamily: F.texto, fontWeight: 800, fontSize: 56, color: C.tinta, textDecoration: !actual && s > 0.99 ? "line-through" : "none", textDecorationColor: C.naranja }}>{it}</span>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
