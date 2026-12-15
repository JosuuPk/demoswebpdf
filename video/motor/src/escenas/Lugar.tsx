import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, F } from "../estilo";

// Ubicación sin grabar nada: pin que cae, onda, coordenadas que se escriben y la ciudad en serif.
export const Lugar: React.FC<{ ciudad: string; region: string; pais: string; coords: string }> = ({ ciudad, region, pais, coords }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pin = spring({ frame: frame - 4, fps, config: { damping: 11 } });
  const onda = (frame % 36) / 36;
  const deriva = interpolate(frame, [0, 120], [0, -50]);
  const c = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
  const coordsVis = coords.slice(0, Math.floor(interpolate(frame, [12, 36], [0, coords.length], c)));
  const ciudadIn = spring({ frame: frame - 16, fps, config: { damping: 200 } });
  return (
    <AbsoluteFill style={{ backgroundColor: C.negro, overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `translateY(${deriva}px)`, backgroundImage: "radial-gradient(rgba(255,255,255,0.13) 2px, transparent 2px)", backgroundSize: "44px 44px" }} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", top: -280 }}>
        <div style={{ position: "relative", width: 36, height: 36 }}>
          <div style={{ position: "absolute", left: 18 - 220 * onda, top: 18 - 220 * onda, width: 440 * onda, height: 440 * onda, borderRadius: "50%", border: `3px solid ${C.acento}`, opacity: 1 - onda }} />
          <div style={{ position: "absolute", width: 36, height: 36, borderRadius: "50%", backgroundColor: C.acento, transform: `translateY(${(1 - pin) * -500}px)` }} />
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 520, textAlign: "center" }}>
        <div style={{ fontFamily: F.dato, color: C.gris, fontSize: 32 }}>{coordsVis}</div>
        <div style={{ fontFamily: F.serif, fontStyle: "italic", color: C.blanco, fontSize: 170, lineHeight: 1, opacity: ciudadIn, filter: `blur(${(1 - ciudadIn) * 12}px)` }}>{ciudad}</div>
        <div style={{ fontFamily: F.fuerte, fontWeight: 800, color: C.acento, fontSize: 36, letterSpacing: 8, marginTop: 14, opacity: ciudadIn }}>{region} · {pais}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
