import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, F } from "../estilo";

// Lista que se va marcando: ✓ lo que funcionó, ✕ lo que no.
export const Lista: React.FC<{ titulo: string; items: { t: string; ok?: boolean }[] }> = ({ titulo, items }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const paso = Math.max(5, Math.floor((durationInFrames * 0.7) / items.length));
  return (
    <AbsoluteFill style={{ backgroundColor: C.negro, padding: "380px 90px" }}>
      <div style={{ fontFamily: F.serif, fontStyle: "italic", fontSize: 120, color: C.blanco, lineHeight: 1, marginBottom: 50 }}>{titulo}</div>
      {items.map((it, i) => {
        const s = spring({ frame: frame - i * paso, fps, config: { damping: 200 }, durationInFrames: 10 });
        const marca = spring({ frame: frame - i * paso - 6, fps, config: { damping: 10 } });
        return (
          <div key={i} style={{ display: "flex", gap: 28, alignItems: "center", padding: "20px 0", opacity: s, transform: `translateX(${(1 - s) * 60}px)` }}>
            <span style={{ fontFamily: F.fuerte, fontWeight: 800, fontSize: 52, width: 60, color: it.ok ? C.acento : C.gris, transform: `scale(${marca})` }}>{it.ok ? "✓" : "✕"}</span>
            <span style={{ fontFamily: F.fuerte, fontWeight: 800, fontSize: 60, letterSpacing: -1, color: it.ok ? C.blanco : C.gris }}>{it.t}</span>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
