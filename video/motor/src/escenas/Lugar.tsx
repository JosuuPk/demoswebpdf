import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, F } from "../estilo";

// Tarjeta de ubicación sin grabar nada: cuadrícula, pin que cae y coordenadas que se escriben.
export const Lugar: React.FC<{ ciudad: string; region: string; pais: string; coords: string }> = ({ ciudad, region, pais, coords }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pin = spring({ frame: frame - 6, fps, config: { damping: 11 } });
  const onda = (frame % 30) / 30;
  const zoom = interpolate(frame, [0, 90], [1.25, 1], { extrapolateRight: "clamp" });
  const coordsVis = coords.slice(0, Math.floor(interpolate(frame, [14, 40], [0, coords.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })));
  const ciudadIn = spring({ frame: frame - 18, fps, config: { damping: 200 } });
  return (
    <AbsoluteFill style={{ backgroundColor: C.tinta, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: `scale(${zoom})`,
          backgroundImage: `linear-gradient(${C.concreto} 2px, transparent 2px), linear-gradient(90deg, ${C.concreto} 2px, transparent 2px)`,
          backgroundSize: "90px 90px",
        }}
      />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", top: -260 }}>
        <div style={{ position: "relative", width: 40, height: 40 }}>
          <div style={{ position: "absolute", left: 20 - 200 * onda, top: 20 - 200 * onda, width: 400 * onda, height: 400 * onda, borderRadius: "50%", border: `4px solid ${C.naranja}`, opacity: 1 - onda }} />
          <div style={{ position: "absolute", width: 40, height: 40, borderRadius: "50%", backgroundColor: C.naranja, transform: `translateY(${(1 - pin) * -500}px)` }} />
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ justifyContent: "flex-end", padding: "0 90px 420px" }}>
        <div style={{ fontFamily: F.mono, color: C.naranja, fontSize: 36 }}>{coordsVis}</div>
        <div style={{ fontFamily: F.impacto, color: C.blanco, fontSize: 170, lineHeight: 1, opacity: ciudadIn, transform: `translateY(${(1 - ciudadIn) * 40}px)` }}>{ciudad}</div>
        <div style={{ fontFamily: F.mono, color: C.gris, fontSize: 38, letterSpacing: 6, marginTop: 10, opacity: ciudadIn }}>
          {region} · {pais}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
