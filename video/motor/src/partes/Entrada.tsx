import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Transicion } from "../plan";

// Cómo ENTRA cada escena. El tiempo nunca se solapa: la voz siempre queda sincronizada.
export const Entrada: React.FC<{ tipo?: Transicion; children: React.ReactNode }> = ({ tipo = "corte", children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (tipo === "golpe") {
    const s = interpolate(frame, [0, 6], [1.25, 1], { extrapolateRight: "clamp" });
    const blur = interpolate(frame, [0, 6], [12, 0], { extrapolateRight: "clamp" });
    const flash = interpolate(frame, [0, 3], [0.55, 0], { extrapolateRight: "clamp" });
    return (
      <AbsoluteFill style={{ transform: `scale(${s})`, filter: `blur(${blur}px)` }}>
        {children}
        <AbsoluteFill style={{ backgroundColor: "white", opacity: flash }} />
      </AbsoluteFill>
    );
  }
  if (tipo === "subir") {
    const p = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 10 });
    const blur = interpolate(frame, [0, 8], [18, 0], { extrapolateRight: "clamp" });
    return <AbsoluteFill style={{ transform: `translateY(${(1 - p) * 100}%)`, filter: `blur(${blur}px)` }}>{children}</AbsoluteFill>;
  }
  return <AbsoluteFill>{children}</AbsoluteFill>;
};
