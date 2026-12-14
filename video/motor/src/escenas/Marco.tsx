import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, F } from "../estilo";
import { Medio } from "../partes/Medio";

// Tu toma metida en un marco sobre papel, con palabras gigantes detrás. Para frases importantes.
export const Marco: React.FC<{ src?: string; foto?: boolean; desde?: number; grabar?: string; palabras: string[]; numero?: number }> = ({ palabras, numero, ...m }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const encoge = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 14 });
  const inset = interpolate(encoge, [0, 1], [0, 1]);
  return (
    <AbsoluteFill style={{ backgroundColor: C.papel }}>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
        {palabras.map((p, i) => {
          const s = spring({ frame: frame - 6 - i * 5, fps, config: { damping: 200 } });
          return (
            <div key={i} style={{ fontFamily: F.impacto, fontSize: 250, lineHeight: 0.95, color: i % 2 ? C.naranja : C.tinta, opacity: s, transform: `scale(${0.8 + 0.2 * s})` }}>
              {p.toUpperCase()}
            </div>
          );
        })}
      </AbsoluteFill>
      <div
        style={{
          position: "absolute", left: 90 * inset, right: 90 * inset, top: 460 * inset, bottom: 560 * inset,
          borderRadius: 30 * inset, overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.3)", mixBlendMode: "normal", opacity: 0.94,
        }}
      >
        <Medio {...m} zoom="no" numero={numero} />
      </div>
    </AbsoluteFill>
  );
};
