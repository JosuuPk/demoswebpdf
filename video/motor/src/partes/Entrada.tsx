import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "../estilo";
import { Transicion } from "../plan";

// Cómo ENTRA cada escena (nunca se solapan: la voz queda siempre sincronizada).
export const Entrada: React.FC<{ tipo?: Transicion; children: React.ReactNode }> = ({ tipo = "corte", children }) => {
  const frame = useCurrentFrame();
  const { fps, height } = useVideoConfig();
  const c = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

  // Ref. 5 y 8: zoom que golpea + destello corto.
  if (tipo === "golpe") {
    const s = interpolate(frame, [0, 6], [1.25, 1], c);
    return (
      <AbsoluteFill style={{ transform: `scale(${s})`, filter: `blur(${interpolate(frame, [0, 6], [12, 0], c)}px)` }}>
        {children}
        <AbsoluteFill style={{ backgroundColor: "white", opacity: interpolate(frame, [0, 3], [0.5, 0], c) }} />
      </AbsoluteFill>
    );
  }
  // Ref. 5: barras de cine que se abren.
  if (tipo === "barras") {
    const p = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 18 });
    const barra = (height / 2) * (1 - p) * 0.82;
    return (
      <AbsoluteFill>
        {children}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: barra, backgroundColor: C.negro }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: barra, backgroundColor: C.negro }} />
      </AbsoluteFill>
    );
  }
  // Ref. 3: entra desenfocado y se aclara.
  if (tipo === "desenfoque") {
    return <AbsoluteFill style={{ filter: `blur(${interpolate(frame, [0, 9], [26, 0], c)}px)`, opacity: interpolate(frame, [0, 5], [0.4, 1], c) }}>{children}</AbsoluteFill>;
  }
  // Barrido hacia arriba con desenfoque de movimiento.
  if (tipo === "subir") {
    const p = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 10 });
    return <AbsoluteFill style={{ transform: `translateY(${(1 - p) * 100}%)`, filter: `blur(${interpolate(frame, [0, 8], [18, 0], c)}px)` }}>{children}</AbsoluteFill>;
  }
  return <AbsoluteFill>{children}</AbsoluteFill>;
};
