import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, F } from "../estilo";

// Número que corre (plata perdida, ventas, vistas). Mono, como un tablero.
export const Contador: React.FC<{ desde: number; hasta: number; prefijo?: string; sufijo?: string; etiqueta: string; alerta?: boolean }> = ({
  desde, hasta, prefijo = "", sufijo = "", etiqueta, alerta,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const v = interpolate(frame, [4, Math.min(durationInFrames - 10, 50)], [desde, hasta], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic),
  });
  const termino = Math.round(v) === hasta;
  const color = alerta && termino ? C.naranja : C.tinta;
  const temblor = alerta && termino && frame % 4 < 2 ? 3 : 0;
  return (
    <AbsoluteFill style={{ backgroundColor: C.papel, justifyContent: "center", alignItems: "center" }}>
      <div style={{ fontFamily: F.mono, fontSize: 34, color: C.gris, letterSpacing: 6 }}>{etiqueta.toUpperCase()}</div>
      <div style={{ fontFamily: F.mono, fontWeight: 500, fontSize: 210, color, transform: `translateX(${temblor}px)`, fontVariantNumeric: "tabular-nums" }}>
        {prefijo}{Math.round(v).toLocaleString("es")}{sufijo}
      </div>
      <div style={{ width: 600, height: 4, backgroundColor: C.tinta, opacity: 0.15 }} />
    </AbsoluteFill>
  );
};
