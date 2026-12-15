import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, F } from "../estilo";

// Número que corre (refs. 4, 7 y 8): plata, ventas, vistas. Con `ojo` lleva el ícono de reproducciones.
export const Contador: React.FC<{ desde: number; hasta: number; prefijo?: string; sufijo?: string; etiqueta: string; ojo?: boolean }> = ({ desde, hasta, prefijo = "", sufijo = "", etiqueta, ojo }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const v = interpolate(frame, [3, Math.min(durationInFrames - 8, 45)], [desde, hasta], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const fin = Math.round(v) === hasta;
  const pop = fin ? spring({ frame: frame - Math.min(durationInFrames - 8, 45), fps, config: { damping: 9 } }) : 0;
  return (
    <AbsoluteFill style={{ backgroundColor: C.negro, justifyContent: "center", alignItems: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 26, transform: `scale(${1 + pop * 0.06})` }}>
        {ojo ? (
          <svg width="110" height="70" viewBox="0 0 24 15"><path d="M12 0C6.5 0 2 4.5 0 7.5 2 10.5 6.5 15 12 15s10-4.5 12-7.5C22 4.5 17.5 0 12 0zm0 12a4.5 4.5 0 110-9 4.5 4.5 0 010 9z" fill={C.blanco} /></svg>
        ) : null}
        <div style={{ fontFamily: F.fuerte, fontWeight: 800, fontSize: 190, letterSpacing: -6, color: fin ? C.acento : C.blanco, fontVariantNumeric: "tabular-nums" }}>
          {prefijo}{Math.round(v).toLocaleString("es")}{sufijo}
        </div>
      </div>
      <div style={{ fontFamily: F.dato, fontSize: 34, color: C.gris, letterSpacing: 4, marginTop: 6 }}>{etiqueta.toLowerCase()}</div>
    </AbsoluteFill>
  );
};
