import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, F } from "../estilo";
import { Medio } from "../partes/Medio";

// Ref. 2: tu toma se encoge a un marco sobre crema y las palabras se separan alrededor.
export const Marco: React.FC<{ src?: string; foto?: boolean; desde?: number; grabar?: string; palabras: string[]; numero?: number }> = ({ palabras, numero, ...m }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 14 });
  const abre = spring({ frame: frame - 8, fps, config: { damping: 18 } });
  return (
    <AbsoluteFill style={{ backgroundColor: C.crema }}>
      <div style={{ position: "absolute", left: 110 * p, right: 110 * p, top: 520 * p, bottom: 560 * p, borderRadius: 6 * p, overflow: "hidden" }}>
        <Medio {...m} zoom="no" numero={numero} />
      </div>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "row", gap: interpolate(abre, [0, 1], [0, 90]) }}>
        {palabras.map((w, i) => (
          <span key={i} style={{ fontFamily: i % 2 ? F.serif : F.fuerte, fontStyle: i % 2 ? "italic" : "normal", fontWeight: i % 2 ? 400 : 800, fontSize: 150, letterSpacing: i % 2 ? 0 : -4, color: i % 2 ? C.acento : C.blanco, textShadow: "0 4px 30px rgba(0,0,0,0.5)", opacity: abre }}>
            {w}
          </span>
        ))}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
