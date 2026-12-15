import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, F } from "../estilo";

// Cierre: una sola línea, nada más.
export const Cierre: React.FC<{ linea: string }> = ({ linea }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 200 } });
  return (
    <AbsoluteFill style={{ backgroundColor: C.negro, justifyContent: "center", alignItems: "center", padding: 90 }}>
      <div style={{ fontFamily: F.serif, fontStyle: "italic", fontSize: 120, color: C.blanco, textAlign: "center", opacity: s, filter: `blur(${(1 - s) * 10}px)`, lineHeight: 1.05 }}>{linea}</div>
    </AbsoluteFill>
  );
};
