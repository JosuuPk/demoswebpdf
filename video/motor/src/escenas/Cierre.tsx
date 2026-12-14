import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, F } from "../estilo";

// Cierre corto: una sola línea. Nada de logos ni datos de más.
export const Cierre: React.FC<{ linea: string; firma?: string }> = ({ linea, firma }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 200 } });
  return (
    <AbsoluteFill style={{ backgroundColor: C.tinta, justifyContent: "center", alignItems: "center", padding: 90 }}>
      <div style={{ fontFamily: F.serif, fontStyle: "italic", fontSize: 110, color: C.blanco, textAlign: "center", opacity: s, lineHeight: 1.05 }}>{linea}</div>
      {firma ? <div style={{ fontFamily: F.mono, fontSize: 32, color: C.naranja, marginTop: 40, opacity: s }}>{firma}</div> : null}
    </AbsoluteFill>
  );
};
